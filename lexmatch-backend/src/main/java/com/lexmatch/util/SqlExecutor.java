package com.lexmatch.util;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class SqlExecutor {
    public static void main(String[] args) throws Exception {
        // Read SQL file
        String sqlContent = new String(
            Files.readAllBytes(Paths.get("reset_and_seed_db.sql")),
            StandardCharsets.UTF_8
        );

        // MySQL connection
        String url = "jdbc:mysql://localhost:3306/lexmatch_db?allowMultiQueries=true";
        String user = "root";
        String password = "root@39";

        try (Connection conn = DriverManager.getConnection(url, user, password);
             Statement stmt = conn.createStatement()) {
            
            // Split by semicolons and execute                        
            String[] statements = sqlContent.split(";");
            int count = 0;
            for (String sql : statements) {
                String trimmed = sql.trim();
                if (!trimmed.isEmpty() && !trimmed.startsWith("--")) {
                    try {
                        stmt.execute(trimmed);
                        count++;
                    } catch (Exception e) {
                        System.out.println("Warning on statement: " + e.getMessage());
                    }
                }
            }
            System.out.println("SUCCESS: Database reset complete! " + count + " statements executed.");
        } catch (Exception e) {
            System.err.println("ERROR: " + e.getMessage());
            e.printStackTrace();
        }
    }
}

