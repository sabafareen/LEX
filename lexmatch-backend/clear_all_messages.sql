-- ============================================
-- LEXMATCH - CLEAR ALL MESSAGES SCRIPT
-- ============================================
-- This script DELETES all chat messages while keeping:
-- - Users (Admin, Lawyers, Clients)
-- - Lawyers profiles
-- - Cases (client requests/cases)
-- - Conversations (empty, ready for new chats)
-- - Case history (lawyer history)
-- ============================================

USE lexmatch_db;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- DELETE ALL MESSAGES BUT KEEP CONVERSATIONS
DELETE FROM chat_messages;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- VERIFICATION QUERIES
SELECT '=== MESSAGE CLEANUP COMPLETE ===' as Status;
SELECT '' as '';

SELECT 'Table Row Counts After Cleanup:' as '';
SELECT 'Chat Messages:' as Table_Name, COUNT(*) as Row_Count FROM chat_messages
UNION ALL
SELECT 'Conversations:', COUNT(*) FROM conversations
UNION ALL
SELECT 'Users:', COUNT(*) FROM users
UNION ALL
SELECT 'Lawyers:', COUNT(*) FROM lawyers
UNION ALL
SELECT 'Cases:', COUNT(*) FROM cases
UNION ALL
SELECT 'Case History:', COUNT(*) FROM case_history;

SELECT '' as '';
SELECT '=== ALL MESSAGES CLEARED ===' as Status;
SELECT '=== CONVERSATIONS READY FOR NEW RESPONSES ===' as Status;
SELECT count(*) as 'Total_Conversations_Ready' FROM conversations;

