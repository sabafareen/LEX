package com.lexmatch.service;

import com.lexmatch.entity.User;
import com.lexmatch.repository.UserRepository;
import com.lexmatch.repository.LawyerRepository;
import com.lexmatch.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);

    private final UserRepository userRepository;
    private final LawyerRepository lawyerRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    // Register new user
    public User registerUser(String name, String email,
                             String password, User.Role role) {
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already registered");
        }
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(role);
        return userRepository.save(user);
    }

    // Login — returns JWT + role + lawyer ID if applicable
    public Map<String, String> loginUser(String email, String password) {
        log.debug("Attempting login for email: {}", email);

        // findByEmail with case-insensitive match
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // JwtUtil.generateToken requires (Long userId, String email, String role)
        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole().name());

        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", user.getRole().name());
        response.put("name", user.getName());
        response.put("id", user.getId().toString());

        // If user is a lawyer, also include their lawyer ID
        if (user.getRole() == User.Role.LAWYER) {
            lawyerRepository.findByUserId(user.getId())
                    .ifPresent(lawyer -> response.put("lawyerId", lawyer.getId().toString()));
        }

        return response;
    }
}