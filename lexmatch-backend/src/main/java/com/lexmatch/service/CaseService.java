package com.lexmatch.service;

import com.lexmatch.entity.Case;
import com.lexmatch.entity.User;
import com.lexmatch.repository.CaseRepository;
import com.lexmatch.repository.UserRepository;
import com.lexmatch.repository.LawyerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CaseService {

    private final CaseRepository    caseRepository;
    private final UserRepository    userRepository;
    private final LawyerRepository  lawyerRepository;

    public List<Case> getCasesByClient(Long clientId) {
        return caseRepository.findByClientId(clientId);
    }

    public List<Case> getCasesByLawyer(Long lawyerId) {
        return caseRepository.findByLawyerId(lawyerId);
    }

    @Transactional
    public Case createCase(Long clientId, Long lawyerId, String caseType,
                           String description, String location, String urgency, Double budget) {
        Case newCase = Case.builder()
                .clientId(clientId)
                .lawyerId(lawyerId)
                .title(caseType != null ? caseType : "General")
                .caseType(caseType != null ? caseType : "General")
                .description(description != null ? description : "")
                .location(location != null ? location : "")
                .urgency(urgency != null ? urgency : "MEDIUM")
                .budget(budget)
                .status(Case.Status.OPEN)
                .build();
        return caseRepository.save(newCase);
    }

    @Transactional
    public Case updateStatus(Long caseId, String status) {
        Case existing = caseRepository.findById(caseId)
                .orElseThrow(() -> new RuntimeException("Case not found"));
        try {
            existing.setStatus(Case.Status.valueOf(status.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid status: " + status);
        }
        return caseRepository.save(existing);
    }

    public Case getCaseById(Long id) {
        return caseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Case not found"));
    }

    public List<Case> getAllCases() {
        return caseRepository.findAll();
    }

    public Map<String, Object> toCaseDTO(Case c) {
        Map<String, Object> dto = new HashMap<>();
        dto.put("id",          c.getId());
        dto.put("caseType",    c.getCaseType() != null ? c.getCaseType()
                : (c.getTitle() != null ? c.getTitle() : ""));
        dto.put("title",       c.getTitle() != null ? c.getTitle() : "");
        dto.put("description", c.getDescription() != null ? c.getDescription() : "");
        dto.put("location",    c.getLocation()    != null ? c.getLocation()    : "");
        dto.put("urgency",     c.getUrgency()     != null ? c.getUrgency()     : "");
        dto.put("budget",      c.getBudget());
        dto.put("status",      c.getStatus() != null ? c.getStatus().name() : "OPEN");
        dto.put("clientId",    c.getClientId());
        dto.put("lawyerId",    c.getLawyerId());
        dto.put("createdAt",   c.getCreatedAt() != null ? c.getCreatedAt().toString() : null);

        // Enrich with client name
        if (c.getClientId() != null) {
            try {
                userRepository.findById(c.getClientId()).ifPresent(u ->
                        dto.put("clientName", u.getName())
                );
            } catch (Exception ignored) {}
        }
        // Enrich with lawyer name
        if (c.getLawyerId() != null) {
            try {
                lawyerRepository.findById(c.getLawyerId()).ifPresent(l -> {
                    if (l.getUser() != null) dto.put("lawyerName", l.getUser().getName());
                });
            } catch (Exception ignored) {}
        }

        return dto;
    }

    public List<Map<String, Object>> getAllCasesDTO() {
        return caseRepository.findAll()
                .stream()
                .map(this::toCaseDTO)
                .collect(Collectors.toList());
    }
}