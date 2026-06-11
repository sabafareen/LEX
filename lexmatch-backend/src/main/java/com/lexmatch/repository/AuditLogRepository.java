package com.lexmatch.repository;

import com.lexmatch.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    List<AuditLog> findByAdminIdOrderByCreatedAtDesc(Long adminId);
    List<AuditLog> findAllByOrderByCreatedAtDesc();
}