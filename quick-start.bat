@echo off
echo 🐾 Puppy Hotel Quick Start
echo =========================

rem Navigate to project directory
cd /d "%~dp0"

rem Initialize git
echo 📂 Initializing git repository...
git init
git add .
git commit -m "Initial commit: Puppy Hotel landing page"

rem Install dependencies
echo 📦 Installing dependencies...
call npm install

rem Check if ngrok is installed
ngrok version >nul 2>&1
if errorlevel 1 (
    echo 🌐 Installing ngrok...
    call npm install -g ngrok
)

echo.
echo ✅ Setup complete!
echo.
echo 🚀 To start:
echo    1. npm run dev
echo    2. In another terminal: ngrok http 3000
echo.
echo Your puppy hotel will be running locally and accessible via ngrok tunnel!