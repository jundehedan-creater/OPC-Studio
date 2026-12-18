param(
    [ValidateRange(1, 65535)][int]$Port = 8787,
    [string]$DataDir = 'work/backend',
    [string]$ArtifactRoot = 'outputs',
    [string[]]$Origin = @(),
    [string]$PythonPath = 'work/agui-venv/Scripts/python.exe'
)
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'backend-runtime.ps1')
$taskConfig = Get-BackendConfiguration @PSBoundParameters
$taskRuntime = Test-BackendRuntime $taskConfig
[IO.Directory]::CreateDirectory($taskConfig.DataDir) | Out-Null
$taskLock = $null
try {
    try { $taskLock = [IO.File]::Open((Join-Path $taskConfig.DataDir 'backend-launch.lock'), 'OpenOrCreate', 'ReadWrite', 'None') }
    catch { throw 'Another launcher holds this data directory. Wait for it to finish before retrying.' }
    $taskExisting = Get-BackendOwnedProcess $taskConfig
    if ($null -ne $taskExisting) {
        $taskStatus = Get-BackendHealth $taskConfig
        Write-Host "Already running; PID $($taskStatus.pid); $($taskStatus.url)/health = ok"
        return
    }
    Assert-BackendPortAvailable $Port
    [IO.Directory]::CreateDirectory($taskConfig.ArtifactRoot) | Out-Null
    $taskStdout = Join-Path $taskConfig.DataDir 'backend.stdout.log'
    $taskStderr = Join-Path $taskConfig.DataDir 'backend.stderr.log'
    # Start-Process joins ArgumentList on Windows: quote each argument and reject
    # embedded quotes/newlines instead of constructing a shell command.
    $taskReceiptPath = Join-Path $taskConfig.DataDir ('backend-launch-' + [Guid]::NewGuid().ToString('N') + '.json')
    $taskArguments = @(Get-BackendArguments $taskConfig -ReceiptPath $taskReceiptPath)
    foreach ($taskArgument in $taskArguments) {
        if ($taskArgument -match '["\r\n]') { throw 'Backend arguments cannot contain quotes or newlines.' }
    }
    $taskArgumentLine = ($taskArguments | ForEach-Object { '"' + ($_ -replace '(\\+)$', '$1$1') + '"' }) -join ' '
    $taskLauncher = Start-Process -FilePath $taskConfig.PythonPath -ArgumentList $taskArgumentLine -WorkingDirectory $taskConfig.ProjectRoot -WindowStyle Hidden -RedirectStandardOutput $taskStdout -RedirectStandardError $taskStderr -PassThru
    $taskDeadline = [DateTime]::UtcNow.AddSeconds(15)
    while (-not (Test-Path -LiteralPath $taskReceiptPath -PathType Leaf)) {
        $taskLauncher.Refresh()
        if ($taskLauncher.HasExited -or [DateTime]::UtcNow -ge $taskDeadline) {
            throw "Backend did not write its process receipt. Inspect $taskStderr; no process was stopped."
        }
        Start-Sleep -Milliseconds 100
    }
    $taskReceipt = Get-Content -LiteralPath $taskReceiptPath -Raw -Encoding UTF8 | ConvertFrom-Json
    $taskProcess = Get-Process -Id $taskReceipt.processId -ErrorAction Stop
    if ($taskReceipt.pythonPath -ne $taskConfig.PythonPath -or $taskProcess.Path -ne $taskRuntime.baseExecutable) {
        throw 'Backend process identity did not match the validated runtime. No process was stopped.'
    }
    $taskMetadata = [ordered]@{
        processId = $taskProcess.Id
        startedAtUtcTicks = $taskProcess.StartTime.ToUniversalTime().Ticks.ToString()
        processExecutable = $taskProcess.Path
        launcherProcessId = $taskLauncher.Id
        pythonPath = $taskConfig.PythonPath
        pythonVersion = $taskRuntime.python
        aguiVersion = $taskRuntime.agui
        port = $Port
        dataDir = $taskConfig.DataDir
        artifactRoot = $taskConfig.ArtifactRoot
        origins = $taskConfig.Origins
    }
    $taskMetadata | ConvertTo-Json | Set-Content -LiteralPath $taskConfig.MetadataPath -Encoding UTF8
    Remove-Item -LiteralPath $taskReceiptPath
    do {
        try {
            $taskStatus = Get-BackendHealth $taskConfig
            Write-Host "Started; PID $($taskStatus.pid); $($taskStatus.url)/health = ok"
            Write-Host "Python $($taskRuntime.python); ag-ui-protocol $($taskRuntime.agui)"
            Write-Host "Data: $($taskConfig.DataDir)"
            Write-Host "Artifacts: $($taskConfig.ArtifactRoot)"
            Write-Host "Logs: $taskStdout; $taskStderr"
            return
        } catch { $taskFailure = $_.Exception.Message }
        $taskProcess.Refresh()
        if ($taskProcess.HasExited) { throw "Backend exited during startup. Inspect $taskStderr (credentials are never logged by the server)." }
        Start-Sleep -Milliseconds 250
    } while ([DateTime]::UtcNow -lt $taskDeadline)
    throw "Health check did not pass: $taskFailure. Inspect PID $($taskProcess.Id) and $taskStderr; no process was stopped."
} finally {
    if ($null -ne $taskLock) { $taskLock.Dispose() }
}
