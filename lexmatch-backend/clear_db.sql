-- Delete all data from LexMatch database tables
-- This script only deletes rows, not the table structures

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Delete all data from each table
DELETE FROM chat_messages;
DELETE FROM conversations;
DELETE FROM case_history;
DELETE FROM lawyers;
DELETE FROM users;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- Verify tables are empty
SELECT 'Users count:', COUNT(*) FROM users
UNION ALL
SELECT 'Lawyers count:', COUNT(*) FROM lawyers
UNION ALL
SELECT 'Conversations count:', COUNT(*) FROM conversations
UNION ALL
SELECT 'Chat Messages count:', COUNT(*) FROM chat_messages
UNION ALL
SELECT 'Case History count:', COUNT(*) FROM case_history;

