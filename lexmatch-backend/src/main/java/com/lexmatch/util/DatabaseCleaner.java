package com.lexmatch.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class DatabaseCleaner {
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
            
            // Delete all data
            stmt.execute("DELETE FROM chat_messages");
            stmt.execute("DELETE FROM conversations");
            stmt.execute("DELETE FROM case_history");
            stmt.execute("DELETE FROM cases");
            stmt.execute("DELETE FROM lawyers");
            stmt.execute("DELETE FROM users");
            
            // Re-enable foreign key checks
            stmt.execute("SET FOREIGN_KEY_CHECKS = 1");
            
            System.out.println("✓ All data cleared from database successfully!");
            System.out.println("✓ Tables structure preserved");
            
            stmt.close();
            conn.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}

