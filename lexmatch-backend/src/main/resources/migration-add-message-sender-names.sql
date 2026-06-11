-- Migration: Add sender_name column to chat_messages table
-- This makes messages readable with sender names without joining to users table

-- Add column if it doesn't exist
ALTER TABLE chat_messages ADD COLUMN IF NOT EXISTS sender_name VARCHAR(255);

-- Backfill existing messages with sender names from users table
UPDATE chat_messages cm
JOIN users u ON cm.senderId = u.id
SET cm.sender_name = u.name
WHERE cm.sender_name IS NULL;

-- Verify the update
SELECT id, conversationId, senderId, sender_name, text, sentAt 
FROM chat_messages;
