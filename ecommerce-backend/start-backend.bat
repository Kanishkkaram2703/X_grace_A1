@echo off
title X-Grace E-Commerce Backend
color 0A

echo ============================================
echo    X-Grace E-Commerce Backend Startup
echo ============================================
echo.

:: Set Maven path
set "MAVEN_HOME=E:\Application\apache-maven-3.9.12-bin\apache-maven-3.9.12"
set "PATH=%MAVEN_HOME%\bin;%PATH%"

:: Navigate to project directory
cd /d "%~dp0"

echo [INFO] Starting E-Commerce Backend...
echo [INFO] Maven Home: %MAVEN_HOME%
echo [INFO] Project Directory: %cd%
echo.

:: Run Spring Boot application
call "%MAVEN_HOME%\bin\mvn.cmd" spring-boot:run

:: If exits, pause to see any error messages
echo.
echo ============================================
echo    Application Stopped
echo ============================================
pause
