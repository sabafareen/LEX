package com.lexmatch.repository;

import com.lexmatch.entity.Case;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CaseRepository extends JpaRepository<Case, Long> {

    List<Case> findByClientId(Long clientId);

    List<Case> findByLawyerId(Long lawyerId);

    // Used by AdminService - find cases by status
    List<Case> findByStatus(Case.Status status);

    // Used by AdminService - count all cases by status
    long countByStatus(Case.Status status);

    // Used by AdminService - count cases for a specific lawyer
    long countByLawyerId(Long lawyerId);

    // Used by AdminService - count cases for a specific lawyer filtered by status
    long countByLawyerIdAndStatus(Long lawyerId, Case.Status status);
}