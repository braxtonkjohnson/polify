@echo off
REM Polify Run Script for Windows
REM Quick script to run the development environment

echo 🚀 Starting Polify development environment...

REM Check if dependencies are installed
if not exist "node_modules" (
    echo ❌ Dependencies not installed. Please run setup.bat first.
    pause
    exit /b 1
)

REM Start all apps in development mode
echo Starting all applications...
pnpm dev
