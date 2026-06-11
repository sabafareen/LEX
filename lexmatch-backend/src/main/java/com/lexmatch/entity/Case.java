package com.lexmatch.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cases")
public class Case {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "client_id", nullable = false)
    private Long clientId;

    @Column(name = "lawyer_id")
    private Long lawyerId;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "case_type")
    private String caseType;

    @Column
    private String location;

    @Column
    private Double budget;

    @Column
    private String urgency;

    @Enumerated(EnumType.STRING)
    private Status status = Status.OPEN;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public Case() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) status = Status.OPEN;
    }

    public Long getId()                  { return id; }
    public Long getClientId()            { return clientId; }
    public Long getLawyerId()            { return lawyerId; }
    public String getTitle()             { return title; }
    public String getDescription()       { return description; }
    public String getCaseType()          { return caseType; }
    public String getLocation()          { return location; }
    public Double getBudget()            { return budget; }
    public String getUrgency()           { return urgency; }
    public Status getStatus()            { return status; }
    public LocalDateTime getCreatedAt()  { return createdAt; }

    public void setId(Long id)               { this.id = id; }
    public void setClientId(Long v)          { this.clientId = v; }
    public void setLawyerId(Long v)          { this.lawyerId = v; }
    public void setTitle(String v)           { this.title = v; }
    public void setDescription(String v)     { this.description = v; }
    public void setCaseType(String v)        { this.caseType = v; }
    public void setLocation(String v)        { this.location = v; }
    public void setBudget(Double v)          { this.budget = v; }
    public void setUrgency(String v)         { this.urgency = v; }
    public void setStatus(Status v)          { this.status = v; }

    public static CaseBuilder builder() { return new CaseBuilder(); }

    public static class CaseBuilder {
        private final Case c = new Case();
        public CaseBuilder clientId(Long v)      { c.clientId = v; return this; }
        public CaseBuilder lawyerId(Long v)      { c.lawyerId = v; return this; }
        public CaseBuilder title(String v)       { c.title = v; return this; }
        public CaseBuilder description(String v) { c.description = v; return this; }
        public CaseBuilder caseType(String v)    { c.caseType = v; return this; }
        public CaseBuilder location(String v)    { c.location = v; return this; }
        public CaseBuilder budget(Double v)      { c.budget = v; return this; }
        public CaseBuilder urgency(String v)     { c.urgency = v; return this; }
        public CaseBuilder status(Status v)      { c.status = v; return this; }
        public Case build()                      { return c; }
    }

    public enum Status { OPEN, IN_PROGRESS, CLOSED, SUCCESS, FAILED }
}