package com.lexmatch.repository;

import com.lexmatch.entity.Conversation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ConversationRepository extends JpaRepository<Conversation, Long> {
    List<Conversation> findByClientIdOrderByUpdatedAtDesc(Long clientId);
    List<Conversation> findByLawyerIdOrderByUpdatedAtDesc(Long lawyerId);
    List<Conversation> findByClientIdAndLawyerId(Long clientId, Long lawyerId);
}