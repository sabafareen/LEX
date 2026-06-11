package com.lexmatch.dto;
public class AdminDashboardDTO {
    private long totalCases;
    private long openCases;
    private long inProgressCases;
    private long successCases;
    private long failedCases;
    private long closedCases;
    private long totalLawyers;
    private long pendingApprovalLawyers;
    private long totalClients;
    private long suspendedAccounts;
    public AdminDashboardDTO() {}
    public long getTotalCases() { return totalCases; }
    public long getOpenCases() { return openCases; }
    public long getInProgressCases() { return inProgressCases; }
    public long getSuccessCases() { return successCases; }
    public long getFailedCases() { return failedCases; }
    public long getClosedCases() { return closedCases; }
    public long getTotalLawyers() { return totalLawyers; }
    public long getPendingApprovalLawyers() { return pendingApprovalLawyers; }
    public long getTotalClients() { return totalClients; }
    public long getSuspendedAccounts() { return suspendedAccounts; }
    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final AdminDashboardDTO d = new AdminDashboardDTO();
        public Builder totalCases(long v) { d.totalCases = v; return this; }
        public Builder openCases(long v) { d.openCases = v; return this; }
        public Builder inProgressCases(long v) { d.inProgressCases = v; return this; }
        public Builder successCases(long v) { d.successCases = v; return this; }
        public Builder failedCases(long v) { d.failedCases = v; return this; }
        public Builder closedCases(long v) { d.closedCases = v; return this; }
        public Builder totalLawyers(long v) { d.totalLawyers = v; return this; }
        public Builder pendingApprovalLawyers(long v) { d.pendingApprovalLawyers = v; return this; }
        public Builder totalClients(long v) { d.totalClients = v; return this; }
        public Builder suspendedAccounts(long v) { d.suspendedAccounts = v; return this; }
        public AdminDashboardDTO build() { return d; }
    }
}