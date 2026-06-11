-- ============================================================
-- LexMatch v2 - Full Database Migration Script
-- PostgreSQL Version
-- Run this against your existing lexmatch_db PostgreSQL database
-- ============================================================

-- Step 1: ADD ADMIN role to users.role enum
-- PostgreSQL requires adding new type or modifying domain
ALTER TYPE user_role ADD VALUE 'ADMIN' BEFORE 'CLIENT';

-- Step 2: ADD approval and suspension to lawyers table
ALTER TABLE lawyers
  ADD COLUMN IF NOT EXISTS is_approved BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS is_suspended BOOLEAN DEFAULT FALSE;

-- Step 3: EXPAND cases.status enum
ALTER TYPE case_status ADD VALUE 'SUCCESS';
ALTER TYPE case_status ADD VALUE 'FAILED';

-- Step 4: ADD file support to chat_messages
ALTER TABLE chat_messages
  ADD COLUMN IF NOT EXISTS file_url VARCHAR(500) NULL,
  ADD COLUMN IF NOT EXISTS file_name VARCHAR(255) NULL,
  ADD COLUMN IF NOT EXISTS file_type VARCHAR(50) NULL;

-- Modify message_type enum
ALTER TYPE message_type ADD VALUE 'IMAGE';
ALTER TYPE message_type ADD VALUE 'PDF';
ALTER TYPE message_type ADD VALUE 'FILE';

-- Step 5: CREATE audit_logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id SERIAL PRIMARY KEY,
  admin_id INT NOT NULL,
  action VARCHAR(100) NOT NULL,
  target_type VARCHAR(50) NOT NULL CHECK (target_type IN ('LAWYER','CLIENT','CASE','CONVERSATION')),
  target_id INT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_audit_admin ON audit_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_audit_target ON audit_logs(target_type, target_id);

-- Step 6: SEED Admin user (password = 'admin123' BCrypt hashed)
-- Only insert if not exists
INSERT INTO users (name, email, password, role, phone, created_at)
VALUES (
  'Super Admin',
  'admin@lexmatch.com',
  '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8RG0W.V3J.kFt6Z1nK',
  'ADMIN',
  '0000000000',
  NOW()
)
ON CONFLICT (email) DO UPDATE SET role = 'ADMIN';

-- Step 7: Approve existing lawyers
UPDATE lawyers SET is_approved = TRUE, is_suspended = FALSE
WHERE is_approved IS NULL OR is_approved = FALSE;

-- Step 8: CREATE file_uploads table
CREATE TABLE IF NOT EXISTS file_uploads (
  id SERIAL PRIMARY KEY,
  uploader_id INT NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_size BIGINT,
  upload_context VARCHAR(50) NOT NULL CHECK (upload_context IN ('CHAT','CASE_DOCUMENT')),
  conversation_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_file_uploader ON file_uploads(uploader_id);
CREATE INDEX IF NOT EXISTS idx_file_conversation ON file_uploads(conversation_id);

-- CONFIRMATION
SELECT 'Migration v2 complete!' AS status;

