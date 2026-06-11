package com.lexmatch.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class DataSeeder {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/lexmatch_db";
        String user = "root";
        String password = "root@39";
        
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection conn = DriverManager.getConnection(url, user, password);
            Statement stmt = conn.createStatement();
            
            // Disable foreign key checks
            stmt.execute("SET FOREIGN_KEY_CHECKS = 0");
            
            // ============================================
            // 1. INSERT USERS
            // ============================================
            stmt.execute("INSERT INTO users (id, name, email, password, role, created_at) VALUES " +
                "(1, 'Admin User', 'admin@lexmatch.local', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'ADMIN', NOW()), " +
                "(2, 'Rajesh Kumar', 'rajesh@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()), " +
                "(3, 'Priya Sharma', 'priya@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()), " +
                "(4, 'Amit Patel', 'amit@lawyer.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'LAWYER', NOW()), " +
                "(5, 'John Doe', 'john@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW()), " +
                "(6, 'Alice Johnson', 'alice@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW()), " +
                "(7, 'Bob Smith', 'bob@client.com', '$2a$10$7lF8s0Y8L5QqZfApFgzIkOB7C9B8KqN5Q2R3S4T5U6V7W8X9Y0Z1', 'CLIENT', NOW())");
            
            System.out.println("✓ Users inserted (7 rows)");
            
            // ============================================
            // 2. INSERT LAWYERS
            // ============================================
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, location, experience_years, min_budget, bci_certificate, enrollment_number, bio, user_name, user_email) VALUES " +
                "(1, 2, 'Criminal Law', 'Delhi', 8, 5000.00, 'BCI123456', 'BCI-2016-001', 'Experienced criminal lawyer with 8 years of practice', 'Rajesh Kumar', 'rajesh@lawyer.com'), " +
                "(2, 3, 'Family Law', 'Mumbai', 5, 3000.00, 'BCI234567', 'BCI-2019-002', 'Specialist in family disputes and divorce cases', 'Priya Sharma', 'priya@lawyer.com'), " +
                "(3, 4, 'Corporate Law', 'Bangalore', 10, 8000.00, 'BCI345678', 'BCI-2014-003', 'Expert in corporate and commercial law matters', 'Amit Patel', 'amit@lawyer.com')");
            
            System.out.println("✓ Lawyers inserted (3 rows)");
            
            // ============================================
            // 3. INSERT CASES
            // ============================================
            stmt.execute("INSERT INTO cases (id, client_id, case_type, description, location, budget, status, urgency, created_at) VALUES " +
                "(1, 5, 'Family Dispute', 'Property division case involving inherited assets', 'Delhi', 50000.00, 'SUBMITTED', 'HIGH', NOW()), " +
                "(2, 6, 'Criminal Defence', 'Traffic violation and legal representation needed', 'Mumbai', 25000.00, 'MATCHED', 'HIGH', NOW()), " +
                "(3, 7, 'Corporate Conflict', 'Contract breach dispute with service provider', 'Bangalore', 75000.00, 'SUBMITTED', 'MEDIUM', NOW())");
            
            System.out.println("✓ Cases inserted (3 rows)");
            
            // ============================================
            // 4. INSERT CONVERSATIONS
            // ============================================
            stmt.execute("INSERT INTO conversations (id, client_id, lawyer_id, status, created_at, client_name, lawyer_name) VALUES " +
                "(1, 5, 2, 'ACTIVE', NOW(), 'John Doe', 'Rajesh Kumar'), " +
                "(2, 6, 3, 'ACTIVE', NOW(), 'Alice Johnson', 'Amit Patel'), " +
                "(3, 7, 2, 'ACTIVE', NOW(), 'Bob Smith', 'Rajesh Kumar')");
            
            System.out.println("✓ Conversations inserted (3 rows)");
            
            // ============================================
            // 5. INSERT CHAT MESSAGES
            // ============================================
            stmt.execute("INSERT INTO chat_messages (id, conversation_id, sender_id, text, sent_at, sender_name) VALUES " +
                "(1, 1, 5, 'Hi Rajesh, I need help with a family property dispute', NOW(), 'John Doe'), " +
                "(2, 1, 2, 'Hello John, I can help with that. Can you tell me more details?', NOW(), 'Rajesh Kumar'), " +
                "(3, 1, 5, 'My father passed away and my siblings are claiming my share', NOW(), 'John Doe'), " +
                "(4, 1, 2, 'I understand. We should schedule a meeting to discuss this properly', NOW(), 'Rajesh Kumar'), " +
                "(5, 2, 6, 'Hi Amit, I got a traffic ticket and need legal help', NOW(), 'Alice Johnson'), " +
                "(6, 2, 3, 'Hi Alice, I can help you with this. When did you receive the ticket?', NOW(), 'Amit Patel'), " +
                "(7, 2, 6, 'Yesterday evening. I think the officer made a mistake', NOW(), 'Alice Johnson'), " +
                "(8, 2, 3, 'Let me review the ticket details and we can plan a defense strategy', NOW(), 'Amit Patel'), " +
                "(9, 3, 7, 'Hi Rajesh, I have a contract dispute issue', NOW(), 'Bob Smith'), " +
                "(10, 3, 2, 'Hello Bob, tell me about the contract problem', NOW(), 'Rajesh Kumar'), " +
                "(11, 3, 7, 'A service provider didnt deliver the project on time', NOW(), 'Bob Smith'), " +
                "(12, 3, 2, 'We can pursue a breach of contract claim. When did this happen?', NOW(), 'Rajesh Kumar')");
            
            System.out.println("✓ Chat messages inserted (12 rows)");
            
            // ============================================
            // 6. INSERT CASE HISTORY
            // ============================================
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_type, description, outcome, year) VALUES " +
                "(1, 1, 'Inheritance Dispute Resolution', 'Successfully settled property division case among siblings', 'WON', 2022), " +
                "(2, 1, 'Divorce Settlement', 'Negotiated fair alimony and asset distribution agreement', 'SETTLED', 2021), " +
                "(3, 2, 'Contract Breach Claim', 'Won damages claim against vendor for non-performance', 'WON', 2023), " +
                "(4, 2, 'Business Partnership Dispute', 'Mediated agreement for business dissolution', 'SETTLED', 2022), " +
                "(5, 3, 'Criminal Defence - Acquittal', 'Successfully defended client in criminal case - case dismissed', 'WON', 2021), " +
                "(6, 3, 'Corporate Restructuring', 'Managed legal aspects of company merger and acquisition', 'WON', 2023)");
            
            System.out.println("✓ Case history inserted (6 rows)");
            
            // Re-enable foreign key checks
            stmt.execute("SET FOREIGN_KEY_CHECKS = 1");
            
            System.out.println("\n✅ All sample data seeded successfully!");
            System.out.println("\n📊 Total rows inserted:");
            System.out.println("   - Users: 7");
            System.out.println("   - Lawyers: 3");
            System.out.println("   - Cases: 3");
            System.out.println("   - Conversations: 3");
            System.out.println("   - Chat Messages: 12");
            System.out.println("   - Case History: 6");
            
            stmt.close();
            conn.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}




