package com.lexmatch.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "case_history")
public class CaseHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "lawyer_id")
    private Long lawyerId;

    @Column(name = "case_title")
    private String caseTitle;

    @Column(name = "case_date")
    private LocalDate caseDate;

    @Column(name = "case_outcome")
    private String caseOutcome;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public CaseHistory() {}

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getLawyerId() { return lawyerId; }
    public void setLawyerId(Long lawyerId) { this.lawyerId = lawyerId; }

    public String getCaseTitle() { return caseTitle; }
    public void setCaseTitle(String caseTitle) { this.caseTitle = caseTitle; }

    public LocalDate getCaseDate() { return caseDate; }
    public void setCaseDate(LocalDate caseDate) { this.caseDate = caseDate; }

    public String getCaseOutcome() { return caseOutcome; }
    public void setCaseOutcome(String caseOutcome) { this.caseOutcome = caseOutcome; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}