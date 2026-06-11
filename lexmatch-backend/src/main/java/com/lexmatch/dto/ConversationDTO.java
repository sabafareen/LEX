package com.lexmatch.dto;
import java.time.LocalDateTime;
import java.util.List;
public class ConversationDTO {
    private Long id;
    private Long clientId;
    private Long lawyerId;
    private String clientName;
    private String lawyerName;
    private String caseTitle;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<ChatMessageDTO> messages;
    public ConversationDTO() {}
    public Long getId() { return id; }
    public Long getClientId() { return clientId; }
    public Long getLawyerId() { return lawyerId; }
    public String getClientName() { return clientName; }
    public String getLawyerName() { return lawyerName; }
    public String getCaseTitle() { return caseTitle; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public List<ChatMessageDTO> getMessages() { return messages; }
    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final ConversationDTO d = new ConversationDTO();
        public Builder id(Long v) { d.id = v; return this; }
        public Builder clientId(Long v) { d.clientId = v; return this; }
        public Builder lawyerId(Long v) { d.lawyerId = v; return this; }
        public Builder clientName(String v) { d.clientName = v; return this; }
        public Builder lawyerName(String v) { d.lawyerName = v; return this; }
        public Builder caseTitle(String v) { d.caseTitle = v; return this; }
        public Builder status(String v) { d.status = v; return this; }
        public Builder createdAt(LocalDateTime v) { d.createdAt = v; return this; }
        public Builder updatedAt(LocalDateTime v) { d.updatedAt = v; return this; }
        public Builder messages(List<ChatMessageDTO> v) { d.messages = v; return this; }
        public ConversationDTO build() { return d; }
    }
}