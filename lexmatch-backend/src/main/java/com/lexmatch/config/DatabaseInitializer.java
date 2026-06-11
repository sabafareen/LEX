package com.lexmatch.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.Statement;

@Component
@RequiredArgsConstructor
@Slf4j
public class DatabaseInitializer implements CommandLineRunner {

    private final DataSource dataSource;

    @Override
    public void run(String... args) throws Exception {
        log.info("Checking database initialization status...");

        try (Connection conn = dataSource.getConnection();
             Statement stmt = conn.createStatement()) {

            // Force database reset on startup to load the realistic admin dashboard data
            log.info("Forcing database reset and seeding with realistic test data...");

            // Clear existing data (order matters due to foreign keys)
            stmt.execute("SET FOREIGN_KEY_CHECKS = 0");
            stmt.execute("TRUNCATE TABLE chat_messages");
            stmt.execute("TRUNCATE TABLE conversations");
            stmt.execute("TRUNCATE TABLE case_history");
            stmt.execute("TRUNCATE TABLE cases");
            stmt.execute("TRUNCATE TABLE lawyers");
            stmt.execute("TRUNCATE TABLE audit_logs");
            stmt.execute("TRUNCATE TABLE users");
            stmt.execute("SET FOREIGN_KEY_CHECKS = 1");

            // Reset auto-increment counters
            stmt.execute("ALTER TABLE users AUTO_INCREMENT = 1");
            stmt.execute("ALTER TABLE lawyers AUTO_INCREMENT = 1");
            stmt.execute("ALTER TABLE cases AUTO_INCREMENT = 1");
            stmt.execute("ALTER TABLE case_history AUTO_INCREMENT = 1");
            stmt.execute("ALTER TABLE conversations AUTO_INCREMENT = 1");
            stmt.execute("ALTER TABLE chat_messages AUTO_INCREMENT = 1");
            stmt.execute("ALTER TABLE audit_logs AUTO_INCREMENT = 1");

            log.info("Existing data cleared. Inserting test data...");

            String plainPassword = "password";
            String adminPassword = "admin123";

            // Insert users with realistic registration dates (DATE_SUB(NOW(), ...))
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(1, 'Admin User', 'admin@lexmatch.com', '" + adminPassword + "', 'ADMIN', 0, DATE_SUB(NOW(), INTERVAL 30 DAY), DATE_SUB(NOW(), INTERVAL 30 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(2, 'Rajesh Kumar', 'rajesh@lawyer.com', '" + plainPassword + "', 'LAWYER', 0, DATE_SUB(NOW(), INTERVAL 28 DAY), DATE_SUB(NOW(), INTERVAL 28 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(3, 'Priya Sharma', 'priya@lawyer.com', '" + plainPassword + "', 'LAWYER', 0, DATE_SUB(NOW(), INTERVAL 25 DAY), DATE_SUB(NOW(), INTERVAL 25 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(4, 'Amit Patel', 'amit@lawyer.com', '" + plainPassword + "', 'LAWYER', 0, DATE_SUB(NOW(), INTERVAL 22 DAY), DATE_SUB(NOW(), INTERVAL 22 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(5, 'Suresh Iyer', 'suresh@client.com', '" + plainPassword + "', 'CLIENT', 0, DATE_SUB(NOW(), INTERVAL 20 DAY), DATE_SUB(NOW(), INTERVAL 20 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(6, 'Deepika Padukone', 'deepika@client.com', '" + plainPassword + "', 'CLIENT', 0, DATE_SUB(NOW(), INTERVAL 18 DAY), DATE_SUB(NOW(), INTERVAL 18 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(7, 'Vikram Malhotra', 'vikram@client.com', '" + plainPassword + "', 'CLIENT', 0, DATE_SUB(NOW(), INTERVAL 15 DAY), DATE_SUB(NOW(), INTERVAL 15 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(8, 'Anjali Mehta', 'anjali@client.com', '" + plainPassword + "', 'CLIENT', 0, DATE_SUB(NOW(), INTERVAL 12 DAY), DATE_SUB(NOW(), INTERVAL 12 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(9, 'Rohan Das', 'rohan@client.com', '" + plainPassword + "', 'CLIENT', 0, DATE_SUB(NOW(), INTERVAL 10 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(10, 'Harish Verma', 'harish@lawyer.com', '" + plainPassword + "', 'LAWYER', 1, DATE_SUB(NOW(), INTERVAL 8 DAY), DATE_SUB(NOW(), INTERVAL 8 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(11, 'Sunita Rao', 'sunita@lawyer.com', '" + plainPassword + "', 'LAWYER', 0, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(12, 'Sanjay Gupta', 'sanjay@lawyer.com', '" + plainPassword + "', 'LAWYER', 0, DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY))");
            stmt.execute("INSERT INTO users (id, name, email, password, role, is_suspended, created_at, updated_at) VALUES " +
                    "(13, 'Meera Nair', 'meera@lawyer.com', '" + plainPassword + "', 'LAWYER', 0, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY))");

            log.info("Users inserted. Inserting lawyers...");

            // Insert lawyers — 7 lawyers total: 4 approved/active, 2 pending, 1 suspended
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(1, 2, 'Criminal Law', 8, 5000.00, 'Experienced criminal lawyer with 8 years of practice', 4.5, 1, 0, 'Delhi', 5000.00, 'BCI123456', 'BCI-2018-001')");
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(2, 3, 'Family Law', 5, 3000.00, 'Specialist in family disputes and divorce case mediation', 4.3, 1, 0, 'Mumbai', 3000.00, 'BCI234567', 'BCI-2021-002')");
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(3, 4, 'Corporate Law', 10, 8000.00, 'Expert in corporate law, mergers, and contract disputes', 4.7, 1, 0, 'Bangalore', 8000.00, 'BCI345678', 'BCI-2016-003')");
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(4, 10, 'Tax Law', 12, 6000.00, 'Tax consultant and litigation expert with over a decade of experience', 4.1, 1, 1, 'Chennai', 6000.00, 'BCI456789', 'BCI-2014-004')");
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(5, 11, 'Labor Law', 4, 2500.00, 'Dedicated to employee rights and workplace dispute resolution', 0.0, 0, 0, 'Hyderabad', 2500.00, 'BCI567890', 'BCI-2022-005')");
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(6, 12, 'Property Law', 6, 4000.00, 'Specialized in real estate acquisitions, disputes, and title verification', 0.0, 0, 0, 'Delhi', 4000.00, 'BCI678901', 'BCI-2020-006')");
            stmt.execute("INSERT INTO lawyers (id, user_id, specialization, experience_years, hourly_rate, bio, rating, is_approved, is_suspended, location, min_budget, bci_certificate, enrollment_number) VALUES " +
                    "(7, 13, 'Civil Law', 9, 5500.00, 'Handling broad civil litigation, contract claims, and property disputes', 4.6, 1, 0, 'Cochin', 5500.00, 'BCI789012', 'BCI-2017-007')");

            log.info("Lawyers inserted. Inserting lawyer case histories...");
            // Insert case history records
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description, created_at) VALUES " +
                    "(1, 1, 'Criminal Law', '2023-01-01', 'WON', 'Successfully defended client in high-profile embezzlement case.', DATE_SUB(NOW(), INTERVAL 25 DAY))");
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description, created_at) VALUES " +
                    "(2, 1, 'Criminal Law', '2022-06-01', 'LOST', 'Traffic violation contest rejected.', DATE_SUB(NOW(), INTERVAL 26 DAY))");
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description, created_at) VALUES " +
                    "(3, 2, 'Family Law', '2024-03-01', 'WON', 'Mediated complex child custody dispute amicably.', DATE_SUB(NOW(), INTERVAL 20 DAY))");
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description, created_at) VALUES " +
                    "(4, 3, 'Corporate Law', '2023-08-01', 'WON', 'Successfully resolved trademark infringement lawsuit.', DATE_SUB(NOW(), INTERVAL 18 DAY))");
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description, created_at) VALUES " +
                    "(5, 3, 'Corporate Law', '2024-05-01', 'WON', 'Facilitated a 50M INR startup acquisition deal.', DATE_SUB(NOW(), INTERVAL 10 DAY))");
            stmt.execute("INSERT INTO case_history (id, lawyer_id, case_title, case_date, case_outcome, description, created_at) VALUES " +
                    "(6, 7, 'Civil Law', '2023-11-01', 'WON', 'Won dispute for land ownership recovery.', DATE_SUB(NOW(), INTERVAL 1 DAY))");
 
            log.info("Lawyer histories inserted. Inserting cases...");
 
            // Insert cases - various statuses: SUCCESS, FAILED, CLOSED, OPEN, IN_PROGRESS
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(1, 5, 1, 'Criminal Law', 'Theft Defence', 'Accused of shoplifting, need strong legal representation.', 'Delhi', 15000.00, 'HIGH', 'SUCCESS', DATE_SUB(NOW(), INTERVAL 19 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(2, 6, 2, 'Family Law', 'Divorce Mediation', 'Mutual consent divorce and custody settlement agreement.', 'Mumbai', 35000.00, 'MEDIUM', 'FAILED', DATE_SUB(NOW(), INTERVAL 17 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(3, 7, 3, 'Corporate Law', 'Contract Breach', 'Supplier failed to deliver raw materials on schedule causing business loss.', 'Bangalore', 120000.00, 'HIGH', 'CLOSED', DATE_SUB(NOW(), INTERVAL 14 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(4, 8, 7, 'Civil Law', 'Landlord Tenant Dispute', 'Unresolved security deposit refund dispute after vacating commercial premises.', 'Cochin', 8000.00, 'LOW', 'IN_PROGRESS', DATE_SUB(NOW(), INTERVAL 11 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(5, 9, NULL, 'Tax Law', 'Tax Audit Assistance', 'Received notice from Income Tax department for audit of FY 2024-25.', 'Chennai', 25000.00, 'MEDIUM', 'OPEN', DATE_SUB(NOW(), INTERVAL 9 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(6, 5, NULL, 'Family Law', 'Property Will Dispute', 'Challenging a disputed ancestral property will in the family court.', 'Delhi', 60000.00, 'LOW', 'OPEN', DATE_SUB(NOW(), INTERVAL 8 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(7, 6, 3, 'Corporate Law', 'Startup Incorporation', 'Need help drafting shareholder agreements and filing company registration papers.', 'Bangalore', 40000.00, 'MEDIUM', 'SUCCESS', DATE_SUB(NOW(), INTERVAL 7 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(8, 7, 1, 'Criminal Law', 'Assault Charges', 'Defending client in an alleged neighborhood dispute brawl case.', 'Delhi', 20000.00, 'HIGH', 'FAILED', DATE_SUB(NOW(), INTERVAL 6 DAY))");
            stmt.execute("INSERT INTO cases (id, client_id, lawyer_id, case_type, title, description, location, budget, urgency, status, created_at) VALUES " +
                    "(9, 8, 2, 'Family Law', 'Child Custody Hearing', 'Filing for custody extension and visiting rights amendments.', 'Mumbai', 15000.00, 'HIGH', 'CLOSED', DATE_SUB(NOW(), INTERVAL 5 DAY))");
 
            log.info("Cases inserted. Inserting conversations...");
 
            // Insert conversations
            stmt.execute("INSERT INTO conversations (id, client_id, lawyer_id, client_name, lawyer_name, case_title, status, created_at, updated_at) VALUES " +
                    "(1, 5, 2, 'Suresh Iyer', 'Rajesh Kumar', 'Theft Defence', 'ACTIVE', DATE_SUB(NOW(), INTERVAL 19 DAY), DATE_SUB(NOW(), INTERVAL 19 DAY))");
            stmt.execute("INSERT INTO conversations (id, client_id, lawyer_id, client_name, lawyer_name, case_title, status, created_at, updated_at) VALUES " +
                    "(2, 6, 3, 'Deepika Padukone', 'Priya Sharma', 'Divorce Mediation', 'ACTIVE', DATE_SUB(NOW(), INTERVAL 17 DAY), DATE_SUB(NOW(), INTERVAL 17 DAY))");
            stmt.execute("INSERT INTO conversations (id, client_id, lawyer_id, client_name, lawyer_name, case_title, status, created_at, updated_at) VALUES " +
                    "(3, 7, 4, 'Vikram Malhotra', 'Amit Patel', 'Contract Breach', 'ACTIVE', DATE_SUB(NOW(), INTERVAL 14 DAY), DATE_SUB(NOW(), INTERVAL 14 DAY))");
            stmt.execute("INSERT INTO conversations (id, client_id, lawyer_id, client_name, lawyer_name, case_title, status, created_at, updated_at) VALUES " +
                    "(4, 8, 13, 'Anjali Mehta', 'Meera Nair', 'Landlord Tenant Dispute', 'ACTIVE', DATE_SUB(NOW(), INTERVAL 11 DAY), DATE_SUB(NOW(), INTERVAL 11 DAY))");
 
            log.info("Conversations inserted. Inserting audit logs...");

            // Insert realistic audit logs
            stmt.execute("INSERT INTO audit_logs (id, admin_id, action, target_type, target_id, notes, created_at) VALUES " +
                    "(1, 1, 'APPROVE_LAWYER', 'LAWYER', 1, 'Approved lawyer: Rajesh Kumar - BCI registration BCI-2018-001 verified.', DATE_SUB(NOW(), INTERVAL 27 DAY))");
            stmt.execute("INSERT INTO audit_logs (id, admin_id, action, target_type, target_id, notes, created_at) VALUES " +
                    "(2, 1, 'APPROVE_LAWYER', 'LAWYER', 2, 'Approved lawyer: Priya Sharma - BCI registration BCI-2021-002 verified.', DATE_SUB(NOW(), INTERVAL 24 DAY))");
            stmt.execute("INSERT INTO audit_logs (id, admin_id, action, target_type, target_id, notes, created_at) VALUES " +
                    "(3, 1, 'APPROVE_LAWYER', 'LAWYER', 3, 'Approved lawyer: Amit Patel - BCI registration BCI-2016-003 verified.', DATE_SUB(NOW(), INTERVAL 21 DAY))");
            stmt.execute("INSERT INTO audit_logs (id, admin_id, action, target_type, target_id, notes, created_at) VALUES " +
                    "(4, 1, 'SUSPEND_LAWYER', 'LAWYER', 4, 'Suspended lawyer: Harish Verma due to multiple unresolved client complaints.', DATE_SUB(NOW(), INTERVAL 7 DAY))");
            stmt.execute("INSERT INTO audit_logs (id, admin_id, action, target_type, target_id, notes, created_at) VALUES " +
                    "(5, 1, 'APPROVE_LAWYER', 'LAWYER', 7, 'Approved lawyer: Meera Nair - BCI registration BCI-2017-007 verified.', DATE_SUB(NOW(), INTERVAL 1 DAY))");

            log.info("Database initialization complete! All test data loaded successfully.");

        } catch (Exception e) {
            log.error("Error initializing database", e);
        }
    }
}