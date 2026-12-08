@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo  UMAR FAIZ - PORTFOLIO
 echo ==========================================
if not exist "node_modules" (
  echo Installing Node.js dependencies...
  call npm install
  if errorlevel 1 goto :error
)
echo Checking portfolio files...
call npm run check
if errorlevel 1 goto :error
echo Starting the portfolio at http://localhost:3000
call npm start
goto :end
:error
echo.
echo Something went wrong. Check the messages above.
pause
:end
endlocal
