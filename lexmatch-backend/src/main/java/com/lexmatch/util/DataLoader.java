package com.lexmatch.util;

import com.lexmatch.entity.User;
import com.lexmatch.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Seed a local admin for development if not present
        String testEmail = "admin@lexmatch.local";
        if (!userRepository.existsByEmail(testEmail)) {
            User u = new User();
            u.setName("Local Admin");
            u.setEmail(testEmail);
            u.setPassword(passwordEncoder.encode("admin123")); // password: admin123
            u.setRole(User.Role.ADMIN);
            userRepository.save(u);
            System.out.println("Seeded admin user: " + testEmail + " / admin123");
        }

        // Ensure existing users with plain-text passwords are converted to BCrypt
        // WARNING: This assumes stored plain-text passwords are the actual cleartext the user expects.
        // For each user, if password doesn't look like a bcrypt hash, replace with bcrypt(password).
        for (User user : userRepository.findAll()) {
            String pw = user.getPassword();
            if (pw == null) continue;
            // Simple check for bcrypt hash prefixes
            if (!(pw.startsWith("$2a$") || pw.startsWith("$2b$") || pw.startsWith("$2y$"))) {
                // Treat as plain text and replace with bcrypt hash so login works with same password
                String raw = pw;
                String hashed = passwordEncoder.encode(raw);
                user.setPassword(hashed);
                userRepository.save(user);
                System.out.println("Hashed existing plain-text password for user: " + user.getEmail());
            }
        }
    }
}


