@echo off
title X-Grace E-Commerce - Stop Server
color 0C

echo ============================================
echo    Stopping E-Commerce Backend Server
echo ============================================
echo.

:: Find and kill Java process running on port 8080
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080 ^| findstr LISTENING') do (
    echo [INFO] Found process on port 8080: PID %%a
    taskkill /F /PID %%a
    echo [INFO] Process %%a terminated.
)

echo.
echo [INFO] Server stopped successfully!
echo.
pause
