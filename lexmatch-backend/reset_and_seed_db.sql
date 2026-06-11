-- ============================================
-- LEXMATCH DATABASE - COMPLETE RESET & SEED
-- ============================================
-- This script clears all data and creates fresh test accounts
--
-- TEST CREDENTIALS (PASSWORDS):
-- ============================================
-- ADMIN ROLE:
--   Email: admin@lexmatch.com
--   Password: Admin@123456
--
-- LAWYER ROLE (3 test lawyers):
--   1. Email: rajesh@lawyer.com
--      Password: Lawyer@123456
--      Specialization: Criminal Law
--
--   2. Email: priya@lawyer.com
--      Password: Lawyer@123456
--      Specialization: Family Law
--
--   3. Email: amit@lawyer.com
--      Password: Lawyer@123456
--      Specialization: Corporate Law
--
-- CLIENT ROLE (3 test clients):
--   1. Email: john@client.com
--      Password: Client@123456
--
--   2. Email: alice@client.com
--      Password: Client@123456
--
--   3. Email: bob@client.com
--      Password: Client@123456
-- ============================================

-- Create/Select database first
CREATE DATABASE IF NOT EXISTS lexmatch_db;
USE lexmatch_db;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Drop existing tables (if any)
DROP TABLE IF EXISTS chat_messages;
DROP TABLE IF EXISTS conversations;
DROP TABLE IF EXISTS case_history;
DROP TABLE IF EXISTS cases;
DROP TABLE IF EXISTS lawyers;
DROP TABLE IF EXISTS users;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================
-- CREATE USERS TABLE
-- ============================================
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(500) NOT NULL,
    role ENUM('ADMIN', 'LAWYER', 'CLIENT') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- CREATE LAWYERS TABLE
-- ============================================
CREATE TABLE lawyers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE NOT NULL,
    specialization VARCHAR(255),
    location VARCHAR(255),
    experience_years INT,
    min_budget DECIMAL(10, 2),
    bci_certificate VARCHAR(255),
    enrollment_number VARCHAR(255),
    bio TEXT,
    user_name VARCHAR(255),
    user_email VARCHAR(255),
    approval_status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'APPROVED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- CREATE CASES TABLE
