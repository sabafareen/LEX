package com.lexmatch.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "chat_messages")
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conversation_id", nullable = false)
    private Conversation conversation;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    @Column(name = "sender_name")
    private String senderName;

    @Column(name = "text", columnDefinition = "LONGTEXT")
    private String messageText;

    @Enumerated(EnumType.STRING)
    @Column(name = "message_type")
    private MessageType messageType = MessageType.TEXT;

    @Column(name = "file_url")
    private String fileUrl;

    @Column(name = "file_name")
    private String fileName;

    @Column(name = "file_type")
    private String fileType;

    @Column(name = "read_status")
    private Boolean readStatus = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public ChatMessage() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (readStatus == null) readStatus = false;
        if (messageType == null) messageType = MessageType.TEXT;
    }

    public Long getId() { return id; }
    public Conversation getConversation() { return conversation; }
    public User getSender() { return sender; }
    public String getSenderName() { return senderName; }
    public String getMessageText() { return messageText; }
    public MessageType getMessageType() { return messageType; }
    public String getFileUrl() { return fileUrl; }
    public String getFileName() { return fileName; }
    public String getFileType() { return fileType; }
    public Boolean getReadStatus() { return readStatus; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setId(Long id) { this.id = id; }
    public void setConversation(Conversation v) { this.conversation = v; }
    public void setSender(User v) { this.sender = v; }
    public void setSenderName(String v) { this.senderName = v; }
    public void setMessageText(String v) { this.messageText = v; }
    public void setMessageType(MessageType v) { this.messageType = v; }
    public void setFileUrl(String v) { this.fileUrl = v; }
    public void setFileName(String v) { this.fileName = v; }
    public void setFileType(String v) { this.fileType = v; }
    public void setReadStatus(Boolean v) { this.readStatus = v; }

    public static ChatMessageBuilder builder() { return new ChatMessageBuilder(); }

    public static class ChatMessageBuilder {
        private final ChatMessage m = new ChatMessage();
        public ChatMessageBuilder conversation(Conversation v) { m.conversation = v; return this; }
        public ChatMessageBuilder sender(User v) { m.sender = v; return this; }
        public ChatMessageBuilder senderName(String v) { m.senderName = v; return this; }
        public ChatMessageBuilder messageText(String v) { m.messageText = v; return this; }
        public ChatMessageBuilder messageType(MessageType v) { m.messageType = v; return this; }
        public ChatMessageBuilder fileUrl(String v) { m.fileUrl = v; return this; }
        public ChatMessageBuilder fileName(String v) { m.fileName = v; return this; }
        public ChatMessageBuilder fileType(String v) { m.fileType = v; return this; }
        public ChatMessageBuilder readStatus(Boolean v) { m.readStatus = v; return this; }
        public ChatMessage build() { return m; }
    }

    public enum MessageType { TEXT, IMAGE, PDF, FILE }
}