package com.lexmatch.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "lawyers")
public class Lawyer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private String specialization;

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(name = "hourly_rate")
    private Double hourlyRate;

    @Column(columnDefinition = "TEXT")
    private String bio;

    private Double rating = 0.0;

    @Column(name = "is_approved")
    private Boolean isApproved = false;

    @Column(name = "is_suspended")
    private Boolean isSuspended = false;

    private String location;

    @Column(name = "min_budget")
    private Double minBudget;

    @Column(name = "bci_certificate")
    private String bciCertificate;

    @Column(name = "enrollment_number")
    private String enrollmentNumber;

    public Lawyer() {}

    @PrePersist
    protected void onCreate() {
        if (isApproved == null) isApproved = false;
        if (isSuspended == null) isSuspended = false;
        if (rating == null) rating = 0.0;
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getSpecialization() { return specialization; }
    public Integer getExperienceYears() { return experienceYears; }
    public Double getHourlyRate() { return hourlyRate; }
    public String getBio() { return bio; }
    public Double getRating() { return rating; }
    public Boolean getIsApproved() { return isApproved; }
    public Boolean getIsSuspended() { return isSuspended; }
    public String getLocation() { return location; }
    public Double getMinBudget() { return minBudget; }
    public String getBciCertificate() { return bciCertificate; }
    public String getEnrollmentNumber() { return enrollmentNumber; }

    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setSpecialization(String v) { this.specialization = v; }
    public void setExperienceYears(Integer v) { this.experienceYears = v; }
    public void setHourlyRate(Double v) { this.hourlyRate = v; }
    public void setBio(String v) { this.bio = v; }
    public void setRating(Double v) { this.rating = v; }
    public void setIsApproved(Boolean v) { this.isApproved = v; }
    public void setIsSuspended(Boolean v) { this.isSuspended = v; }
    public void setLocation(String v) { this.location = v; }
    public void setMinBudget(Double v) { this.minBudget = v; }
    public void setBciCertificate(String v) { this.bciCertificate = v; }
    public void setEnrollmentNumber(String v) { this.enrollmentNumber = v; }

    public static LawyerBuilder builder() { return new LawyerBuilder(); }

    public static class LawyerBuilder {
        private final Lawyer l = new Lawyer();
        public LawyerBuilder user(User v) { l.user = v; return this; }
        public LawyerBuilder specialization(String v) { l.specialization = v; return this; }
        public LawyerBuilder experienceYears(Integer v) { l.experienceYears = v; return this; }
        public LawyerBuilder hourlyRate(Double v) { l.hourlyRate = v; return this; }
        public LawyerBuilder bio(String v) { l.bio = v; return this; }
        public LawyerBuilder rating(Double v) { l.rating = v; return this; }
        public LawyerBuilder isApproved(Boolean v) { l.isApproved = v; return this; }
        public LawyerBuilder isSuspended(Boolean v) { l.isSuspended = v; return this; }
        public LawyerBuilder location(String v) { l.location = v; return this; }
        public LawyerBuilder minBudget(Double v) { l.minBudget = v; return this; }
        public LawyerBuilder bciCertificate(String v) { l.bciCertificate = v; return this; }
        public LawyerBuilder enrollmentNumber(String v) { l.enrollmentNumber = v; return this; }
        public Lawyer build() { return l; }
    }
}