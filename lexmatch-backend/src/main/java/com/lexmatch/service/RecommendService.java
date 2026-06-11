package com.lexmatch.service;

import com.lexmatch.dto.LawyerDTO;
import com.lexmatch.entity.Case;
import com.lexmatch.entity.Lawyer;
import com.lexmatch.repository.CaseRepository;
import com.lexmatch.repository.LawyerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendService {

    private final LawyerRepository lawyerRepository;
    private final LawyerService lawyerService;
    private final CaseRepository caseRepository;

    public List<LawyerDTO> getRecommendedLawyers(String specialization) {
        List<Lawyer> lawyers = lawyerRepository.findByIsApprovedTrueAndIsSuspendedFalse();
        if (specialization != null && !specialization.isBlank()) {
            lawyers = lawyers.stream()
                    .filter(l -> l.getSpecialization() != null &&
                            l.getSpecialization().equalsIgnoreCase(specialization))
                    .collect(Collectors.toList());
        }
        return lawyers.stream().map(lawyerService::toDTO).collect(Collectors.toList());
    }

    public List<Map<String, Object>> getRecommendationsForCase(Long caseId) {
        Case c = caseRepository.findById(caseId)
                .orElseThrow(() -> new RuntimeException("Case not found"));

        List<Lawyer> lawyers = lawyerRepository.findByIsApprovedTrueAndIsSuspendedFalse();

        return lawyers.stream()
                .map(lawyer -> {
                    int score = calculateMatchScore(c, lawyer);
                    Map<String, Object> rec = new HashMap<>();
                    rec.put("lawyer", lawyerService.toDTO(lawyer));
                    rec.put("score", score);
                    return rec;
                })
                .sorted((a, b) -> Integer.compare((int) b.get("score"), (int) a.get("score")))
                .collect(Collectors.toList());
    }

    private int calculateMatchScore(Case c, Lawyer lawyer) {
        int score = 0;

        // 1. Specialization Match (40%)
        String caseType = c.getCaseType();
        String lawyerSpec = lawyer.getSpecialization();
        if (caseType != null && lawyerSpec != null && !caseType.isBlank() && !lawyerSpec.isBlank()) {
            if (caseType.trim().equalsIgnoreCase(lawyerSpec.trim())) {
                score += 40;
            } else {
                String ct = caseType.trim().toLowerCase();
                String ls = lawyerSpec.trim().toLowerCase();
                if (ct.contains(ls) || ls.contains(ct)) {
                    score += 20;
                }
            }
        } else {
            score += 10;
        }

        // 2. Location Match (20%)
        String caseLoc = c.getLocation();
        String lawyerLoc = lawyer.getLocation();
        if (caseLoc != null && lawyerLoc != null && !caseLoc.isBlank() && !lawyerLoc.isBlank()) {
            if (caseLoc.trim().equalsIgnoreCase(lawyerLoc.trim())) {
                score += 20;
            } else {
                String cl = caseLoc.trim().toLowerCase();
                String ll = lawyerLoc.trim().toLowerCase();
                if (cl.contains(ll) || ll.contains(cl)) {
                    score += 10;
                }
            }
        } else {
            score += 10;
        }

        // 3. Budget Match (20%)
        Double caseBudget = c.getBudget();
        Double lawyerRate = lawyer.getMinBudget();
        if (lawyerRate == null) {
            lawyerRate = lawyer.getHourlyRate();
        }
        if (caseBudget != null && caseBudget > 0) {
            if (lawyerRate != null && lawyerRate > 0) {
                if (lawyerRate <= caseBudget) {
                    score += 20;
                } else if (lawyerRate <= caseBudget * 1.25) {
                    score += 10;
                } else {
                    score += 5;
                }
            } else {
                score += 15;
            }
        } else {
            score += 20;
        }

        // 4. Experience & Rating (20%)
        Integer exp = lawyer.getExperienceYears();
        if (exp != null) {
            if (exp >= 10) score += 10;
            else if (exp >= 5) score += 8;
            else if (exp >= 3) score += 6;
            else score += 4;
        } else {
            score += 5;
        }

        Double rating = lawyer.getRating();
        if (rating != null) {
            if (rating >= 4.5) score += 10;
            else if (rating >= 4.0) score += 8;
            else if (rating >= 3.0) score += 6;
            else score += 4;
        } else {
            score += 5;
        }

        return Math.min(Math.max(score, 0), 100);
    }
}