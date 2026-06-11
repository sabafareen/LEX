package com.lexmatch.dto;

import java.util.List;
import java.util.Map;

public class LawyerDTO {
    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String specialization;
    private Integer experienceYears;
    private Double hourlyRate;
    private String bio;
    private Double rating;
    private Boolean isApproved;
    private Boolean isSuspended;
    private String location;
    private Double minBudget;
    private String bciCertificate;
    private String enrollmentNumber;
    private List<Map<String, Object>> caseHistories;

    public LawyerDTO() {}

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getBciCertificate() { return bciCertificate; }
    public String getEnrollmentNumber() { return enrollmentNumber; }
    public String getSpecialization() { return specialization; }
    public Integer getExperienceYears() { return experienceYears; }
    public Double getHourlyRate() { return hourlyRate; }
    public String getBio() { return bio; }
    public Double getRating() { return rating; }
    public Boolean getIsApproved() { return isApproved; }
    public Boolean getIsSuspended() { return isSuspended; }
    public String getLocation() { return location; }
    public Double getMinBudget() { return minBudget; }
    public List<Map<String, Object>> getCaseHistories() { return caseHistories; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final LawyerDTO d = new LawyerDTO();
        public Builder id(Long v) { d.id = v; return this; }
        public Builder userId(Long v) { d.userId = v; return this; }
        public Builder name(String v) { d.name = v; return this; }
        public Builder email(String v) { d.email = v; return this; }
        public Builder specialization(String v) { d.specialization = v; return this; }
        public Builder experienceYears(Integer v) { d.experienceYears = v; return this; }
        public Builder hourlyRate(Double v) { d.hourlyRate = v; return this; }
        public Builder bio(String v) { d.bio = v; return this; }
        public Builder rating(Double v) { d.rating = v; return this; }
        public Builder isApproved(Boolean v) { d.isApproved = v; return this; }
        public Builder isSuspended(Boolean v) { d.isSuspended = v; return this; }
        public Builder location(String v) { d.location = v; return this; }
        public Builder minBudget(Double v) { d.minBudget = v; return this; }
        public Builder bciCertificate(String v) { d.bciCertificate = v; return this; }
        public Builder enrollmentNumber(String v) { d.enrollmentNumber = v; return this; }
        public Builder caseHistories(List<Map<String, Object>> v) { d.caseHistories = v; return this; }
        public LawyerDTO build() { return d; }
    }
}