@echo off
REM ============================================================
REM LexMatch v2 Database Migration Runner
REM Windows Batch Script
REM ============================================================

echo.
echo ========================================================
echo LexMatch v2 - Database Migration Script
echo ========================================================
echo.

setlocal enabledelayedexpansion

REM Check if PostgreSQL is installed
echo Checking for PostgreSQL...
where psql >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: PostgreSQL psql command not found in PATH
    echo Please add PostgreSQL bin directory to your PATH
    echo.
    echo PostgreSQL is typically located at:
    echo   C:\Program Files\PostgreSQL\15\bin
    echo   or
    echo   C:\Program Files (x86)\PostgreSQL\15\bin
    echo.
    pause
    exit /b 1
)

echo PostgreSQL found!
echo.

REM Set database credentials
set DB_NAME=lexmatch_db
set DB_USER=lexmatch_user
set DB_HOST=localhost
set DB_PORT=5432

echo Database Configuration:
echo   Name: %DB_NAME%
echo   User: %DB_USER%
echo   Host: %DB_HOST%
echo   Port: %DB_PORT%
echo.

REM Run migration
echo Running migration script...
echo.

psql -h %DB_HOST% -p %DB_PORT% -U %DB_USER% -d %DB_NAME% -f migrate_v2.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo SUCCESS! Migration completed successfully.
    echo ========================================================
    echo.
    echo Migration Changes Applied:
    echo   1. Added ADMIN role to users table
    echo   2. Added is_approved and is_suspended to lawyers
    echo   3. Added SUCCESS and FAILED status to cases
    echo   4. Added file support to chat_messages
    echo   5. Created audit_logs table
    echo   6. Created admin@lexmatch.com account (password: admin123)
    echo   7. Approved existing lawyers
    echo   8. Created file_uploads table
    echo.
    pause
) else (
    echo.
    echo ========================================================
    echo ERROR! Migration failed.
    echo ========================================================
    echo.
    pause
    exit /b 1
)

