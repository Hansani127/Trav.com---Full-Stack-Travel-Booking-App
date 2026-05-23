@echo off
echo ==========================================
echo   Travel Booking App - Quick Start
echo ==========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from https://nodejs.org
    pause
    exit /b 1
)

echo [1/4] Installing backend dependencies...
cd backend
npm install
if errorlevel 1 (
    echo ERROR: npm install failed
    pause
    exit /b 1
)

echo.
echo [2/4] Seeding database with demo data...
npm run seed
if errorlevel 1 (
    echo WARNING: Database seeding had issues. Continuing anyway...
)

echo.
echo [3/4] Starting backend server...
start "Backend Server" cmd /k "npm start"

echo.
echo [4/4] Starting frontend server...
cd ..rontend
start "Frontend Server" cmd /k "npx serve ."

echo.
echo ==========================================
echo   Servers started successfully!
echo ==========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Login with:
echo   Email: edward@hello.com
echo   Password: password123
echo.
pause
