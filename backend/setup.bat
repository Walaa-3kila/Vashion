@echo off
REM Vashion Backend Setup Script for Windows

echo.
echo ==================================================
echo.  VASHION BACKEND SETUP
echo ==================================================
echo.

REM Check Node.js
echo Checking Node.js...
where node >nul 2>nul
if errorlevel 1 (
    echo Node.js is not installed
    echo Install from: https://nodejs.org
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo Node.js %NODE_VERSION% is installed

REM Install dependencies
echo.
echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo Failed to install dependencies
    pause
    exit /b 1
)

REM Create .env if not exists
echo.
echo Checking configuration...
if exist ".env" (
    echo .env file exists
) else (
    echo Creating default .env file...
    (
        echo DB_HOST=localhost
        echo DB_PORT=3306
        echo DB_USER=root
        echo DB_PASSWORD=Ms@@56200
        echo DB_NAME=vashion
        echo PORT=5000
        echo NODE_ENV=development
        echo JWT_SECRET=your_jwt_secret_key_change_this_in_production
        echo JWT_EXPIRE=7d
        echo AI_SERVICE_URL=http://localhost:5001
    ) > .env
    echo Default .env created
)

REM Display instructions
echo.
echo ==================================================
echo SETUP COMPLETE!
echo ==================================================
echo.
echo Next Steps:
echo.
echo 1. Setup Database:
echo    mysql -u root -p ^< database.sql
echo.
echo 2. Start the backend:
echo    npm run dev
echo.
echo 3. API will be available at:
echo    http://localhost:5000
echo.
echo ==================================================
echo.

pause
