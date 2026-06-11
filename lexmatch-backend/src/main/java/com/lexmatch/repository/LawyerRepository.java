package com.lexmatch.repository;

import com.lexmatch.entity.Lawyer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface LawyerRepository extends JpaRepository<Lawyer, Long> {
    Optional<Lawyer> findByUserId(Long userId);
    List<Lawyer> findByIsApprovedTrueAndIsSuspendedFalse();
    List<Lawyer> findByIsApprovedFalse();

    @Query("SELECT l FROM Lawyer l JOIN l.user u WHERE u.isSuspended = false")
    List<Lawyer> findAllActive();
}