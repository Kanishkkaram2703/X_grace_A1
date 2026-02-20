@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script
@REM ----------------------------------------------------------------------------

@echo off
setlocal

set "MAVEN_PROJECTBASEDIR=%~dp0"
set "WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar"

if not exist "%WRAPPER_JAR%" (
    echo Error: Could not find maven-wrapper.jar at %WRAPPER_JAR%
    exit /b 1
)

if defined JAVA_HOME (
    set "JAVA_EXE=%JAVA_HOME%\bin\java.exe"
) else (
    for %%i in (java.exe) do set "JAVA_EXE=%%~$PATH:i"
)

if not defined JAVA_EXE (
    echo Error: JAVA_HOME is not set and java.exe could not be found in PATH.
    exit /b 1
)

echo Using Java: %JAVA_EXE%
echo Using Maven Wrapper: %WRAPPER_JAR%

"%JAVA_EXE%" ^
  "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" ^
  -jar "%WRAPPER_JAR%" %*

endlocal
