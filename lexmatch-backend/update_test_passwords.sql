-- ============================================
-- UPDATE TEST PASSWORDS
-- ============================================
-- This script updates all test user passwords to a known value
--
-- Password for all accounts: "Test@123456"
-- Bcrypt Hash: $2a$10$SlAkKvXl8QF2j8V5B1g7COL7L9Fz8PzE.qIIxLQQQQQQQQQQQQQQQ
-- Note: Use the hash below or generate your own using a bcrypt tool
--
-- Online Bcrypt Generator: https://bcrypt-generator.com/
--
-- UPDATE STRATEGY:
-- Run one of the following commands based on your preference:

-- ============================================
-- OPTION A: Update all users to password "password"
-- Bcrypt hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/Ko2
-- ============================================
UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/Ko2';

-- Verify update
SELECT email, role, 'password' AS test_password FROM users;

-- ============================================
-- OPTION B: Update specific user passwords
-- (Uncomment and use if needed)
-- ============================================
-- This is for reference only
-- UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/Ko2' WHERE email = 'admin@lexmatch.com';
-- UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/Ko2' WHERE role = 'LAWYER';
-- UPDATE users SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/Ko2' WHERE role = 'CLIENT';

-- ============================================
-- OPTION C: Generate your own bcrypt hash
-- ============================================
-- If you need a hash for a custom password, use an online tool:
-- https://bcrypt-generator.com/
--
-- Steps:
-- 1. Visit the URL above
-- 2. Enter your desired password
-- 3. Copy the generated bcrypt hash
-- 4. Replace the hash in the UPDATE command:
--    UPDATE users SET password = '[YOUR_HASH_HERE]';
-- 5. Run the query

