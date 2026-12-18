# Shared local launcher helpers. No credential contents are read here.
function Get-BackendConfiguration {
    param(
        [int]$Port = 8787,
        [string]$DataDir = 'work/backend',
        [string]$ArtifactRoot = 'outputs',
        [string[]]$Origin = @(),
        [string]$PythonPath = 'work/agui-venv/Scripts/python.exe'
    )
    $taskRoot = Split-Path -Parent $PSScriptRoot
    $taskPaths = @{}
    foreach ($taskEntry in @{ DataDir = $DataDir; ArtifactRoot = $ArtifactRoot; PythonPath = $PythonPath }.GetEnumerator()) {
        if ([string]::IsNullOrWhiteSpace($taskEntry.Value)) { throw "$($taskEntry.Key) must not be empty." }
        if ([IO.Path]::IsPathRooted($taskEntry.Value)) { $taskPaths[$taskEntry.Key] = [IO.Path]::GetFullPath($taskEntry.Value) }
        else { $taskPaths[$taskEntry.Key] = [IO.Path]::GetFullPath((Join-Path $taskRoot $taskEntry.Value)) }
    }
    foreach ($taskOrigin in $Origin) {
        $taskUri = $null
        if (-not [Uri]::TryCreate($taskOrigin, [UriKind]::Absolute, [ref]$taskUri) -or
            $taskUri.Scheme -notin @('http', 'https') -or $taskUri.UserInfo -or
            $taskUri.Host.Contains('*') -or $taskOrigin -cne $taskUri.GetLeftPart([UriPartial]::Authority)) {
            throw 'Origin must be an exact HTTP(S) origin, e.g. http://localhost:3021 (no wildcard, path or trailing slash).'
        }
    }
    [pscustomobject]@{
        ProjectRoot = $taskRoot
        Port = $Port
        DataDir = $taskPaths.DataDir
        ArtifactRoot = $taskPaths.ArtifactRoot
        PythonPath = $taskPaths.PythonPath
        Origins = @($Origin | Sort-Object -Unique)
        MetadataPath = Join-Path $taskPaths.DataDir 'backend-runtime.json'
        BaseUrl = "http://127.0.0.1:$Port"
    }
}

function Test-BackendRuntime {
    param($Config)
    if (-not (Test-Path -LiteralPath $Config.PythonPath -PathType Leaf)) {
        throw "Project Python is missing: $($Config.PythonPath). Prepare a dedicated venv with config/agui-validation-requirements.txt; no global packages are changed."
    }
    $taskProbe = @'
import importlib.metadata, json, sys
if sys.version_info < (3, 12):
    raise SystemExit('Python 3.12+ is required.')
if sys.prefix == sys.base_prefix:
    raise SystemExit('A dedicated virtual environment is required; global Python is not used.')
try:
    version = importlib.metadata.version('ag-ui-protocol')
except importlib.metadata.PackageNotFoundError:
    raise SystemExit('Missing ag-ui-protocol==1.0.0 in the dedicated virtual environment.')
if version != '1.0.0':
    raise SystemExit('Expected ag-ui-protocol==1.0.0; found ' + version)
from opc_workbench.agui import AguiAdapter
print(json.dumps({'python': sys.version.split()[0], 'agui': version,
                  'baseExecutable': sys._base_executable}))
'@
    Push-Location -LiteralPath $Config.ProjectRoot
    try {
        $taskProbeResult = & $Config.PythonPath -B -c $taskProbe
        if ($LASTEXITCODE -ne 0) { throw 'Backend runtime validation failed. No packages were installed or upgraded.' }
        return ($taskProbeResult | ConvertFrom-Json)
    } finally {
        Pop-Location
    }
}

function Get-BackendArguments {
    param($Config, [string]$ReceiptPath)
    if ($ReceiptPath) { @('-B', (Join-Path $Config.ProjectRoot 'scripts/backend-entry.py'), $ReceiptPath) }
    else { @('-B', '-m', 'opc_workbench.server') }
    @('--port', [string]$Config.Port,
        '--data-dir', $Config.DataDir, '--artifact-root', $Config.ArtifactRoot)
    foreach ($taskOrigin in $Config.Origins) { '--origin'; $taskOrigin }
}

function Assert-BackendPortAvailable {
    param([int]$Port)
    $taskListener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
    try {
        $taskListener.Server.ExclusiveAddressUse = $true
        $taskListener.Start()
    } catch {
        throw "127.0.0.1:$Port is already in use or unavailable. No existing service was stopped."
    } finally {
        $taskListener.Stop()
    }
}

function Get-BackendOwnedProcess {
    param($Config)
    if (-not (Test-Path -LiteralPath $Config.MetadataPath -PathType Leaf)) { return $null }
    try { $taskMetadata = Get-Content -LiteralPath $Config.MetadataPath -Raw -Encoding UTF8 | ConvertFrom-Json }
    catch { throw "Invalid runtime metadata: $($Config.MetadataPath). Inspect it before restarting." }
    $taskProcess = Get-Process -Id $taskMetadata.processId -ErrorAction SilentlyContinue
    if ($null -eq $taskProcess) { return $null }
    if ($taskProcess.StartTime.ToUniversalTime().Ticks.ToString() -ne $taskMetadata.startedAtUtcTicks -or
        $taskProcess.Path -ne $taskMetadata.processExecutable) { return $null }
    if ($taskMetadata.port -ne $Config.Port -or $taskMetadata.dataDir -ne $Config.DataDir -or
        $taskMetadata.artifactRoot -ne $Config.ArtifactRoot -or $taskMetadata.pythonPath -ne $Config.PythonPath -or
        (@($taskMetadata.origins) -join "`n") -cne ($Config.Origins -join "`n")) {
        throw 'This data directory already has a running backend with different settings. Use its exact settings or a separate data directory.'
    }
    return $taskProcess
}

function Get-BackendHealth {
    param($Config, [int]$TimeoutSeconds = 3)
    $taskProcess = Get-BackendOwnedProcess $Config
    if ($null -eq $taskProcess) { throw 'No matching managed backend is running. Start it with scripts/start-backend.ps1.' }
    # netstat is readable without the CIM permissions Get-NetTCPConnection needs.
    $taskOwnsListener = $false
    foreach ($taskLine in (& "$env:SystemRoot\System32\netstat.exe" -ano -p TCP)) {
        $taskFields = $taskLine.Trim() -split '\s+'
        if ($taskFields.Count -eq 5 -and $taskFields[0] -eq 'TCP' -and
            $taskFields[1] -eq "127.0.0.1:$($Config.Port)" -and
            $taskFields[3] -eq 'LISTENING' -and $taskFields[4] -eq [string]$taskProcess.Id) {
            $taskOwnsListener = $true
        }
    }
    if (-not $taskOwnsListener) {
        throw 'The managed process does not own the expected loopback listener. No other service was changed.'
    }
    $taskHealth = Invoke-RestMethod -Uri ($Config.BaseUrl + '/health') -TimeoutSec $TimeoutSeconds
    if ($taskHealth.status -ne 'ok') { throw 'Backend health did not return status=ok.' }
    [pscustomobject]@{
        status = 'ok'
        pid = $taskProcess.Id
        url = $Config.BaseUrl
        version = $taskHealth.version
        dataDir = $Config.DataDir
        artifactRoot = $Config.ArtifactRoot
        origins = $Config.Origins
    }
}
