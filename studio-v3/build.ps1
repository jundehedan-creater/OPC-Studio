$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$cache = Join-Path $root 'work/studio-v30'
$base = Join-Path $root 'work/vendor/OpenBot/app'
$stage = Join-Path $cache 'app'
[IO.Directory]::CreateDirectory($stage) | Out-Null
$python = Join-Path $root 'work/agui-venv/Scripts/python.exe'
# Local build staging is separate from the existing workbench. No installs.
@'
from pathlib import Path
import shutil,sys
base,project,target=map(Path,sys.argv[1:])
assert project.name=="studio-v3" and target.parent.name=="studio-v30"
assert base.is_dir() and (base/"src/theme.css").is_file() and (base/"node_modules").is_dir(), "Missing OpenBot source or workspace dependencies"
if not (target/'src/theme.css').is_file():
    shutil.copytree(base/'src',target/'src',dirs_exist_ok=True,ignore=shutil.ignore_patterns('opc-studio','*.test.*','*.spec.*'))
shutil.copytree(project/'app',target,dirs_exist_ok=True)
shutil.copy2(project/'LICENSE',target.parent/'LICENSE')
shutil.copy2(base.parent/'tsconfig.base.json',target.parent/'tsconfig.base.json')
'@ | & $python -B - $base $PSScriptRoot $stage
if ($LASTEXITCODE) { throw 'Could not prepare the V3.0 build.' }
$deps = Join-Path $stage 'node_modules'
if (-not (Test-Path -LiteralPath $deps)) {
    New-Item -ItemType Junction -Path $deps -Target (Join-Path $base 'node_modules') | Out-Null
}
Push-Location $stage
try {
    foreach($entry in @('index','phone','showcase')){
        $env:OPC_BUILD_ENTRY=$entry
        & node 'node_modules/vite/bin/vite.js' build --config vite.opc.config.ts --configLoader runner --logLevel error
        if ($LASTEXITCODE) { throw "V3.0 build failed: $entry" }
    }
    & $python -B (Join-Path $PSScriptRoot 'package_preview.py')
    if ($LASTEXITCODE) { throw 'Packaging failed.' }
} finally {
    Remove-Item Env:OPC_BUILD_ENTRY -ErrorAction SilentlyContinue
    Pop-Location
}
