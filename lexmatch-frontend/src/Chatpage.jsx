import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  getConversationById, sendMessage, uploadFile, getFileUrl,
  connectWebSocket, disconnectWebSocket
} from './api';
import { getActiveUser } from './utils/auth';
import './styles/chat.css';

function Chatpage() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const user = getActiveUser() || {};

  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => { loadConversation(); }, [conversationId]);

  useEffect(() => {
    const client = connectWebSocket(conversationId, (newMessage) => {
      setMessages(prev => {
        if (prev.find(m => m.id === newMessage.id)) return prev;
        return [...prev, newMessage];
      });
    });
    return () => disconnectWebSocket();
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadConversation = async () => {
    try {
      const res = await getConversationById(conversationId);
      setConversation(res.data);
      setMessages(res.data.messages || []);
    } catch { setError('Failed to load conversation.'); }
  };

  const handleSend = async () => {
    if (!text.trim()) return;
    setSending(true);
    try {
      await sendMessage({
        conversationId: parseInt(conversationId),
        messageText: text.trim(),
        messageType: 'TEXT',
      });
      setText('');
    } catch { setError('Failed to send message.'); }
    finally { setSending(false); }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const uploadRes = await uploadFile(file);
      const { fileUrl, fileName, fileType } = uploadRes.data;
      await sendMessage({
        conversationId: parseInt(conversationId),
        messageText: `📎 ${fileName}`,
        messageType: fileType,
        fileUrl, fileName, fileType,
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload file.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = (msg) => {
    const isOwn = msg.senderId === user.userId;
    return (
      <div key={msg.id} className={`message-wrapper ${isOwn ? 'own' : 'other'}`}>
        {!isOwn && <div className="sender-name">{msg.senderName}</div>}
        <div className={`message-bubble ${isOwn ? 'bubble-own' : 'bubble-other'}`}>
          {msg.messageType === 'IMAGE' && msg.fileUrl ? (
            <div className="file-message">
              <img src={getFileUrl(msg.fileUrl)} alt={msg.fileName} className="chat-image" />
              <span className="file-name">{msg.fileName}</span>
            </div>
          ) : msg.messageType === 'PDF' && msg.fileUrl ? (
            <div className="file-message">
              <a href={getFileUrl(msg.fileUrl)} target="_blank" rel="noreferrer" className="pdf-link">
                📄 {msg.fileName}
              </a>
            </div>
          ) : (
            <span className="message-text">{msg.messageText}</span>
          )}
          <span className="message-time">{formatTime(msg.createdAt)}</span>
        </div>
      </div>
    );
  };

  const otherName = conversation
    ? (user.role === 'LAWYER' ? conversation.clientName : conversation.lawyerName)
    : 'Loading...';

  return (
    <div className="chat-page">
      <div className="chat-header">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <div className="chat-header-info">
          <div className="chat-avatar">{otherName?.charAt(0) || '?'}</div>
          <div>
            <h3>{otherName}</h3>
            {conversation && <span className="case-title">{conversation.caseTitle}</span>}
          </div>
        </div>
        <div className={`status-badge status-${conversation?.status?.toLowerCase()}`}>
          {conversation?.status}
        </div>
      </div>

      <div className="chat-messages">
        {error && <div className="chat-error">{error}</div>}
        {messages.length === 0
          ? <div className="empty-chat"><p>No messages yet. Start the conversation!</p></div>
          : messages.map(renderMessage)
        }
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <input
          type="file" ref={fileInputRef} accept=".pdf,.jpg,.jpeg,.png"
          style={{ display: 'none' }} onChange={handleFileUpload}
        />
        <button className="attach-btn" onClick={() => fileInputRef.current?.click()}
          disabled={uploading} title="Attach file">
          {uploading ? '⏳' : '📎'}
        </button>
        <textarea
          className="message-input"
          placeholder="Type a message... (Enter to send)"
          value={text} onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown} rows="1"
        />
        <button className="send-btn" onClick={handleSend} disabled={sending || !text.trim()}>
          {sending ? '...' : '➤'}
        </button>
      </div>
    </div>
  );
}

export default Chatpage;