@echo off
setlocal EnableDelayedExpansion

REM Polify Setup Script for Windows
REM This script installs all dependencies and sets up the development environment

echo 🚀 Setting up Polify development environment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 18 or higher.
    echo Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo [SUCCESS] Node.js detected

REM Check if pnpm is installed
pnpm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] pnpm is not installed. Installing pnpm...
    npm install -g pnpm@9.0.0
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install pnpm
        pause
        exit /b 1
    )
    echo [SUCCESS] pnpm installed successfully
) else (
    echo [SUCCESS] pnpm detected
)

REM Install dependencies
echo [INFO] Installing dependencies...
pnpm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo [SUCCESS] All dependencies installed successfully!

REM Check if there are any linting issues
echo [INFO] Running lint check...
pnpm lint
if %errorlevel% neq 0 (
    echo [WARNING] Some linting issues were found. You may want to fix them.
) else (
    echo [SUCCESS] No linting issues found
)

REM Display available commands
echo.
echo 🎉 Setup complete! Here are the available commands:
echo.
echo [INFO] Development commands:
echo   pnpm dev              # Run all apps in development mode
echo   pnpm dev:web          # Run web app only
echo   pnpm dev:api          # Run API server only
echo   pnpm dev:mobile       # Run mobile app only
echo   pnpm dev:desktop      # Run desktop app only
echo   pnpm dev:docs         # Run docs app only
echo.
echo [INFO] Build commands:
echo   pnpm build            # Build all apps
echo   pnpm build:web        # Build web app only
echo   pnpm build:api        # Build API server only
echo   pnpm build:mobile     # Build mobile app only
echo   pnpm build:desktop    # Build desktop app only
echo   pnpm build:docs       # Build docs app only
echo.
echo [INFO] Utility commands:
echo   pnpm lint             # Run linting
echo   pnpm format           # Format code
echo   pnpm check-types      # Check TypeScript types
echo.
echo [SUCCESS] To start developing, run:
echo   pnpm dev
echo.
echo [WARNING] Note: Make sure to set up your environment variables in .env files if needed.

pause
