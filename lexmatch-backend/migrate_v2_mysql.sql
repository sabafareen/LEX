-- ============================================================
-- LexMatch v2 - Full Database Migration Script
-- MySQL Version
-- Run this against your existing lexmatch_db MySQL database
-- ============================================================

-- Step 1: Modify users.role to include ADMIN
ALTER TABLE users MODIFY COLUMN role ENUM('CLIENT', 'LAWYER', 'ADMIN') DEFAULT 'CLIENT';

-- Step 2: ADD approval and suspension to lawyers table
ALTER TABLE lawyers
  ADD COLUMN IF NOT EXISTS is_approved BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS is_suspended BOOLEAN DEFAULT FALSE;

-- Step 3: EXPAND cases.status to include SUCCESS and FAILED
ALTER TABLE cases MODIFY COLUMN status ENUM('OPEN','IN_PROGRESS','CLOSED','SUCCESS','FAILED') DEFAULT 'OPEN';

-- Step 4: ADD file support to chat_messages
ALTER TABLE chat_messages
  ADD COLUMN IF NOT EXISTS file_url VARCHAR(500) NULL,
  ADD COLUMN IF NOT EXISTS file_name VARCHAR(255) NULL,
  ADD COLUMN IF NOT EXISTS file_type VARCHAR(50) NULL;

ALTER TABLE chat_messages MODIFY COLUMN message_type ENUM('TEXT','IMAGE','PDF','FILE') DEFAULT 'TEXT';

-- Step 5: CREATE audit_logs table
CREATE TABLE IF NOT EXISTS audit_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  admin_id INT NOT NULL,
  action VARCHAR(100) NOT NULL,
  target_type ENUM('LAWYER','CLIENT','CASE','CONVERSATION') NOT NULL,
  target_id INT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_admin (admin_id),
  INDEX idx_target (target_type, target_id)
);

-- Step 6: SEED Admin user (password = 'admin123' BCrypt hashed)
INSERT INTO users (name, email, password, role, phone, created_at)
VALUES (
  'Super Admin',
  'admin@lexmatch.com',
  '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8RG0W.V3J.kFt6Z1nK',
  'ADMIN',
  '0000000000',
  NOW()
) ON DUPLICATE KEY UPDATE role = 'ADMIN';

-- Step 7: Approve existing lawyers (so existing test data still works)
UPDATE lawyers SET is_approved = TRUE, is_suspended = FALSE;

-- Step 8: CREATE file_uploads table (track all uploads)
CREATE TABLE IF NOT EXISTS file_uploads (
  id INT PRIMARY KEY AUTO_INCREMENT,
  uploader_id INT NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_size BIGINT,
  upload_context ENUM('CHAT','CASE_DOCUMENT') DEFAULT 'CHAT',
  conversation_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_uploader (uploader_id),
  INDEX idx_conversation (conversation_id)
);

-- Done
SELECT 'Migration v2 complete - MySQL version.' AS status;

