package com.lexmatch.dto;
public class SendMessageRequest {
    private Long conversationId;
    private String messageText;
    private String messageType;
    private String fileUrl;
    private String fileName;
    private String fileType;
    public Long getConversationId() { return conversationId; }
    public String getMessageText() { return messageText; }
    public String getMessageType() { return messageType; }
    public String getFileUrl() { return fileUrl; }
    public String getFileName() { return fileName; }
    public String getFileType() { return fileType; }
    public void setConversationId(Long v) { this.conversationId = v; }
    public void setMessageText(String v) { this.messageText = v; }
    public void setMessageType(String v) { this.messageType = v; }
    public void setFileUrl(String v) { this.fileUrl = v; }
    public void setFileName(String v) { this.fileName = v; }
    public void setFileType(String v) { this.fileType = v; }
}