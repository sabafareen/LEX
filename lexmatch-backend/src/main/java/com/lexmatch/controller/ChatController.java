package com.lexmatch.controller;

import com.lexmatch.dto.*;
import com.lexmatch.entity.User;
import com.lexmatch.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @MessageMapping("/chat.send")
    public void handleWebSocket(@Payload SendMessageRequest request,
                                org.springframework.messaging.simp.stomp.StompHeaderAccessor accessor) {
        Long senderId = (Long) accessor.getSessionAttributes().get("userId");
        if (senderId != null) {
            chatService.sendMessage(senderId, request);
        }
    }

    @PostMapping("/messages")
    public ResponseEntity<?> sendMessage(@AuthenticationPrincipal User user,
                                         @RequestBody SendMessageRequest request) {
        try {
            return ResponseEntity.ok(chatService.sendMessage(user.getId(), request));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/conversations/{id}/messages")
    public ResponseEntity<List<ChatMessageDTO>> getMessages(@PathVariable Long id) {
        return ResponseEntity.ok(chatService.getMessages(id));
    }

    @GetMapping("/conversations")
    public ResponseEntity<List<ConversationDTO>> getConversations(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(chatService.getConversationsForUser(user.getId()));
    }

    @GetMapping("/conversations/{id}")
    public ResponseEntity<?> getConversation(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(chatService.getConversationById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/conversations")
    public ResponseEntity<?> createConversation(@AuthenticationPrincipal User user,
                                                @RequestBody CreateConversationRequest request) {
        try {
            return ResponseEntity.ok(chatService.createConversation(user.getId(), request));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/requests/incoming")
    public ResponseEntity<List<ConversationDTO>> getIncoming(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(chatService.getConversationsForUser(user.getId()));
    }
}