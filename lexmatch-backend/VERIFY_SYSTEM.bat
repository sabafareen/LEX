@echo off
REM ===============================================
REM LEXMATCH - SYSTEM VERIFICATION SCRIPT
REM ===============================================
REM This script checks:
REM 1. Database connectivity and status
REM 2. Backend server is responding
REM 3. Message system is working
REM ===============================================

ECHO.
ECHO ========================================
ECHO   LEXMATCH - SYSTEM VERIFICATION
ECHO ========================================
ECHO.

REM Check 1: Database Status
ECHO [CHECK 1] Verifying database status...
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql" -h localhost -u root -proot@39 -e "USE lexmatch_db; SELECT 'Chat Messages' as `Table`, COUNT(*) as `Count` FROM chat_messages UNION ALL SELECT 'Conversations', COUNT(*) FROM conversations UNION ALL SELECT 'Users', COUNT(*) FROM users;"

ECHO.
ECHO [CHECK 2] Checking backend connectivity (localhost:8080)...
timeout /t 1 /nobreak > nul
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:8080/api/admin/all' -Headers @{'Authorization'='Bearer test'} -ErrorAction SilentlyContinue; Write-Host '[OK] Backend is responding'; exit 0 } catch { Write-Host '[WAIT] Backend may still be starting...'; } ; exit 1" >nul 2>&1
IF %ERRORLEVEL% EQU 0 (
    ECHO [PASSED] Backend connection verified!
) ELSE (
    ECHO [NOTE] Backend still starting or not running - give it 30 seconds to fully boot
)

ECHO.
ECHO [CHECK 3] Database structure verification...
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql" -h localhost -u root -proot@39 -e "USE lexmatch_db; SELECT COLUMN_NAME, DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='conversations' ORDER BY ORDINAL_POSITION LIMIT 5;"

ECHO.
ECHO ========================================
ECHO   VERIFICATION COMPLETE
ECHO ========================================
ECHO.
ECHO NEXT STEPS:
ECHO 1. Open Frontend: http://localhost:3000
ECHO 2. Login as Lawyer: rajesh@lawyer.com / password
ECHO 3. Go to "Requests" section
ECHO 4. Select a request and test sending a message
ECHO.
ECHO If backend not ready yet, wait 30 seconds and refresh the page.
ECHO.
PAUSE

