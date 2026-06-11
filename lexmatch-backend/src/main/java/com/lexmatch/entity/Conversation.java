package com.lexmatch.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "conversations")
public class Conversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "client_id", nullable = false)
    private Long clientId;

    @Column(name = "lawyer_id", nullable = false)
    private Long lawyerId;

    @Column(name = "client_name")
    private String clientName;

    @Column(name = "lawyer_name")
    private String lawyerName;

    @Column(name = "case_title")
    private String caseTitle;

    @Enumerated(EnumType.STRING)
    private Status status = Status.ACTIVE;

    @OneToMany(mappedBy = "conversation", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ChatMessage> messages;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public Conversation() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) status = Status.ACTIVE;
    }

    @PreUpdate
    protected void onUpdate() { updatedAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public Long getClientId() { return clientId; }
    public Long getLawyerId() { return lawyerId; }
    public String getClientName() { return clientName; }
    public String getLawyerName() { return lawyerName; }
    public String getCaseTitle() { return caseTitle; }
    public Status getStatus() { return status; }
    public List<ChatMessage> getMessages() { return messages; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setId(Long id) { this.id = id; }
    public void setClientId(Long v) { this.clientId = v; }
    public void setLawyerId(Long v) { this.lawyerId = v; }
    public void setClientName(String v) { this.clientName = v; }
    public void setLawyerName(String v) { this.lawyerName = v; }
    public void setCaseTitle(String v) { this.caseTitle = v; }
    public void setStatus(Status v) { this.status = v; }
    public void setUpdatedAt(LocalDateTime v) { this.updatedAt = v; }

    public static ConversationBuilder builder() { return new ConversationBuilder(); }

    public static class ConversationBuilder {
        private final Conversation c = new Conversation();
        public ConversationBuilder clientId(Long v) { c.clientId = v; return this; }
        public ConversationBuilder lawyerId(Long v) { c.lawyerId = v; return this; }
        public ConversationBuilder clientName(String v) { c.clientName = v; return this; }
        public ConversationBuilder lawyerName(String v) { c.lawyerName = v; return this; }
        public ConversationBuilder caseTitle(String v) { c.caseTitle = v; return this; }
        public ConversationBuilder status(Status v) { c.status = v; return this; }
        public Conversation build() { return c; }
    }

    public enum Status { ACTIVE, CLOSED, PENDING }
}