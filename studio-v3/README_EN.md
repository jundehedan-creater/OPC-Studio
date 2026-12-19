# OPC / Studio 3.0

A TRAE-led workbench for coordinating local agents, pausing for human judgment, and tracing a delivery back to the decision that shaped it.

[Chinese](README.md) · [Interactive demo](https://opc-research-studio-20261206.netlify.app/) · [Film](https://opc-research-studio-20261206.netlify.app/film.html) · [Downloads](https://github.com/jundehedan-creater/OPC-Studio/releases/tag/v3.0.0)

## Try it

Open index.html in the extracted Showcase package. The two anonymized replays use fictional prices and real task events. Switch reports with 1 and 2. Select the decision to jump into the 3D timeline. F toggles full screen and G opens the cloud concept. No login or local service is needed.

## Local workspace

Extract the Developer package to a writable directory on Windows x64. Install Python 3.12 and double-click Start-OPC.cmd. The first run installs pinned server dependencies into a local virtual environment. The launcher opens an authenticated page on loopback. Keep ports 8787 and 8794 free. For development install Node.js 22.12+ and npm, then run from the repository root:

~~~powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\setup.ps1 -Build -Mcp
.\Start-OPC.cmd
~~~

The frontend uses the included OpenBot-derived sources and package-lock.json. The build refreshes the local and offline packages. The optional MCP setup generates work/trae-mcp.local.json for review. Enable only configured services in your own TRAE client. No external agent is installed, authenticated or dispatched automatically.

## Integration boundaries

See [integration guide](../docs/INTEGRATIONS.md) and [workflow](../docs/ARCHITECTURE.md). Provide a local Hermes session mapping, install your chosen CLIs and opt in individually. The public Grok bridge uses a user-supplied webhook, a process environment token and manually imported JSON replies. Never commit secrets or task data. Unattended shutdown continuation and autonomous phone delivery are concept scenes. Third-party notices are included under studio-v3/dist. Keep the upstream licenses with their respective components.
