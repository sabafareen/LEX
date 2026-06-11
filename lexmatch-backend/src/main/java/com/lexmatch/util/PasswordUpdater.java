package com.lexmatch.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordUpdater {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/lexmatch_db";
        String user = "root";
        String password = "root@39";
        String newPlain = "password123";
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection conn = DriverManager.getConnection(url, user, password);

            BCryptPasswordEncoder enc = new BCryptPasswordEncoder();
            String hashed = enc.encode(newPlain);

            PreparedStatement ps = conn.prepareStatement("UPDATE users SET password = ?");
            ps.setString(1, hashed);
            int updated = ps.executeUpdate();
            System.out.println("Updated password for " + updated + " users. New bcrypt: " + hashed);
            ps.close();
            conn.close();
        } catch (Exception e) {
            e.printStackTrace();
            System.exit(1);
        }
    }
}

