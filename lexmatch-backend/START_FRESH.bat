@echo off
REM ===============================================
REM LEXMATCH - COMPLETE FRESH START SCRIPT
REM ===============================================
REM This script will:
REM 1. Clear all old messages from the database
REM 2. Start the backend server
REM 3. Start the frontend server
REM ===============================================

ECHO.
ECHO ========================================
ECHO   LEXMATCH - FRESH START SETUP
ECHO ========================================
ECHO.

REM Step 1: Clear all chat messages from database
ECHO [STEP 1] Clearing all old chat messages from database...
REM Using the full path to MySQL
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql" -h localhost -u root -proot@39 < "%~dp0clear_all_messages.sql"
IF %ERRORLEVEL% EQU 0 (
    ECHO [SUCCESS] Database cleaned - all old messages removed!
) ELSE (
    ECHO [ERROR] Failed to clean database
    PAUSE
    EXIT /B 1
)

ECHO.
ECHO [STEP 2] Starting Backend Server (Port 8080)...
ECHO Starting Java backend application...
START "LexMatch Backend" cmd /k java -jar "%~dp0target\lexmatch-backend-1.0.0.jar"
TIMEOUT /T 5 /NOBREAK

ECHO.
ECHO [STEP 3] Starting Frontend Server (Port 3000)...
IF EXIST "%~dp0..\lexmatch-frontend\node_modules" (
    cd /d "%~dp0..\lexmatch-frontend"
    START "LexMatch Frontend" cmd /k npm start
) ELSE (
    ECHO Frontend dependencies not installed. Installing now...
    cd /d "%~dp0..\lexmatch-frontend"
    call npm install
    START "LexMatch Frontend" cmd /k npm start
)

ECHO.
ECHO ========================================
ECHO   SETUP COMPLETE!
ECHO ========================================
ECHO.
ECHO Backend: http://localhost:8080
ECHO Frontend: http://localhost:3000
ECHO.
ECHO TEST ACCOUNTS:
ECHO ==========================================
ECHO LAWYER LOGIN:
ECHO   Email: rajesh@lawyer.com
ECHO   Password: password
ECHO   (Can now respond to client requests!)
ECHO.
ECHO CLIENT LOGIN:
ECHO   Email: john@client.com
ECHO   Password: password
ECHO.
ECHO ==========================================
PAUSE

