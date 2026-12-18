[CmdletBinding()]
param(
    [ValidateRange(1, 65535)][int]$Port = 8794,
    [ValidateRange(1, 65535)][int]$BackendPort = 8787,
    [string]$UiDir = 'studio-v3/dist',
    [switch]$OpenBrowser
)
$ErrorActionPreference = 'Stop'
$taskRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$taskPython = Join-Path $taskRoot 'work/agui-venv/Scripts/python.exe'
$taskUiDir = $UiDir
if (-not [IO.Path]::IsPathRooted($taskUiDir)) { $taskUiDir = Join-Path $taskRoot $taskUiDir }
$taskUiDir = [IO.Path]::GetFullPath($taskUiDir)
$taskPrefix = [IO.Path]::GetFullPath($taskRoot).TrimEnd('\') + '\'
if (-not $taskUiDir.StartsWith($taskPrefix, [StringComparison]::OrdinalIgnoreCase)) {
    throw 'The UI build must stay inside this project.'
}
if (-not (Test-Path -LiteralPath (Join-Path $taskUiDir 'index.html') -PathType Leaf)) {
    throw 'The standalone UI build is missing. Build app with vite.opc.config.ts first.'
}
if (-not (Test-Path -LiteralPath $taskPython -PathType Leaf)) { throw 'Project Python runtime is missing.' }
if ($Port -eq $BackendPort) { throw 'Studio and backend need different loopback ports.' }
& (Join-Path $taskRoot 'scripts/start-backend.ps1') -Port $BackendPort

Add-Type -AssemblyName System.Net.Http
$taskHandler = New-Object System.Net.Http.HttpClientHandler
$taskHandler.UseProxy = $false
$taskHandler.AllowAutoRedirect = $false
$taskHttp = New-Object System.Net.Http.HttpClient($taskHandler)
$taskHttp.Timeout = [TimeSpan]::FromSeconds(5)
$taskStateDir = Join-Path $taskRoot 'work/studio-v30/runtime'
[IO.Directory]::CreateDirectory($taskStateDir) | Out-Null
$taskStatePath = Join-Path $taskStateDir 'gateway-process.json'
$taskBase = "http://127.0.0.1:$Port"
$taskBasePython = (& $taskPython -c 'import sys; print(sys._base_executable)').Trim()
if ($LASTEXITCODE -ne 0 -or -not $taskBasePython) { throw 'The project runtime could not be validated.' }
function Assert-StudioOwnedProcess($Record) {
    if ($Record.port -ne $Port -or $Record.backend_port -ne $BackendPort -or $Record.ui_dir -ne $taskUiDir -or
        $Record.python -ne $taskPython) { throw 'Studio configuration differs from this launcher.' }
    $taskOwned = Get-Process -Id $Record.process_id -ErrorAction Stop
    if ($taskOwned.Path -ne $taskBasePython) { throw 'Studio executable does not match the project runtime.' }
    $taskOwnerIds = @(& (Join-Path $env:SystemRoot 'System32/netstat.exe') -ano -p tcp | ForEach-Object {
        if ($_ -match ("^\s*TCP\s+127\.0\.0\.1:" + $Port + "\s+\S+\s+LISTENING\s+(\d+)\s*$")) { [int]$Matches[1] }
    })
    if ($taskOwnerIds.Count -ne 1 -or $taskOwnerIds[0] -ne $Record.process_id) {
        throw 'The recorded Studio process does not own the loopback listener.'
    }
    $taskTicks = $taskOwned.StartTime.ToUniversalTime().Ticks.ToString()
    if ($Record.PSObject.Properties['process_start_ticks']) {
        if ($Record.process_start_ticks -ne $taskTicks) { throw 'The recorded Studio process was replaced.' }
    } else {
        $taskRecordedStart = [DateTimeOffset]::Parse($Record.started_at).UtcDateTime
        if ([Math]::Abs(($taskRecordedStart - $taskOwned.StartTime.ToUniversalTime()).TotalSeconds) -gt 5) {
            throw 'Studio startup time does not match its process record.'
        }
        $Record | Add-Member -NotePropertyName process_start_ticks -NotePropertyValue $taskTicks
        $Record | ConvertTo-Json | Set-Content -LiteralPath $taskStatePath -Encoding UTF8
    }
}
$taskLock = $null
try {
    try { $taskLock = [IO.File]::Open((Join-Path $taskStateDir 'gateway-launch.lock'), 'OpenOrCreate', 'ReadWrite', 'None') }
    catch { throw 'Another Studio launcher is running. Wait for it to finish.' }
    $taskReady = $null
    if (Test-Path -LiteralPath $taskStatePath -PathType Leaf) {
        $taskSaved = Get-Content -LiteralPath $taskStatePath -Raw -Encoding UTF8 | ConvertFrom-Json
        $taskProcess = Get-Process -Id $taskSaved.process_id -ErrorAction SilentlyContinue
        if ($null -ne $taskProcess) {
            try {
                $taskHealthReply = $taskHttp.GetAsync($taskBase + '/health').GetAwaiter().GetResult()
                $taskHealth = $taskHealthReply.Content.ReadAsStringAsync().GetAwaiter().GetResult() | ConvertFrom-Json
                if ($taskHealthReply.StatusCode -ne 200 -or $taskHealth.service -ne 'opc-studio' -or
                    $taskHealth.instance_id -ne $taskSaved.instance_id -or $taskSaved.port -ne $Port -or
                    $taskSaved.backend_port -ne $BackendPort -or $taskSaved.ui_dir -ne $taskUiDir) {
                    throw 'Studio ownership or configuration differs.'
                }
                Assert-StudioOwnedProcess $taskSaved
                $taskReady = $taskSaved
            } catch { throw 'A recorded process is still alive, but Studio identity could not be verified. No process was stopped.' }
        }
    }
    if ($null -eq $taskReady) {
        $taskProbe = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
        $taskProbe.ExclusiveAddressUse = $true
        try { $taskProbe.Start() }
        catch { throw "Loopback port $Port is already in use. No service was stopped." }
        finally { $taskProbe.Stop() }
        $taskArguments = @('-B', (Join-Path $PSScriptRoot 'gateway30.py'), '--port', [string]$Port,
            '--backend-port', [string]$BackendPort, '--ui-dir', $taskUiDir, '--index', 'index.html',
            '--token-file', (Join-Path $taskRoot 'work/backend/server-token.txt'), '--ready-file', $taskStatePath)
        foreach ($taskArgument in $taskArguments) {
            if ($taskArgument -match '["\r\n]') { throw 'Launch paths cannot contain quotes or newlines.' }
        }
        $taskArgumentLine = ($taskArguments | ForEach-Object { '"' + ($_ -replace '(\\+)$', '$1$1') + '"' }) -join ' '
        $taskStarted = Start-Process -FilePath $taskPython -ArgumentList $taskArgumentLine -WorkingDirectory $taskRoot `
            -WindowStyle Hidden -RedirectStandardOutput (Join-Path $taskStateDir 'gateway.stdout.log') `
            -RedirectStandardError (Join-Path $taskStateDir 'gateway.stderr.log') -PassThru
        $taskDeadline = [DateTime]::UtcNow.AddSeconds(15)
        do {
            if (Test-Path -LiteralPath $taskStatePath -PathType Leaf) {
                try {
                    $taskSaved = Get-Content -LiteralPath $taskStatePath -Raw -Encoding UTF8 | ConvertFrom-Json
                    $taskHealthReply = $taskHttp.GetAsync($taskBase + '/health').GetAwaiter().GetResult()
                    $taskHealth = $taskHealthReply.Content.ReadAsStringAsync().GetAwaiter().GetResult() | ConvertFrom-Json
                    if ($taskHealthReply.StatusCode -eq 200 -and $taskHealth.service -eq 'opc-studio' -and
                        $taskHealth.instance_id -eq $taskSaved.instance_id -and $taskHealth.ui_ready) {
                        $taskReady = $taskSaved
                        break
                    }
                } catch { }
            }
            Start-Sleep -Milliseconds 150
        } while ([DateTime]::UtcNow -lt $taskDeadline)
        if ($null -eq $taskReady) { throw 'Studio did not become ready. Inspect work/studio-v30/runtime/gateway.stderr.log; no process was stopped.' }
        Assert-StudioOwnedProcess $taskReady
    }
    if ($OpenBrowser) {
        $taskTokenPath = Join-Path $taskRoot 'work/backend/server-token.txt'
        $taskToken = [IO.File]::ReadAllText($taskTokenPath).Trim()
        $taskRequest = New-Object System.Net.Http.HttpRequestMessage([Net.Http.HttpMethod]::Post, ($taskBase + '/local/entry-codes'))
        $taskRequest.Headers.Authorization = New-Object System.Net.Http.Headers.AuthenticationHeaderValue('Bearer', $taskToken)
        $taskRequest.Content = New-Object System.Net.Http.StringContent('{}', [Text.Encoding]::UTF8, 'application/json')
        try {
            $taskReply = $taskHttp.SendAsync($taskRequest).GetAwaiter().GetResult()
            if ($taskReply.StatusCode -ne 201) { throw 'Studio could not create a one-time entry.' }
            $taskEntry = $taskReply.Content.ReadAsStringAsync().GetAwaiter().GetResult() | ConvertFrom-Json
            $taskEntryUri = [Uri]$taskEntry.entry_url
            if (-not $taskEntryUri.IsAbsoluteUri -or $taskEntryUri.UserInfo -or $taskEntryUri.Fragment -or
                $taskEntryUri.Scheme -ne 'http' -or $taskEntryUri.Host -ne '127.0.0.1' -or $taskEntryUri.Port -ne $Port -or
                $taskEntry.entry_url -notmatch ("^http://127\.0\.0\.1:" + $Port + "/local/enter\?code=[A-Za-z0-9_-]+$")) {
                throw 'Studio returned an invalid entry.'
            }
            try { Start-Process -FilePath $taskEntry.entry_url | Out-Null }
            catch { throw 'The browser could not be opened. Run the launcher again with -OpenBrowser.' }
        } finally {
            $taskToken = $null
            $taskRequest.Dispose()
        }
    }
    Write-Host "OPC Studio ready: $taskBase (PID $($taskReady.process_id))"
    if (-not $OpenBrowser) { Write-Host 'Use -OpenBrowser to open an authenticated session. No credential is printed.' }
} finally {
    if ($null -ne $taskLock) { $taskLock.Dispose() }
    $taskHttp.Dispose()
    $taskHandler.Dispose()
}
