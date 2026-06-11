package com.lexmatch.service;

import com.lexmatch.dto.AdminDashboardDTO;
import com.lexmatch.dto.LawyerAccountabilityDTO;
import com.lexmatch.dto.LawyerDTO;
import com.lexmatch.entity.*;
import com.lexmatch.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final LawyerRepository lawyerRepository;
    private final CaseRepository caseRepository;
    private final AuditLogRepository auditLogRepository;
    private final LawyerService lawyerService;

    public AdminDashboardDTO getDashboardStats() {
        long totalCases     = caseRepository.count();
        long openCases      = caseRepository.countByStatus(Case.Status.OPEN);
        long inProgress     = caseRepository.countByStatus(Case.Status.IN_PROGRESS);
        long success        = caseRepository.countByStatus(Case.Status.SUCCESS);
        long failed         = caseRepository.countByStatus(Case.Status.FAILED);
        long closed         = caseRepository.countByStatus(Case.Status.CLOSED);
        long totalLawyers   = lawyerRepository.count();
        long pendingLawyers = lawyerRepository.findByIsApprovedFalse().size();
        long totalClients   = userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.CLIENT).count();
        long suspended      = userRepository.findAll().stream()
                .filter(u -> Boolean.TRUE.equals(u.getIsSuspended())).count();

        return AdminDashboardDTO.builder()
                .totalCases(totalCases).openCases(openCases).inProgressCases(inProgress)
                .successCases(success).failedCases(failed).closedCases(closed)
                .totalLawyers(totalLawyers).pendingApprovalLawyers(pendingLawyers)
                .totalClients(totalClients).suspendedAccounts(suspended)
                .build();
    }

    public List<LawyerAccountabilityDTO> getLawyerAccountability() {
        return lawyerRepository.findAll().stream().map(lawyer -> {
            Long lawyerUserId = lawyer.getUser().getId();
            long total      = caseRepository.countByLawyerId(lawyerUserId);
            long open       = caseRepository.countByLawyerIdAndStatus(lawyerUserId, Case.Status.OPEN);
            long inProgress = caseRepository.countByLawyerIdAndStatus(lawyerUserId, Case.Status.IN_PROGRESS);
            long success    = caseRepository.countByLawyerIdAndStatus(lawyerUserId, Case.Status.SUCCESS);
            long failed     = caseRepository.countByLawyerIdAndStatus(lawyerUserId, Case.Status.FAILED);
            long closed     = caseRepository.countByLawyerIdAndStatus(lawyerUserId, Case.Status.CLOSED);
            long resolved   = success + failed + closed;
            double successRate = resolved > 0 ? (double) success / resolved * 100 : 0;
            double failureRate = resolved > 0 ? (double) failed / resolved * 100 : 0;
            return LawyerAccountabilityDTO.builder()
                    .lawyerId(lawyer.getId()).userId(lawyerUserId)
                    .name(lawyer.getUser().getName()).specialization(lawyer.getSpecialization())
                    .rating(lawyer.getRating()).isApproved(lawyer.getIsApproved())
                    .isSuspended(lawyer.getIsSuspended()).totalCases(total).openCases(open)
                    .inProgressCases(inProgress).successCases(success).failedCases(failed)
                    .closedCases(closed)
                    .successRate(Math.round(successRate * 10.0) / 10.0)
                    .failureRate(Math.round(failureRate * 10.0) / 10.0)
                    .location(lawyer.getLocation())
                    .experienceYears(lawyer.getExperienceYears())
                    .build();
        }).collect(Collectors.toList());
    }

    @Transactional
    public LawyerDTO approveLawyer(Long lawyerId, Long adminId) {
        Lawyer lawyer = lawyerRepository.findById(lawyerId)
                .orElseThrow(() -> new RuntimeException("Lawyer not found"));
        lawyer.setIsApproved(true);
        lawyerRepository.save(lawyer);
        logAction(adminId, "APPROVE_LAWYER", AuditLog.TargetType.LAWYER, lawyerId,
                "Approved lawyer: " + lawyer.getUser().getName());
        return lawyerService.toDTO(lawyer);
    }

    @Transactional
    public LawyerDTO suspendLawyer(Long lawyerId, Long adminId) {
        Lawyer lawyer = lawyerRepository.findById(lawyerId)
                .orElseThrow(() -> new RuntimeException("Lawyer not found"));
        lawyer.setIsSuspended(true);
        lawyer.getUser().setIsSuspended(true);
        userRepository.save(lawyer.getUser());
        lawyerRepository.save(lawyer);
        logAction(adminId, "SUSPEND_LAWYER", AuditLog.TargetType.LAWYER, lawyerId,
                "Suspended lawyer: " + lawyer.getUser().getName());
        return lawyerService.toDTO(lawyer);
    }

    @Transactional
    public LawyerDTO reactivateLawyer(Long lawyerId, Long adminId) {
        Lawyer lawyer = lawyerRepository.findById(lawyerId)
                .orElseThrow(() -> new RuntimeException("Lawyer not found"));
        lawyer.setIsSuspended(false);
        lawyer.getUser().setIsSuspended(false);
        userRepository.save(lawyer.getUser());
        lawyerRepository.save(lawyer);
        logAction(adminId, "REACTIVATE_LAWYER", AuditLog.TargetType.LAWYER, lawyerId,
                "Reactivated lawyer: " + lawyer.getUser().getName());
        return lawyerService.toDTO(lawyer);
    }

    public List<LawyerDTO> getPendingLawyers() {
        return lawyerRepository.findByIsApprovedFalse()
                .stream().map(lawyerService::toDTO).collect(Collectors.toList());
    }

    public List<User> getAllClients() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.CLIENT)
                .collect(Collectors.toList());
    }

    @Transactional
    public void suspendClient(Long clientId, Long adminId) {
        User client = userRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));
        client.setIsSuspended(true);
        userRepository.save(client);
        logAction(adminId, "SUSPEND_CLIENT", AuditLog.TargetType.CLIENT, clientId,
                "Suspended client: " + client.getName());
    }

    @Transactional
    public void reactivateClient(Long clientId, Long adminId) {
        User client = userRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));
        client.setIsSuspended(false);
        userRepository.save(client);
        logAction(adminId, "REACTIVATE_CLIENT", AuditLog.TargetType.CLIENT, clientId,
                "Reactivated client: " + client.getName());
    }

    public List<Case> getAllCases() {
        return caseRepository.findAll();
    }

    public List<Case> getCasesByStatus(String status) {
        try {
            return caseRepository.findByStatus(Case.Status.valueOf(status.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid status: " + status);
        }
    }

    public List<AuditLog> getAuditLogs() {
        return auditLogRepository.findAllByOrderByCreatedAtDesc();
    }

    private void logAction(Long adminId, String action, AuditLog.TargetType targetType,
                           Long targetId, String notes) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        AuditLog log = AuditLog.builder()
                .admin(admin).action(action).targetType(targetType)
                .targetId(targetId).notes(notes).build();
        auditLogRepository.save(log);
    }
}