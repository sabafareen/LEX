-- Migration: Add name and email columns to lawyers table for easier identification
-- This makes the database easier to query without joining tables

-- Add columns if they don't exist
ALTER TABLE lawyers ADD COLUMN IF NOT EXISTS user_name VARCHAR(255);
ALTER TABLE lawyers ADD COLUMN IF NOT EXISTS user_email VARCHAR(255);

-- Backfill existing lawyers with name and email from users table
UPDATE lawyers l
JOIN users u ON l.user_id = u.id
SET l.user_name = u.name, l.user_email = u.email
WHERE l.user_name IS NULL OR l.user_email IS NULL;

-- Verify the update
SELECT id, user_id, user_name, user_email, specialization, location, status 
FROM lawyers;
