@echo off
rem Builds PACK.md = every file Claude needs to see, in one paste.
rem Double-click after any code change, then hand PACK.md to Claude.
cd /d "%~dp0"
set "OUT=PACK.md"

> "%OUT%" echo # CONTEXT PACK - Inside The Machine
>> "%OUT%" echo.
>> "%OUT%" echo Remotion project, pixel-art CPU explainer. Read CLAUDE.md first, then STATUS.md.
>> "%OUT%" echo.

for %%f in (CLAUDE.md STATUS.md src\Root.tsx src\Machine.tsx) do call :add "%%f"
for %%f in (src\pixel\*.tsx) do call :add "%%f"
for %%f in (src\pixel\*.ts) do call :add "%%f"

echo Wrote PACK.md
goto :eof

:add
>> "%OUT%" echo.
>> "%OUT%" echo ^<^<^< FILE: %~1
>> "%OUT%" echo.
type %1 >> "%OUT%"
>> "%OUT%" echo.
>> "%OUT%" echo ^>^>^> END FILE
goto :eof
