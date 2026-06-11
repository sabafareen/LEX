package com.lexmatch.controller;

import com.lexmatch.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class RootController {

    private final UserService userService;

    // Accept POST /login at root as well as /api/login — helps clients that hit backend root
    @PostMapping("/login")
    public ResponseEntity<?> loginRoot(@RequestBody Map<String, String> body) {
        try {
            Map<String, String> response = userService.loginUser(
                    body.get("email"), body.get("password")
            );
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
    }

    // Handle favicon requests to prevent 404/500 errors
    @GetMapping("/favicon.ico")
    public ResponseEntity<?> favicon() {
        return ResponseEntity.noContent().build();
    }
}

