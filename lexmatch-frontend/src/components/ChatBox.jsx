import React, { useEffect, useRef, useState } from 'react';
import '../styles/ChatBox.css';

const formatTime = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  if (isNaN(date.getTime()) || date.getFullYear() < 2000) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

/**
 * ChatBox — controlled, self-contained chat UI component.
 *
 * Props:
 *   messages        – array of message objects from API
 *   currentUserId   – id of the logged-in user (for own/other bubble)
 *   otherUserName   – display name of the other party
 *   onSendMessage   – async fn(text: string) called when user sends
 *   isLoading       – disables input while parent is busy
 */
export default function ChatBox({
  messages = [],
  currentUserId,
  otherUserName,
  onSendMessage,
  isLoading,
}) {
  const [inputText,  setInputText]  = useState('');
  const [isSending,  setIsSending]  = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const trimmed = inputText.trim();
    if (!trimmed || isLoading || isSending) return;
    setIsSending(true);
    try {
      await onSendMessage(trimmed);
      setInputText('');
    } catch (err) {
      console.error('Send failed:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // API can return messageText OR text — handle both
  const getMsgText = (msg) => msg.messageText || msg.text || '';

  return (
    <div className="chatbox-container">
      <div className="chatbox-messages">
        {messages.length === 0 ? (
          <div className="no-messages">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isOwn = String(msg.senderId) === String(currentUserId);
            return (
              <div key={msg.id || index} className={`message-group ${isOwn ? 'own' : 'other'}`}>
                <div className="message-bubble">
                  <p className="message-text">{getMsgText(msg)}</p>
                  <span className="message-time">
                    {formatTime(msg.createdAt || msg.sentAt)}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chatbox-input-area">
        <input
          type="text"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Message ${otherUserName || ''}… (Enter to send)`}
          disabled={isLoading || isSending}
          className="chatbox-input"
        />
        <button
          className="btn btn-gold send-btn"
          onClick={handleSend}
          disabled={isLoading || isSending || !inputText.trim()}
        >
          {isSending ? '…' : 'Send'}
        </button>
      </div>
    </div>
  );
}