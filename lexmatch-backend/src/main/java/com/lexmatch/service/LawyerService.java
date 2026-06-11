package com.lexmatch.service;

import com.lexmatch.dto.LawyerDTO;
import com.lexmatch.entity.Lawyer;
import com.lexmatch.repository.LawyerRepository;
import com.lexmatch.repository.CaseHistoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LawyerService {

    private final LawyerRepository lawyerRepository;
    private final CaseHistoryRepository caseHistoryRepository;

    public List<LawyerDTO> getApprovedLawyers() {
        return lawyerRepository.findByIsApprovedTrueAndIsSuspendedFalse()
                .stream().map(this::toDTO).collect(Collectors.toList());
    }

    public LawyerDTO getLawyerById(Long id) {
        return lawyerRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Lawyer not found"));
    }

    public LawyerDTO getLawyerByUserId(Long userId) {
        return lawyerRepository.findByUserId(userId)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Lawyer not found"));
    }

    /**
     * Updates the mutable profile fields for a lawyer.
     * Called from PUT /api/lawyers/{id}
     */
    @Transactional
    public LawyerDTO updateLawyer(Long lawyerId, Map<String, Object> body) {
        Lawyer lawyer = lawyerRepository.findById(lawyerId)
                .orElseThrow(() -> new RuntimeException("Lawyer not found: " + lawyerId));

        if (body.containsKey("specialization") && body.get("specialization") != null) {
            lawyer.setSpecialization(body.get("specialization").toString());
        }
        if (body.containsKey("experienceYears") && body.get("experienceYears") != null) {
            try {
                lawyer.setExperienceYears(Integer.parseInt(body.get("experienceYears").toString()));
            } catch (NumberFormatException ignored) {}
        }
        if (body.containsKey("hourlyRate") && body.get("hourlyRate") != null) {
            try {
                double val = Double.parseDouble(body.get("hourlyRate").toString());
                lawyer.setHourlyRate(val);
                lawyer.setMinBudget(val); // Sync minBudget with hourlyRate for backward compatibility
            } catch (NumberFormatException ignored) {}
        }
        if (body.containsKey("minBudget") && body.get("minBudget") != null) {
            try {
                double val = Double.parseDouble(body.get("minBudget").toString());
                lawyer.setMinBudget(val);
                lawyer.setHourlyRate(val); // Sync hourlyRate with minBudget for backward compatibility
            } catch (NumberFormatException ignored) {}
        }
        if (body.containsKey("bio") && body.get("bio") != null) {
            lawyer.setBio(body.get("bio").toString());
        }
        if (body.containsKey("location") && body.get("location") != null) {
            lawyer.setLocation(body.get("location").toString());
        }

        return toDTO(lawyerRepository.save(lawyer));
    }

    public LawyerDTO toDTO(Lawyer l) {
        List<Map<String, Object>> histories = caseHistoryRepository.findByLawyerId(l.getId()).stream().map(ch -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", ch.getId());
            map.put("caseType", ch.getCaseTitle());
            map.put("outcome", ch.getCaseOutcome());
            map.put("year", ch.getCaseDate() != null ? ch.getCaseDate().getYear() : null);
            map.put("description", ch.getDescription());
            return map;
        }).collect(Collectors.toList());

        return LawyerDTO.builder()
                .id(l.getId())
                .userId(l.getUser() != null ? l.getUser().getId() : null)
                .name(l.getUser() != null ? l.getUser().getName() : "")
                .email(l.getUser() != null ? l.getUser().getEmail() : "")
                .specialization(l.getSpecialization())
                .experienceYears(l.getExperienceYears())
                .hourlyRate(l.getHourlyRate())
                .minBudget(l.getMinBudget() != null ? l.getMinBudget() : l.getHourlyRate())
                .bio(l.getBio())
                .rating(l.getRating())
                .location(l.getLocation())
                .isApproved(l.getIsApproved())
                .isSuspended(l.getIsSuspended())
                .bciCertificate(l.getBciCertificate())
                .enrollmentNumber(l.getEnrollmentNumber())
                .caseHistories(histories)
                .build();
    }
}