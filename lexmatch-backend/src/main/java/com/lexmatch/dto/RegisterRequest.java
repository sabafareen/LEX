package com.lexmatch.dto;
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String phone;
    private String specialization;
    private Integer experienceYears;
    private Double hourlyRate;
    private String bio;
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getPhone() { return phone; }
    public String getSpecialization() { return specialization; }
    public Integer getExperienceYears() { return experienceYears; }
    public Double getHourlyRate() { return hourlyRate; }
    public String getBio() { return bio; }
    public void setName(String v) { this.name = v; }
    public void setEmail(String v) { this.email = v; }
    public void setPassword(String v) { this.password = v; }
    public void setPhone(String v) { this.phone = v; }
    public void setSpecialization(String v) { this.specialization = v; }
    public void setExperienceYears(Integer v) { this.experienceYears = v; }
    public void setHourlyRate(Double v) { this.hourlyRate = v; }
    public void setBio(String v) { this.bio = v; }
}