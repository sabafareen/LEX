-- LexMatch Database Sample Data Insert Script
-- This script inserts sample data for testing all roles

-- ============================================
-- 1. USERS TABLE
-- ============================================
INSERT INTO users (id, name, email, password, role, created_at) VALUES
-- Admin User (auto-seeded by DataLoader, but adding here for reference)
(1, 'Admin User', 'admin@lexmatch.local', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'ADMIN', NOW()),

-- Lawyer Users
(2, 'Rajesh Kumar', 'rajesh@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()),
(3, 'Priya Sharma', 'priya@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()),
(4, 'Amit Patel', 'amit@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()),

-- Client Users
(5, 'John Doe', 'john@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW()),
(6, 'Alice Johnson', 'alice@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW()),
(7, 'Bob Smith', 'bob@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW());

-- ============================================
-- 2. LAWYERS TABLE
-- ============================================
INSERT INTO lawyers (id, user_id, specialization, location, experience_years, min_budget, bci_certificate, enrollment_number, bio, user_name, user_email) VALUES
(1, 2, 'Criminal Law', 'Delhi', 8, 5000.00, 'BCI123456', 'BCI-2016-001', 'Experienced criminal lawyer with 8 years of practice', 'Rajesh Kumar', 'rajesh@lawyer.com'),
(2, 3, 'Family Law', 'Mumbai', 5, 3000.00, 'BCI234567', 'BCI-2019-002', 'Specialist in family disputes and divorce cases', 'Priya Sharma', 'priya@lawyer.com'),
(3, 4, 'Corporate Law', 'Bangalore', 10, 8000.00, 'BCI345678', 'BCI-2014-003', 'Expert in corporate and commercial law matters', 'Amit Patel', 'amit@lawyer.com');

-- ============================================
-- 3. CASES TABLE
-- ============================================
INSERT INTO cases (id, client_id, case_type, description, status, created_at) VALUES
(1, 5, 'Family Dispute', 'Property division case involving inherited assets', 'PENDING', NOW()),
(2, 6, 'Criminal Defence', 'Traffic violation and legal representation needed', 'IN_PROGRESS', NOW()),
(3, 7, 'Corporate Conflict', 'Contract breach dispute with service provider', 'PENDING', NOW());

-- ============================================
-- 4. CONVERSATIONS TABLE
-- ============================================
INSERT INTO conversations (id, client_id, lawyer_id, status, created_at, client_name, lawyer_name) VALUES
(1, 5, 2, 'ACTIVE', NOW(), 'John Doe', 'Rajesh Kumar'),
(2, 6, 3, 'ACTIVE', NOW(), 'Alice Johnson', 'Amit Patel'),
(3, 7, 2, 'ACTIVE', NOW(), 'Bob Smith', 'Rajesh Kumar');

-- ============================================
-- 5. CHAT_MESSAGES TABLE
-- ============================================
INSERT INTO chat_messages (id, conversation_id, sender_id, text, created_at, sender_name) VALUES
(1, 1, 5, 'Hi Rajesh, I need help with a family property dispute', NOW(), 'John Doe'),
(2, 1, 2, 'Hello John, I can help with that. Can you tell me more details?', NOW(), 'Rajesh Kumar'),
(3, 1, 5, 'My father passed away and my siblings are claiming my share', NOW(), 'John Doe'),
(4, 1, 2, 'I understand. We should schedule a meeting to discuss this properly', NOW(), 'Rajesh Kumar'),

(5, 2, 6, 'Hi Amit, I got a traffic ticket and need legal help', NOW(), 'Alice Johnson'),
(6, 2, 3, 'Hi Alice, I can help you with this. When did you receive the ticket?', NOW(), 'Amit Patel'),
(7, 2, 6, 'Yesterday evening. I think the officer made a mistake', NOW(), 'Alice Johnson'),
(8, 2, 3, 'Let me review the ticket details and we can plan a defense strategy', NOW(), 'Amit Patel'),

(9, 3, 7, 'Hi Rajesh, I have a contract dispute issue', NOW(), 'Bob Smith'),
(10, 3, 2, 'Hello Bob, tell me about the contract problem', NOW(), 'Rajesh Kumar'),
(11, 3, 7, 'A service provider didnt deliver the project on time', NOW(), 'Bob Smith'),
(12, 3, 2, 'We can pursue a breach of contract claim. When did this happen?', NOW(), 'Rajesh Kumar');

-- ============================================
-- 6. CASE_HISTORY TABLE
-- ============================================
INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description) VALUES
(1, 1, 'Inheritance Dispute Resolution', '2022-05-15', 'WON', 'Successfully settled property division case among siblings'),
(2, 1, 'Divorce Settlement', '2021-08-20', 'SETTLED', 'Negotiated fair alimony and asset distribution agreement'),
(3, 2, 'Contract Breach Claim', '2023-02-10', 'WON', 'Won damages claim against vendor for non-performance'),
(4, 2, 'Business Partnership Dispute', '2022-11-05', 'SETTLED', 'Mediated agreement for business dissolution'),
(5, 3, 'Criminal Defence - Acquittal', '2021-09-30', 'WON', 'Successfully defended client in criminal case - case dismissed'),
(6, 3, 'Corporate Restructuring', '2023-01-20', 'COMPLETED', 'Managed legal aspects of company merger and acquisition');

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
SELECT 'Users:' as 'Table', COUNT(*) as 'Row Count' FROM users
UNION ALL
SELECT 'Lawyers:', COUNT(*) FROM lawyers
UNION ALL
SELECT 'Cases:', COUNT(*) FROM cases
UNION ALL
SELECT 'Conversations:', COUNT(*) FROM conversations
UNION ALL
SELECT 'Chat Messages:', COUNT(*) FROM chat_messages
UNION ALL
SELECT 'Case History:', COUNT(*) FROM case_history;

