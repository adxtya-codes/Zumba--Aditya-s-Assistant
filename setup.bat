@echo off
echo ================================
echo Voice Chat Website Setup
echo ================================
echo.

echo Step 1: Installing server dependencies...
cd server
call npm install
if errorlevel 1 (
    echo Failed to install server dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Creating .env file...
if not exist .env (
    copy .env.example .env
    echo .env file created! Please edit server\.env with your API keys.
) else (
    echo .env file already exists.
)

echo.
echo ================================
echo Setup Complete!
echo ================================
echo.
echo Next steps:
echo 1. Edit server\.env with your API keys:
echo    - GROQ_API_KEY
echo    - AZURE_SPEECH_KEY
echo    - AZURE_SPEECH_REGION
echo.
echo 2. Edit client\app.js CONFIG object with Azure keys
echo.
echo 3. Start the server:
echo    cd server
echo    npm start
echo.
echo 4. Open client\index.html in your browser
echo.
pause
