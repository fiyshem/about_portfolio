@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules" (
  echo Installing Node.js dependencies first...
  call npm install
  if errorlevel 1 goto :error
)
call npm run check
if errorlevel 1 goto :error
echo.
echo Portfolio check completed successfully.
pause
goto :end
:error
echo.
echo Portfolio check failed. See the messages above.
pause
:end
endlocal
