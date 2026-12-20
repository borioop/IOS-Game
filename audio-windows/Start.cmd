@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -File "%~dp0Audio.ps1"
pause
