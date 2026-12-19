[CmdletBinding()]
param([switch]$Build,[switch]$Mcp,[switch]$Start,[switch]$OpenBrowser,[string]$Python)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (-not $Python) {
    if (Get-Command py.exe -ErrorAction SilentlyContinue) { $Python = (& py.exe -3.12 -c "import sys;print(sys.executable)") }
    if (-not $Python) { $Python = (Get-Command python.exe).Source }
}
function Initialize-StudioRuntime([string]$name,[string]$file) {
    $folder = Join-Path $PSScriptRoot "work/$name"
    $exe = Join-Path $folder 'Scripts/python.exe'
    if (!(Test-Path -LiteralPath $exe)) {
        & $Python -m venv $folder
        if ($LASTEXITCODE) {throw 'Python 3.12 x64 is required.'}
    }
    & $exe -c "import sys; assert sys.version_info[:2]==(3,12), 'Use Python 3.12 for the pinned Windows environment'"
    if ($LASTEXITCODE) {throw 'Use Python 3.12 x64.'}
    $hash=(Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
    $stamp=Join-Path $folder '.opc-dependencies'
    if (!(Test-Path -LiteralPath $stamp) -or (Get-Content -LiteralPath $stamp -Raw).Trim() -ne $hash) {
        & $exe -m pip install --disable-pip-version-check --only-binary=:all: -r $file
        if ($LASTEXITCODE) {throw "Could not install $name"}
        Set-Content -LiteralPath $stamp -Value $hash -Encoding ascii
    }
}
Initialize-StudioRuntime 'agui-venv' 'config/agui-validation-requirements.txt'
if ($Mcp) {
    Initialize-StudioRuntime 'mcp-venv' 'config/mcp-windows.txt'
    $tmpl=Get-Content -LiteralPath config/trae-mcp.example.json -Raw -Encoding UTF8
    $root=$PSScriptRoot.Replace('\','/')
    $config=$tmpl.Replace('<YOUR_MCP_PYTHON>',"$root/work/mcp-venv/Scripts/python.exe").Replace('<YOUR_PROJECT>',$root)
    $null=$config | ConvertFrom-Json
    [IO.File]::WriteAllText((Join-Path $PSScriptRoot 'work/trae-mcp.local.json'),$config,[Text.UTF8Encoding]::new($false))
    Write-Host 'Review work/trae-mcp.local.json and enable only configured servers in TRAE.'
}
if ($Build) { & .\studio-v3\build.ps1 }
if ($Start -or $OpenBrowser) { & .\studio-v3\start.ps1 -OpenBrowser:$OpenBrowser }
