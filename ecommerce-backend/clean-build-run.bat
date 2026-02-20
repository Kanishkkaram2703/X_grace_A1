@echo off
title X-Grace E-Commerce - Clean Build & Run
color 0B

echo ============================================
echo    X-Grace E-Commerce - Clean Build
echo ============================================
echo.

:: Set Maven path
set "MAVEN_HOME=E:\Application\apache-maven-3.9.12-bin\apache-maven-3.9.12"
set "PATH=%MAVEN_HOME%\bin;%PATH%"

:: Navigate to project directory
cd /d "%~dp0"

echo [INFO] Maven Home: %MAVEN_HOME%
echo [INFO] Project Directory: %cd%
echo.

echo [STEP 1/3] Cleaning previous build...
call "%MAVEN_HOME%\bin\mvn.cmd" clean
if errorlevel 1 goto :error

echo.
echo [STEP 2/3] Compiling project...
call "%MAVEN_HOME%\bin\mvn.cmd" compile
if errorlevel 1 goto :error

echo.
echo [STEP 3/3] Starting application...
call "%MAVEN_HOME%\bin\mvn.cmd" spring-boot:run
goto :end

:error
echo.
echo ============================================
echo    BUILD FAILED! Check errors above.
echo ============================================
pause
exit /b 1

:end
echo.
echo ============================================
echo    Application Stopped
echo ============================================
pause