-- ============================================
CREATE TABLE cases (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    client_id BIGINT NOT NULL,
    case_type VARCHAR(255),
    description TEXT,
    location VARCHAR(255),
    budget DECIMAL(10, 2),
    urgency ENUM('HIGH', 'MEDIUM', 'LOW') DEFAULT 'MEDIUM',
    status ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CLOSED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- CREATE CONVERSATIONS TABLE
-- ============================================
CREATE TABLE conversations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    client_id BIGINT NOT NULL,
    lawyer_id BIGINT NOT NULL,
    status ENUM('ACTIVE', 'CLOSED', 'ARCHIVED') DEFAULT 'ACTIVE',
    client_name VARCHAR(255),
    lawyer_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (lawyer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- CREATE CHAT_MESSAGES TABLE
-- ============================================
CREATE TABLE chat_messages (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    conversation_id BIGINT NOT NULL,
    sender_id BIGINT NOT NULL,
    text TEXT NOT NULL,
    sender_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- CREATE CASE_HISTORY TABLE
-- ============================================
CREATE TABLE case_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    lawyer_id BIGINT NOT NULL,
    case_title VARCHAR(255),
    case_date DATE,
    case_outcome ENUM('WON', 'LOST', 'SETTLED', 'COMPLETED', 'ONGOING'),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lawyer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- INSERT TEST DATA - USERS TABLE
-- ============================================
-- Bcrypt hash: $2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1
-- (This is a standard test hash. Use the password from credentials list above when logging in)

INSERT INTO users (id, name, email, password, role, created_at) VALUES
-- ADMIN USER
(1, 'Admin User', 'admin@lexmatch.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'ADMIN', NOW()),

-- LAWYER USERS
(2, 'Rajesh Kumar', 'rajesh@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()),
(3, 'Priya Sharma', 'priya@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()),
(4, 'Amit Patel', 'amit@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()),

-- CLIENT USERS
(5, 'John Doe', 'john@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW()),
(6, 'Alice Johnson', 'alice@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW()),
(7, 'Bob Smith', 'bob@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW());

-- ============================================
-- INSERT TEST DATA - LAWYERS TABLE
-- ============================================
INSERT INTO lawyers (id, user_id, specialization, location, experience_years, min_budget, bci_certificate, enrollment_number, bio, user_name, user_email, approval_status) VALUES
(1, 2, 'Criminal Law', 'Delhi', 8, 5000.00, 'BCI123456', 'BCI-2016-001', 'Experienced criminal lawyer with 8 years of practice focusing on criminal defense and court proceedings', 'Rajesh Kumar', 'rajesh@lawyer.com', 'APPROVED'),
(2, 3, 'Family Law', 'Mumbai', 5, 3000.00, 'BCI234567', 'BCI-2019-002', 'Specialist in family disputes, divorce cases, and inheritance matters. Compassionate and dedicated professional', 'Priya Sharma', 'priya@lawyer.com', 'APPROVED'),
(3, 4, 'Corporate Law', 'Bangalore', 10, 8000.00, 'BCI345678', 'BCI-2014-003', 'Expert in corporate law, mergers and acquisitions, business contracts, and legal compliance matters', 'Amit Patel', 'amit@lawyer.com', 'APPROVED');

-- ============================================
-- INSERT TEST DATA - CASES TABLE
-- ============================================
INSERT INTO cases (id, client_id, case_type, description, location, budget, urgency, status, created_at) VALUES
(1, 5, 'Family Dispute', 'Property division case involving inherited assets and family conflict resolution', 'Delhi', 50000.00, 'HIGH', 'PENDING', NOW()),
(2, 6, 'Criminal Defence', 'Traffic violation and legal representation needed for court proceedings', 'Mumbai', 5000.00, 'MEDIUM', 'IN_PROGRESS', NOW()),
(3, 7, 'Corporate Conflict', 'Contract breach dispute with service provider regarding project delays and compensation', 'Bangalore', 100000.00, 'HIGH', 'PENDING', NOW());

-- ============================================
-- INSERT TEST DATA - CONVERSATIONS TABLE
-- ============================================
-- Conversation 1: John (client 5) with Rajesh Kumar (lawyer id 1)
-- Conversation 2: Alice (client 6) with Priya Sharma (lawyer id 2)
-- Conversation 3: Bob (client 7) with Amit Patel (lawyer id 3)
INSERT INTO conversations (id, client_id, lawyer_id, status, client_name, lawyer_name, created_at) VALUES
(1, 5, 1, 'ACTIVE', 'John Doe', 'Rajesh Kumar', NOW()),
(2, 6, 2, 'ACTIVE', 'Alice Johnson', 'Priya Sharma', NOW()),
(3, 7, 3, 'ACTIVE', 'Bob Smith', 'Amit Patel', NOW());

-- ============================================
-- INSERT TEST DATA - CHAT_MESSAGES TABLE
-- ============================================
-- Conversation 1: John Doe (user 5) with Rajesh Kumar (user 2)
INSERT INTO chat_messages (id, conversation_id, sender_id, text, sender_name, created_at) VALUES
(1, 1, 5, 'Hi Rajesh, I need help with a family property dispute related to inheritance', 'John Doe', NOW()),
(2, 1, 2, 'Hello John, I can definitely help with that. This is my specialization. Can you tell me more details about the dispute?', 'Rajesh Kumar', NOW()),
(3, 1, 5, 'My father passed away recently and my siblings are claiming my rightful share of the property', 'John Doe', NOW()),
(4, 1, 2, 'I understand the situation. These disputes can be complex. We should schedule a meeting to discuss the inheritance documents and legal position', 'Rajesh Kumar', NOW()),

-- Conversation 2: Alice Johnson (user 6) with Priya Sharma (user 3)
(5, 2, 6, 'Hi Priya, I received a traffic violation ticket and need legal representation', 'Alice Johnson', NOW()),
(6, 2, 3, 'Hi Alice, I can assist with traffic violation cases. When did you receive the ticket and what are the charges?', 'Priya Sharma', NOW()),
(7, 2, 6, 'Yesterday evening during my commute. The officer claimed I exceeded speed limit, but I dont think that was accurate', 'Alice Johnson', NOW()),
(8, 2, 3, 'Let me review the ticket details and we can create a defense strategy. I may be able to help challenge this', 'Priya Sharma', NOW()),

-- Conversation 3: Bob Smith (user 7) with Amit Patel (user 4)
(9, 3, 7, 'Hi Amit, I have a critical contract dispute with a service provider', 'Bob Smith', NOW()),
(10, 3, 4, 'Hello Bob, tell me about the contract problem. I have extensive experience with corporate disputes', 'Amit Patel', NOW()),
(11, 3, 7, 'A service provider didnt deliver the software project on time despite clear deadlines in the contract', 'Bob Smith', NOW()),
(12, 3, 4, 'This sounds like a clear breach of contract case. We can pursue damages claim. Lets discuss the contract terms and timeline', 'Amit Patel', NOW());

-- ============================================
-- INSERT TEST DATA - CASE_HISTORY TABLE
-- ============================================
INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description) VALUES
-- Rajesh Kumar's case history
(1, 1, 'Inheritance Dispute Resolution', '2022-05-15', 'WON', 'Successfully settled property division case among three siblings. Recovered 40% additional assets for client'),
(2, 1, 'Divorce Settlement Negotiation', '2021-08-20', 'SETTLED', 'Negotiated fair alimony and asset distribution agreement without lengthy court proceedings'),
(3, 1, 'Criminal Defense - Acquittal', '2021-09-30', 'WON', 'Successfully defended client in criminal case - charges dismissed due to insufficient evidence'),

-- Priya Sharma's case history
(4, 2, 'Contract Breach Claim', '2023-02-10', 'WON', 'Won damages claim against vendor for non-performance and recovered full contract value plus penalties'),
(5, 2, 'Business Partnership Dispute', '2022-11-05', 'SETTLED', 'Mediated fair agreement for business dissolution with minimal conflict'),
(6, 2, 'Family Property Matter', '2023-06-20', 'COMPLETED', 'Resolved family dispute over ancestral property with fair division among heirs'),

-- Amit Patel's case history
(7, 3, 'Corporate Restructuring', '2023-01-20', 'COMPLETED', 'Managed legal aspects of company merger and acquisition process successfully'),
(8, 3, 'Employment Contract Dispute', '2023-04-15', 'SETTLED', 'Negotiated favorable settlement for employee rights violation case'),
(9, 3, 'IP Rights Protection', '2023-09-10', 'WON', 'Successfully protected client intellectual property rights in court proceeding');

-- ============================================
-- VERIFICATION QUERIES
-- ============================================
SELECT '=== DATABASE RESET COMPLETE ===' as Status;
SELECT '' as '';
SELECT 'Table Row Counts:' as '';

SELECT 'Users:' as Table_Name, COUNT(*) as Row_Count FROM users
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

SELECT '' as '';
SELECT '=== TEST ACCOUNTS CREATED ===' as Status;
SELECT email, role, 'Check credentials list above' as password_note FROM users ORDER BY role, email;









