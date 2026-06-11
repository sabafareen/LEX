package com.lexmatch.dto;
public class AuthResponse {
    private String token;
    private Long userId;
    private String name;
    private String email;
    private String role;
    private Boolean isApproved;
    public AuthResponse() {}
    public String getToken() { return token; }
    public Long getUserId() { return userId; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getRole() { return role; }
    public Boolean getIsApproved() { return isApproved; }
    public void setToken(String v) { this.token = v; }
    public void setUserId(Long v) { this.userId = v; }
    public void setName(String v) { this.name = v; }
    public void setEmail(String v) { this.email = v; }
    public void setRole(String v) { this.role = v; }
    public void setIsApproved(Boolean v) { this.isApproved = v; }
    public static AuthResponseBuilder builder() { return new AuthResponseBuilder(); }
    public static class AuthResponseBuilder {
        private final AuthResponse r = new AuthResponse();
        public AuthResponseBuilder token(String v) { r.token = v; return this; }
        public AuthResponseBuilder userId(Long v) { r.userId = v; return this; }
        public AuthResponseBuilder name(String v) { r.name = v; return this; }
        public AuthResponseBuilder email(String v) { r.email = v; return this; }
        public AuthResponseBuilder role(String v) { r.role = v; return this; }
        public AuthResponseBuilder isApproved(Boolean v) { r.isApproved = v; return this; }
        public AuthResponse build() { return r; }
    }
}