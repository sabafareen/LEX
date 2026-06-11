package com.lexmatch.repository;

import com.lexmatch.entity.CaseHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CaseHistoryRepository extends JpaRepository<CaseHistory, Long> {
    List<CaseHistory> findByLawyerId(Long lawyerId);
}
