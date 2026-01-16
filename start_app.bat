@echo off
setlocal
echo ===================================================
echo Starting Persona Decision App (Web Mode)
echo ===================================================

REM Check if npx is in PATH
where npx >nul 2>nul
if %errorlevel% neq 0 (
    echo 'npx' command not found in PATH.
    echo Attempting to find Node.js in standard location...
    
    if exist "C:\Program Files\nodejs\npx.cmd" (
        set "PATH=%PATH%;C:\Program Files\nodejs"
        echo Added Node.js to temporary PATH.
    ) else (
        echo [ERROR] could not find Node.js. Please verify installation.
        pause
        exit /b
    )
)

echo.
echo Make sure you have Node.js installed.
echo This window will stay open to keep the server running.
echo The app should open in your default browser automatically.
echo.
echo If it doesn't open, visit: http://localhost:8081
echo.
cd /d "%~dp0"
call npx expo start --web
pause
