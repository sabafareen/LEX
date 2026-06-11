package com.lexmatch.service;

import com.lexmatch.dto.AuthResponse;
import com.lexmatch.dto.LoginRequest;
import com.lexmatch.dto.RegisterRequest;
import com.lexmatch.entity.Lawyer;
import com.lexmatch.entity.User;
import com.lexmatch.repository.LawyerRepository;
import com.lexmatch.repository.UserRepository;
import com.lexmatch.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final LawyerRepository lawyerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Transactional
    public AuthResponse registerClient(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(User.Role.CLIENT)
                .isSuspended(false)
                .build();
        user = userRepository.save(user);
        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return AuthResponse.builder()
                .token(token).userId(user.getId()).name(user.getName())
                .email(user.getEmail()).role(user.getRole().name()).isApproved(true)
                .build();
    }

    @Transactional
    public AuthResponse registerLawyer(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(User.Role.LAWYER)
                .isSuspended(false)
                .build();
        user = userRepository.save(user);
        Lawyer lawyer = Lawyer.builder()
                .user(user)
                .specialization(request.getSpecialization())
                .experienceYears(request.getExperienceYears())
                .hourlyRate(request.getHourlyRate())
                .bio(request.getBio())
                .rating(0.0)
                .isApproved(false)
                .isSuspended(false)
                .build();
        lawyerRepository.save(lawyer);
        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return AuthResponse.builder()
                .token(token).userId(user.getId()).name(user.getName())
                .email(user.getEmail()).role(user.getRole().name()).isApproved(false)
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }
        if (Boolean.TRUE.equals(user.getIsSuspended())) {
            throw new RuntimeException("Account suspended. Contact admin.");
        }
        Boolean isApproved = true;
        if (user.getRole() == User.Role.LAWYER) {
            Lawyer lawyer = lawyerRepository.findByUserId(user.getId()).orElse(null);
            isApproved = lawyer != null && Boolean.TRUE.equals(lawyer.getIsApproved());
        }
        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return AuthResponse.builder()
                .token(token).userId(user.getId()).name(user.getName())
                .email(user.getEmail()).role(user.getRole().name()).isApproved(isApproved)
                .build();
    }
}