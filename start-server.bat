@echo off
title ErikRun Webszerver
cd /d "%~dp0"
echo ==============================================
echo   ErikRun jatek szerver inditasa...
echo ==============================================
start http://localhost:8080/
powershell -NoProfile -ExecutionPolicy Bypass -File server.ps1
pause
