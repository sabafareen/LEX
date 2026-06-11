package com.lexmatch.dto;
public class CreateConversationRequest {
    private Long lawyerId;
    private String caseTitle;
    public Long getLawyerId() { return lawyerId; }
    public String getCaseTitle() { return caseTitle; }
    public void setLawyerId(Long v) { this.lawyerId = v; }
    public void setCaseTitle(String v) { this.caseTitle = v; }
}