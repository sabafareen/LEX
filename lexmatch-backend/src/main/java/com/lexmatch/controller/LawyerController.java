package com.lexmatch.controller;

import com.lexmatch.service.LawyerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import com.lexmatch.entity.User;
import java.util.Map;

@RestController
@RequestMapping("/api/lawyers")
@RequiredArgsConstructor
public class LawyerController {

    private final LawyerService lawyerService;

    // GET /api/lawyers — public, returns all approved lawyers
    @GetMapping
    public ResponseEntity<?> getAllLawyers() {
        return ResponseEntity.ok(lawyerService.getApprovedLawyers());
    }

    // GET /api/lawyers/{id} — by lawyer entity id
    @GetMapping("/{id}")
    public ResponseEntity<?> getLawyerById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(lawyerService.getLawyerById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // GET /api/lawyers/user/{userId}/status — by user id (used by LawyerProfile + LawyerDashboard)
    @GetMapping("/user/{userId}/status")
    public ResponseEntity<?> getLawyerStatus(@PathVariable Long userId) {
        try {
            return ResponseEntity.ok(lawyerService.getLawyerByUserId(userId));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // GET /api/lawyers/me — uses JWT principal, no userId needed
    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(@AuthenticationPrincipal User user) {
        try {
            return ResponseEntity.ok(lawyerService.getLawyerByUserId(user.getId()));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // PUT /api/lawyers/{id} — update profile fields
    @PutMapping("/{id}")
    public ResponseEntity<?> updateLawyer(@PathVariable Long id,
                                          @RequestBody Map<String, Object> body) {
        try {
            return ResponseEntity.ok(lawyerService.updateLawyer(id, body));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}