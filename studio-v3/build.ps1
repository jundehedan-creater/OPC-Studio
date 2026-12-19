[CmdletBinding()]
param([switch]$Installed)
$ErrorActionPreference='Stop'
$python=Join-Path $PSScriptRoot '../work/agui-venv/Scripts/python.exe'
if (!(Test-Path -LiteralPath $python)) {throw 'Run setup.ps1 -Build from the repository root first.'}
Push-Location (Join-Path $PSScriptRoot 'app')
$prior=$env:OPC_BUILD_ENTRY
try {
    if (!$Installed) {
        & npm.cmd ci --ignore-scripts --no-audit --no-fund
        if ($LASTEXITCODE) {throw 'npm ci failed'}
    }
    & npm.cmd run check
    if ($LASTEXITCODE) {throw 'Type check failed'}
    foreach ($entry in @('index','phone','showcase')) {
        $env:OPC_BUILD_ENTRY=$entry
        & npm.cmd run build
        if ($LASTEXITCODE) {throw "Build failed for $entry"}
    }
    & $python -B (Join-Path $PSScriptRoot 'package_preview.py')
    if ($LASTEXITCODE) {throw 'Standalone packaging failed'}
} finally {
    $env:OPC_BUILD_ENTRY=$prior
    Pop-Location
}
