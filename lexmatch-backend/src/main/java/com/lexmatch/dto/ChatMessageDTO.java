package com.lexmatch.dto;
import java.time.LocalDateTime;
public class ChatMessageDTO {
    private Long id;
    private Long conversationId;
    private Long senderId;
    private String senderName;
    private String messageText;
    private String messageType;
    private String fileUrl;
    private String fileName;
    private String fileType;
    private LocalDateTime createdAt;
    public ChatMessageDTO() {}
    public Long getId() { return id; }
    public Long getConversationId() { return conversationId; }
    public Long getSenderId() { return senderId; }
    public String getSenderName() { return senderName; }
    public String getMessageText() { return messageText; }
    public String getMessageType() { return messageType; }
    public String getFileUrl() { return fileUrl; }
    public String getFileName() { return fileName; }
    public String getFileType() { return fileType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private final ChatMessageDTO d = new ChatMessageDTO();
        public Builder id(Long v) { d.id = v; return this; }
        public Builder conversationId(Long v) { d.conversationId = v; return this; }
        public Builder senderId(Long v) { d.senderId = v; return this; }
        public Builder senderName(String v) { d.senderName = v; return this; }
        public Builder messageText(String v) { d.messageText = v; return this; }
        public Builder messageType(String v) { d.messageType = v; return this; }
        public Builder fileUrl(String v) { d.fileUrl = v; return this; }
        public Builder fileName(String v) { d.fileName = v; return this; }
        public Builder fileType(String v) { d.fileType = v; return this; }
        public Builder createdAt(LocalDateTime v) { d.createdAt = v; return this; }
        public ChatMessageDTO build() { return d; }
    }
}