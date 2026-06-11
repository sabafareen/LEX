-- ============================================================
-- LexMatch Database Setup
-- Create database, user, and grant permissions
-- ============================================================

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS lexmatch_db;

-- Create user if it doesn't exist
CREATE USER IF NOT EXISTS 'lexmatch_user'@'localhost' IDENTIFIED BY 'root@39';

-- Grant all privileges on lexmatch_db to lexmatch_user
GRANT ALL PRIVILEGES ON lexmatch_db.* TO 'lexmatch_user'@'localhost';
GRANT ALL PRIVILEGES ON lexmatch_db.* TO 'lexmatch_user'@'%';

-- Flush privileges to apply changes
FLUSH PRIVILEGES;

-- Confirm the user was created
SELECT User, Host FROM mysql.user WHERE User = 'lexmatch_user';
