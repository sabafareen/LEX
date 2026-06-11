package com.lexmatch.controller;
import com.lexmatch.entity.User;
import com.lexmatch.service.AdminService;
import com.lexmatch.service.CaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final CaseService caseService;

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/accountability")
    public ResponseEntity<?> getAccountability() {
        return ResponseEntity.ok(adminService.getLawyerAccountability());
    }

    @GetMapping("/lawyers")
    public ResponseEntity<?> getLawyers(@RequestParam(required = false) Boolean pending) {
        if (Boolean.TRUE.equals(pending)) {
            return ResponseEntity.ok(adminService.getPendingLawyers());
        }
        return ResponseEntity.ok(adminService.getLawyerAccountability());
    }

    @PutMapping("/lawyers/{id}/approve")
    public ResponseEntity<?> approveLawyer(@PathVariable Long id,
                                           @AuthenticationPrincipal User admin) {
        try {
            return ResponseEntity.ok(adminService.approveLawyer(id, admin.getId()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/lawyers/{id}/suspend")
    public ResponseEntity<?> suspendLawyer(@PathVariable Long id,
                                           @AuthenticationPrincipal User admin) {
        try {
            return ResponseEntity.ok(adminService.suspendLawyer(id, admin.getId()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/lawyers/{id}/reactivate")
    public ResponseEntity<?> reactivateLawyer(@PathVariable Long id,
                                              @AuthenticationPrincipal User admin) {
        try {
            return ResponseEntity.ok(adminService.reactivateLawyer(id, admin.getId()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/clients")
    public ResponseEntity<?> getClients() {
        return ResponseEntity.ok(adminService.getAllClients());
    }

    @PutMapping("/clients/{id}/suspend")
    public ResponseEntity<?> suspendClient(@PathVariable Long id,
                                           @AuthenticationPrincipal User admin) {
        try {
            adminService.suspendClient(id, admin.getId());
            return ResponseEntity.ok(Map.of("message", "Client suspended"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/clients/{id}/reactivate")
    public ResponseEntity<?> reactivateClient(@PathVariable Long id,
                                              @AuthenticationPrincipal User admin) {
        try {
            adminService.reactivateClient(id, admin.getId());
            return ResponseEntity.ok(Map.of("message", "Client reactivated"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/cases")
    public ResponseEntity<?> getCases(@RequestParam(required = false) String status) {
        if (status != null) {
            return ResponseEntity.ok(adminService.getCasesByStatus(status).stream()
                    .map(caseService::toCaseDTO)
                    .collect(java.util.stream.Collectors.toList()));
        }
        return ResponseEntity.ok(caseService.getAllCasesDTO());
    }

    @GetMapping("/audit-logs")
    public ResponseEntity<?> getAuditLogs() {
        return ResponseEntity.ok(adminService.getAuditLogs());
    }
}