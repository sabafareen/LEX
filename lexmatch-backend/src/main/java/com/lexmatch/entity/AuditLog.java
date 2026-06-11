package com.lexmatch.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "admin_id", nullable = false)
    private User admin;

    @Column(nullable = false)
    private String action;

    @Enumerated(EnumType.STRING)
    @Column(name = "target_type")
    private TargetType targetType;

    @Column(name = "target_id")
    private Long targetId;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public AuditLog() {}

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public User getAdmin() { return admin; }
    public String getAction() { return action; }
    public TargetType getTargetType() { return targetType; }
    public Long getTargetId() { return targetId; }
    public String getNotes() { return notes; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setAdmin(User v) { this.admin = v; }
    public void setAction(String v) { this.action = v; }
    public void setTargetType(TargetType v) { this.targetType = v; }
    public void setTargetId(Long v) { this.targetId = v; }
    public void setNotes(String v) { this.notes = v; }

    public static AuditLogBuilder builder() { return new AuditLogBuilder(); }

    public static class AuditLogBuilder {
        private final AuditLog a = new AuditLog();
        public AuditLogBuilder admin(User v) { a.admin = v; return this; }
        public AuditLogBuilder action(String v) { a.action = v; return this; }
        public AuditLogBuilder targetType(TargetType v) { a.targetType = v; return this; }
        public AuditLogBuilder targetId(Long v) { a.targetId = v; return this; }
        public AuditLogBuilder notes(String v) { a.notes = v; return this; }
        public AuditLog build() { return a; }
    }

    public enum TargetType { LAWYER, CLIENT, CASE, CONVERSATION }
}