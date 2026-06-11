-- Migration: Add client_name and lawyer_name columns to conversations table
-- This makes conversations table readable without joining to users table

-- Add columns if they don't exist
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS client_name VARCHAR(255);
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS lawyer_name VARCHAR(255);

-- Backfill existing conversations with names from users table
UPDATE conversations c
JOIN users client_user ON c.clientId = client_user.id
JOIN users lawyer_user ON c.lawyerId = lawyer_user.id
SET c.client_name = client_user.name, c.lawyer_name = lawyer_user.name
WHERE c.client_name IS NULL OR c.lawyer_name IS NULL;

-- Verify the update
SELECT id, clientId, client_name, lawyerId, lawyer_name, status, createdAt
FROM conversations;

