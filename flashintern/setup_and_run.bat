@echo off
echo Installing dependencies...
npm install
if %ERRORLEVEL% NEQ 0 (
    echo Error installing dependencies. Please ensure Node.js is installed.
    pause
    exit /b %ERRORLEVEL%
)

echo Starting FlashIntern development server...
npm run dev
pause
