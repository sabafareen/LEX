package com.lexmatch.controller;

import com.lexmatch.entity.Case;
import com.lexmatch.entity.User;
import com.lexmatch.entity.CaseHistory;
import com.lexmatch.service.CaseService;
import com.lexmatch.service.RecommendService;
import com.lexmatch.repository.CaseHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/cases")
@RequiredArgsConstructor
public class CaseController {

    private final CaseService caseService;
    private final CaseHistoryRepository caseHistoryRepository;
    private final RecommendService recommendService;

    @GetMapping("/my")
    public ResponseEntity<?> getMyCases(@AuthenticationPrincipal User user) {
        try {
            if (user.getRole() == User.Role.LAWYER) {
                return ResponseEntity.ok(caseService.getCasesByLawyer(user.getId()));
            } else {
                return ResponseEntity.ok(caseService.getCasesByClient(user.getId()));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<?> createCase(@AuthenticationPrincipal User user,
                                        @RequestBody Map<String, Object> body) {
        try {
            // Safe extraction — never call .toString() on a potentially null value
            String caseType    = getStr(body, "caseType",    "General");
            String description = getStr(body, "description", "");
            String location    = getStr(body, "location",    "");
            String urgency     = getStr(body, "urgency",     "MEDIUM");

            // Budget: accept missing, null, empty string, or a real number
            Double budget = null;
            Object rawBudget = body.get("budget");
            if (rawBudget != null) {
                String budgetStr = rawBudget.toString().trim();
                if (!budgetStr.isEmpty()) {
                    try {
                        budget = Double.parseDouble(budgetStr);
                    } catch (NumberFormatException ignored) {
                        // leave budget as null if not parseable
                    }
                }
            }

            // lawyerId is optional
            Long lawyerId = null;
            Object rawLawyer = body.get("lawyerId");
            if (rawLawyer != null) {
                String lawyerStr = rawLawyer.toString().trim();
                if (!lawyerStr.isEmpty() && !lawyerStr.equals("null")) {
                    try {
                        lawyerId = Long.parseLong(lawyerStr);
                    } catch (NumberFormatException ignored) {}
                }
            }

            Case newCase = caseService.createCase(
                    user.getId(), lawyerId, caseType, description, location, urgency, budget
            );
            return ResponseEntity.ok(caseService.toCaseDTO(newCase));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                          @RequestBody Map<String, String> body) {
        try {
            Case updated = caseService.updateStatus(id, body.get("status"));
            return ResponseEntity.ok(caseService.toCaseDTO(updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllCases() {
        return ResponseEntity.ok(caseService.getAllCasesDTO());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCaseById(@PathVariable Long id) {
        try {
            Case c = caseService.getCaseById(id);
            return ResponseEntity.ok(caseService.toCaseDTO(c));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}/recommendations")
    public ResponseEntity<?> getCaseRecommendations(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(recommendService.getRecommendationsForCase(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/history")
    public ResponseEntity<?> addCaseHistory(@RequestBody Map<String, Object> body) {
        try {
            Long lawyerId = Long.parseLong(body.get("lawyerId").toString());
            String caseType = body.get("caseType").toString();
            String outcome = body.get("outcome").toString();
            Integer year = Integer.parseInt(body.get("year").toString());
            String description = body.getOrDefault("description", "").toString();

            CaseHistory ch = new CaseHistory();
            ch.setLawyerId(lawyerId);
            ch.setCaseTitle(caseType);
            ch.setCaseOutcome(outcome);
            ch.setCaseDate(LocalDate.of(year, 1, 1));
            ch.setDescription(description);

            CaseHistory saved = caseHistoryRepository.save(ch);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // ── Helpers ────────────────────────────────────────────────────────────
    private String getStr(Map<String, Object> body, String key, String defaultVal) {
        Object val = body.get(key);
        if (val == null) return defaultVal;
        String s = val.toString().trim();
        return s.isEmpty() ? defaultVal : s;
    }
}