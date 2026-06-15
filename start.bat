@echo off
title CineVault — Starting...
color 0A

echo.
echo  ╔══════════════════════════════════════╗
echo  ║        CineVault Video Player        ║
echo  ╚══════════════════════════════════════╝
echo.

:: ── Check Node.js is installed ──────────────────
node --version >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo  [ERROR] Node.js is not installed or not in PATH.
    echo.
    echo  Please download it from: https://nodejs.org
    echo  Install it, then double-click this file again.
    echo.
    pause
    exit /b 1
)

:: ── Check server.js exists ───────────────────────
if not exist "%~dp0server.js" (
    color 0C
    echo  [ERROR] server.js not found in this folder.
    echo  Make sure server.js is in the same folder as this .bat file.
    echo.
    pause
    exit /b 1
)

:: ── Kill any old instance on port 3000 ──────────
echo  Checking for existing server on port 3000...
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3000 "') do (
    taskkill /PID %%a /F >nul 2>&1
)

:: ── Start the server in background ──────────────
echo  Starting CineVault server...
start "" /B node "%~dp0server.js"

:: ── Wait for server to be ready ──────────────────
echo  Waiting for server to be ready...
timeout /t 2 /nobreak >nul

:: ── Verify server started ────────────────────────
:checkloop
netstat -aon 2>nul | findstr ":3000 " >nul
if %errorlevel% neq 0 (
    timeout /t 1 /nobreak >nul
    goto checkloop
)

:: ── Open browser ─────────────────────────────────
echo  Opening browser...
start "" "http://localhost:3000"

:: ── Keep window open (server runs here) ──────────
title CineVault — Running on http://localhost:3000
color 0B
echo.
echo  ╔══════════════════════════════════════╗
echo  ║  ✔  CineVault is running!            ║
echo  ║                                      ║
echo  ║  URL : http://localhost:3000         ║
echo  ║                                      ║
echo  ║  Close this window to stop server.   ║
echo  ╚══════════════════════════════════════╝
echo.

:: Run node in foreground so closing the window stops the server
node "%~dp0server.js"

echo.
echo  Server stopped. Press any key to exit.
pause >nul
