package com.lexmatch.service;

import com.lexmatch.dto.ChatMessageDTO;
import com.lexmatch.dto.ConversationDTO;
import com.lexmatch.dto.CreateConversationRequest;
import com.lexmatch.dto.SendMessageRequest;
import com.lexmatch.entity.*;
import com.lexmatch.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatMessageRepository chatMessageRepository;
    private final ConversationRepository conversationRepository;
    private final UserRepository userRepository;
    private final LawyerRepository lawyerRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Transactional
    public ChatMessageDTO sendMessage(Long senderId, SendMessageRequest request) {
        Conversation conversation = conversationRepository.findById(request.getConversationId())
                .orElseThrow(() -> new RuntimeException("Conversation not found"));
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ChatMessage.MessageType msgType = ChatMessage.MessageType.TEXT;
        if (request.getMessageType() != null) {
            try { msgType = ChatMessage.MessageType.valueOf(request.getMessageType()); }
            catch (IllegalArgumentException ignored) {}
        }

        ChatMessage message = ChatMessage.builder()
                .conversation(conversation)
                .sender(sender)
                .senderName(sender.getName())
                .messageText(request.getMessageText())
                .messageType(msgType)
                .fileUrl(request.getFileUrl())
                .fileName(request.getFileName())
                .fileType(request.getFileType())
                .readStatus(false)
                .build();

        message = chatMessageRepository.save(message);
        conversationRepository.save(conversation);
        ChatMessageDTO dto = toMessageDTO(message);
        messagingTemplate.convertAndSend("/topic/conversation/" + conversation.getId(), dto);
        return dto;
    }

    public List<ChatMessageDTO> getMessages(Long conversationId) {
        return chatMessageRepository
                .findByConversationIdOrderByCreatedAtAsc(conversationId)
                .stream().map(this::toMessageDTO).collect(Collectors.toList());
    }

    @Transactional
    public ConversationDTO createConversation(Long clientId, CreateConversationRequest request) {
        User client = userRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));
        Lawyer lawyer = lawyerRepository.findById(request.getLawyerId())
                .orElseThrow(() -> new RuntimeException("Lawyer not found"));
        if (!Boolean.TRUE.equals(lawyer.getIsApproved())) {
            throw new RuntimeException("This lawyer is pending approval");
        }
        User lawyerUser = lawyer.getUser();
        Conversation conversation = Conversation.builder()
                .clientId(clientId)
                .lawyerId(lawyerUser.getId())
                .clientName(client.getName())
                .lawyerName(lawyerUser.getName())
                .caseTitle(request.getCaseTitle())
                .status(Conversation.Status.ACTIVE)
                .build();
        conversation = conversationRepository.save(conversation);
        return toConversationDTO(conversation, List.of());
    }

    public List<ConversationDTO> getConversationsForUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        List<Conversation> conversations;
        if (user.getRole() == User.Role.LAWYER) {
            conversations = conversationRepository.findByLawyerIdOrderByUpdatedAtDesc(userId);
        } else {
            conversations = conversationRepository.findByClientIdOrderByUpdatedAtDesc(userId);
        }
        return conversations.stream()
                .map(c -> toConversationDTO(c, List.of()))
                .collect(Collectors.toList());
    }

    public ConversationDTO getConversationById(Long conversationId) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));
        List<ChatMessageDTO> messages = getMessages(conversationId);
        return toConversationDTO(conversation, messages);
    }

    private ChatMessageDTO toMessageDTO(ChatMessage msg) {
        return ChatMessageDTO.builder()
                .id(msg.getId())
                .conversationId(msg.getConversation().getId())
                .senderId(msg.getSender().getId())
                .senderName(msg.getSenderName())
                .messageText(msg.getMessageText())
                .messageType(msg.getMessageType().name())
                .fileUrl(msg.getFileUrl())
                .fileName(msg.getFileName())
                .fileType(msg.getFileType())
                .createdAt(msg.getCreatedAt())
                .build();
    }

    private ConversationDTO toConversationDTO(Conversation c, List<ChatMessageDTO> messages) {
        return ConversationDTO.builder()
                .id(c.getId())
                .clientId(c.getClientId())
                .lawyerId(c.getLawyerId())
                .clientName(c.getClientName())
                .lawyerName(c.getLawyerName())
                .caseTitle(c.getCaseTitle())
                .status(c.getStatus().name())
                .createdAt(c.getCreatedAt())
                .updatedAt(c.getUpdatedAt())
                .messages(messages)
                .build();
    }
}