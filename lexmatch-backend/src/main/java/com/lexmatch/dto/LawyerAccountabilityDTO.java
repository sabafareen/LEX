package com.lexmatch.dto;
public class LawyerAccountabilityDTO {
    private Long lawyerId;
    private Long userId;
    private String name;
    private String specialization;
    private Double rating;
    private Boolean isApproved;
    private Boolean isSuspended;
    private long totalCases;
    private long openCases;
    private long inProgressCases;
    private long successCases;
    private long failedCases;
    private long closedCases;
    private double successRate;
    private double failureRate;
    private String location;
    private Integer experienceYears;
    public LawyerAccountabilityDTO() {}
    public Long getLawyerId() { return lawyerId; }
    public Long getUserId() { return userId; }
    public String getName() { return name; }
    public String getSpecialization() { return specialization; }
    public Double getRating() { return rating; }
    public Boolean getIsApproved() { return isApproved; }
    public Boolean getIsSuspended() { return isSuspended; }
    public long getTotalCases() { return totalCases; }
    public long getOpenCases() { return openCases; }
    public long getInProgressCases() { return inProgressCases; }
    public long getSuccessCases() { return successCases; }
    public long getFailedCases() { return failedCases; }
    public long getClosedCases() { return closedCases; }
    public double getSuccessRate() { return successRate; }
    public double getFailureRate() { return failureRate; }
    public String getLocation() { return location; }
    public Integer getExperienceYears() { return experienceYears; }
    public void setLocation(String v) { this.location = v; }
    public void setExperienceYears(Integer v) { this.experienceYears = v; }
    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final LawyerAccountabilityDTO d = new LawyerAccountabilityDTO();
        public Builder lawyerId(Long v) { d.lawyerId = v; return this; }
        public Builder userId(Long v) { d.userId = v; return this; }
        public Builder name(String v) { d.name = v; return this; }
        public Builder specialization(String v) { d.specialization = v; return this; }
        public Builder rating(Double v) { d.rating = v; return this; }
        public Builder isApproved(Boolean v) { d.isApproved = v; return this; }
        public Builder isSuspended(Boolean v) { d.isSuspended = v; return this; }
        public Builder totalCases(long v) { d.totalCases = v; return this; }
        public Builder openCases(long v) { d.openCases = v; return this; }
        public Builder inProgressCases(long v) { d.inProgressCases = v; return this; }
        public Builder successCases(long v) { d.successCases = v; return this; }
        public Builder failedCases(long v) { d.failedCases = v; return this; }
        public Builder closedCases(long v) { d.closedCases = v; return this; }
        public Builder successRate(double v) { d.successRate = v; return this; }
        public Builder failureRate(double v) { d.failureRate = v; return this; }
        public Builder location(String v) { d.location = v; return this; }
        public Builder experienceYears(Integer v) { d.experienceYears = v; return this; }
        public LawyerAccountabilityDTO build() { return d; }
    }
}