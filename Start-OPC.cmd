@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup.ps1" -Start -OpenBrowser
if errorlevel 1 pause
