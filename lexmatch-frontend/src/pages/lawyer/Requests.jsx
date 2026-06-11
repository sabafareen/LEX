import React, { useState, useEffect, useRef } from 'react';
import { getConversationsForLawyer, getConversationMessages, postConversationMessage, uploadFile, getFileUrl } from '../../api';
import { getUser } from '../../utils/auth';

export default function Requests() {
  const user     = getUser('LAWYER') || {};
  const userId   = user.userId;

  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text,     setText]     = useState('');
  const [loading,  setLoading]  = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewFile, setPreviewFile] = useState(null); // { url, name, type }
  const fileInputRef              = useRef(null);

  useEffect(() => {
    if (!userId) return;
    getConversationsForLawyer(userId).then(r => setConversations(r.data)).catch(console.error);
  }, [userId]);

  const openConversation = (conv) => {
    setSelected(conv);
    getConversationMessages(conv.id).then(r => setMessages(r.data)).catch(console.error);
  };

  useEffect(() => {
    if (!selected) return;
    const interval = setInterval(() => {
      getConversationMessages(selected.id).then(r => setMessages(r.data)).catch(console.error);
    }, 3000);
    return () => clearInterval(interval);
  }, [selected]);

  const sendMessage = async () => {
    if (!text.trim() || !selected || loading) return;
    try {
      setLoading(true);
      await postConversationMessage({ conversationId: selected.id, messageText: text.trim(), messageType: 'TEXT' });
      setMessages(prev => [...prev, {
        senderId: userId,
        senderName: user.name,
        messageText: text.trim(),
        messageType: 'TEXT',
        createdAt: new Date().toISOString()
      }]);
      setText('');
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !selected) return;
    setUploading(true);
    try {
      const uploadRes = await uploadFile(file);
      const { fileUrl, fileName, fileType } = uploadRes.data;
      
      const newMsgRes = await postConversationMessage({
        conversationId: selected.id,
        messageText: `📎 ${fileName}`,
        messageType: fileType,
        fileUrl,
        fileName,
        fileType
      });

      setMessages(prev => [...prev, {
        id:          newMsgRes.data?.id,
        senderId:    userId,
        senderName:  user.name,
        messageText: `📎 ${fileName}`,
        messageType: fileType,
        fileUrl,
        fileName,
        fileType,
        createdAt:   new Date().toISOString()
      }]);
    } catch (err) {
      console.error('Upload failed:', err);
      alert(err.response?.data?.error || 'Failed to upload file.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handlePreview = (m) => {
    setPreviewFile({
      url: getFileUrl(m.fileUrl),
      name: m.fileName,
      type: m.messageType
    });
  };

  return (
    <div style={{ display: 'flex', height: '80vh', gap: 16, position: 'relative' }}>
      {/* Conversations List */}
      <div style={{
        width: 300,
        background: 'var(--card-bg)',
        borderRadius: 12,
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        <div style={{ padding: 16, borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Client Requests</h3>
          <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--ink3)' }}>{conversations.length} request(s)</p>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
          {conversations.length === 0 ? (
            <p style={{ padding: 20, textAlign: 'center', color: 'var(--ink3)', fontSize: 13 }}>No requests yet</p>
          ) : conversations.map(c => (
            <div
              key={c.id}
              onClick={() => openConversation(c)}
              style={{
                padding: 12,
                marginBottom: 6,
                borderRadius: 8,
                cursor: 'pointer',
                background: selected?.id === c.id ? 'var(--primary)' : 'var(--paper2)',
                color: selected?.id === c.id ? '#fff' : 'var(--ink)',
                border: '1px solid var(--border)'
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600 }}>#{c.id} — {c.clientName || `Client ${c.clientId}`}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>Status: {c.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div style={{
        flex: 1,
        background: 'var(--card-bg)',
        borderRadius: 12,
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-md)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {selected ? (
          <>
            <div style={{ padding: 16, borderBottom: '1px solid var(--border)', background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', color: '#fff' }}>
              <h3 style={{ margin: 0, fontSize: 16 }}>Chat with {selected.clientName || `Client ${selected.clientId}`}</h3>
              <p style={{ margin: '4px 0 0', fontSize: 12, opacity: 0.8 }}>Conversation #{selected.id}</p>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: 16, background: 'var(--paper)' }}>
              {messages.map((m, i) => (
                <div key={i} style={{ marginBottom: 12, textAlign: String(m.senderId) === String(userId) ? 'right' : 'left' }}>
                  <div style={{
                    display: 'inline-block',
                    background: String(m.senderId) === String(userId) ? 'var(--primary)' : 'var(--card-bg)',
                    color: String(m.senderId) === String(userId) ? '#fff' : 'var(--ink)',
                    border: String(m.senderId) === String(userId) ? 'none' : '1px solid var(--border)',
                    padding: '8px 14px',
                    borderRadius: 12,
                    maxWidth: '70%',
                    fontSize: 14
                  }}>
                    {m.messageType === 'IMAGE' && m.fileUrl ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <img src={getFileUrl(m.fileUrl)} alt={m.fileName} style={{ maxWidth: '100%', maxHeight: 180, borderRadius: 6, cursor: 'pointer' }} onClick={() => handlePreview(m)} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: 11, opacity: 0.8 }}>📎 {m.fileName}</span>
                          <a href={getFileUrl(m.fileUrl)} download target="_blank" rel="noreferrer" style={{ color: String(m.senderId) === String(userId) ? '#fff' : 'var(--info, #3B82F6)', fontSize: 12, textDecoration: 'none' }} title="Download">📥</a>
                        </div>
                      </div>
                    ) : (m.messageType === 'PDF' || m.messageType === 'FILE') && m.fileUrl ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <span onClick={() => handlePreview(m)} style={{ cursor: 'pointer', color: String(m.senderId) === String(userId) ? '#fff' : 'var(--info, #3B82F6)', fontWeight: '600', textDecoration: 'underline' }}>
                          📄 {m.fileName || 'View Document'}
                        </span>
                        <a href={getFileUrl(m.fileUrl)} download target="_blank" rel="noreferrer" style={{ color: String(m.senderId) === String(userId) ? '#fff' : 'var(--info, #3B82F6)', fontSize: 12, textDecoration: 'none' }} title="Download">📥</a>
                      </div>
                    ) : (
                      <span>{m.messageText || m.text}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>
                    {m.senderName || (String(m.senderId) === String(userId) ? 'You' : selected.clientName)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, padding: 12, borderTop: '1px solid var(--border)', background: 'var(--card-bg)', alignItems: 'center' }}>
              <input type="file" ref={fileInputRef} accept=".pdf,.jpg,.jpeg,.png" style={{ display: 'none' }} onChange={handleFileUpload} />
              <button className="btn" onClick={() => fileInputRef.current?.click()} disabled={uploading} style={{ borderRadius: '50%', width: 40, height: 40, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--paper2)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: 18 }}>
                {uploading ? '⏳' : '📎'}
              </button>
              <input
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  border: '1px solid var(--border)',
                  background: 'var(--paper)',
                  color: 'var(--ink)',
                  borderRadius: 24,
                  fontSize: 14,
                  outline: 'none'
                }}
              />
              <button className="btn btn-gold" onClick={sendMessage} disabled={loading || !text.trim()} style={{ borderRadius: 24, padding: '10px 24px' }}>
                {loading ? '...' : 'Send'}
              </button>
            </div>
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink3)' }}>
            <p>Select a request to start chatting</p>
          </div>
        )}
      </div>

      {/* File Preview Modal */}
      {previewFile && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', zIndex: 10000,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: 20
        }} onClick={() => setPreviewFile(null)}>
          <div style={{
            background: 'var(--card-bg)', borderRadius: 12,
            width: '90%', maxWidth: 900, height: '85vh',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
            boxShadow: 'var(--shadow-xl)'
          }} onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div style={{
              padding: '12px 20px', borderBottom: '1px solid var(--border)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: 'var(--paper2)'
            }}>
              <button className="btn btn-sm" onClick={() => setPreviewFile(null)} style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: '600' }}>
                ← Back to Chat
              </button>
              <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)', maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {previewFile.name}
              </span>
              <a href={previewFile.url} download target="_blank" rel="noreferrer" className="btn btn-sm btn-gold" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Download
              </a>
            </div>
            {/* Modal Content */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#222', overflow: 'hidden' }}>
              {previewFile.type === 'IMAGE' ? (
                <img src={previewFile.url} alt={previewFile.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              ) : (
                <iframe src={previewFile.url} title={previewFile.name} width="100%" height="100%" style={{ border: 'none' }} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}