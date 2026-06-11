import axios from 'axios';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { getActiveToken } from './utils/auth';

const BASE_URL = 'http://localhost:8080/api';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = getActiveToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      sessionStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ───────────────────────────────────────────────────────────────────
export const loginUser    = (data) => api.post('/auth/login', data);
export const registerUser = (data) => api.post('/auth/register', data);
export const registerLawyer = (data) => api.post('/auth/register/lawyer', data);
export const logoutUser   = () => { sessionStorage.clear(); window.location.href = '/login'; };

// ── Lawyers ────────────────────────────────────────────────────────────────
export const getAllLawyers  = () => api.get('/lawyers');
export const getLawyerById  = (id) => api.get(`/lawyers/${id}`);

// Uses JWT — no userId needed in URL
export const getLawyerStatus = () => api.get('/lawyers/me');

// By userId explicitly (admin use)
export const getLawyerStatusByUserId = (userId) => api.get(`/lawyers/user/${userId}/status`);

export const getRecommendedLawyers = (specialization) =>
  api.get('/lawyers', { params: specialization ? { specialization } : {} });
export const updateLawyer = (id, data) => api.put(`/lawyers/${id}`, data);

// ── Conversations & Chat ───────────────────────────────────────────────────
export const createConversation      = (data) => api.post('/conversations', data);
export const getConversationsForClient = ()   => api.get('/conversations');
export const getConversationsForLawyer = ()   => api.get('/conversations');
export const getConversationById     = (id)   => api.get(`/conversations/${id}`);
export const getConversationMessages = (conversationId) =>
  api.get(`/conversations/${conversationId}/messages`);

// Fixed: backend expects SendMessageRequest { conversationId, messageText, messageType }
export const postConversationMessage = (data) => api.post('/messages', data);
export const sendMessage             = (data) => api.post('/messages', data);

// ── Cases ──────────────────────────────────────────────────────────────────
export const getMyCases       = ()             => api.get('/cases/my');
export const getCaseById      = (id)           => api.get(`/cases/${id}`);
export const getCaseRecommendations = (id)     => api.get(`/cases/${id}/recommendations`);
export const createCase       = (data)         => api.post('/cases', data);
export const submitCase       = (data)         => api.post('/cases', data);
export const updateCaseStatus = (id, status)   => api.put(`/cases/${id}/status`, { status });
export const addCaseHistory   = (data)         => api.post('/cases/history', data);

// ── File Upload ────────────────────────────────────────────────────────────
export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const downloadFile = (fileUrl) => `http://localhost:8080${fileUrl}`;
export const getFileUrl   = (fileUrl) => `http://localhost:8080${fileUrl}`;

// ── Admin ──────────────────────────────────────────────────────────────────
export const getAdminDashboard    = ()    => api.get('/admin/dashboard');
export const getAccountabilityData = ()   => api.get('/admin/accountability');
export const getAuditLogs         = ()    => api.get('/admin/audit-logs');
export const getAdminLawyers      = ()    => api.get('/admin/lawyers');
export const getPendingLawyers    = ()    => api.get('/admin/lawyers?pending=true');
export const approveLawyer        = (id)  => api.put(`/admin/lawyers/${id}/approve`);
export const rejectLawyer         = (id)  => api.put(`/admin/lawyers/${id}/suspend`);
export const suspendLawyer        = (id)  => api.put(`/admin/lawyers/${id}/suspend`);
export const reactivateLawyer     = (id)  => api.put(`/admin/lawyers/${id}/reactivate`);
export const getAllClients         = ()    => api.get('/admin/clients');
export const suspendClient        = (id)  => api.put(`/admin/clients/${id}/suspend`);
export const reactivateClient     = (id)  => api.put(`/admin/clients/${id}/reactivate`);
export const getAllCases           = ()    => api.get('/admin/cases');
export const getCasesByStatus     = (s)   => api.get(`/admin/cases?status=${s}`);

// ── WebSocket ──────────────────────────────────────────────────────────────
let stompClient = null;

export const connectWebSocket = (conversationId, onMessage) => {
  const socket = new SockJS('http://localhost:8080/ws');
  stompClient = new Client({
    webSocketFactory: () => socket,
    onConnect: () => {
      stompClient.subscribe(`/topic/conversation/${conversationId}`, (frame) => {
        onMessage(JSON.parse(frame.body));
      });
    },
    reconnectDelay: 3000,
  });
  stompClient.activate();
  return stompClient;
};

export const disconnectWebSocket = () => {
  if (stompClient && stompClient.active) {
    stompClient.deactivate();
    stompClient = null;
  }
};

export const sendWebSocketMessage = (data) => {
  if (stompClient && stompClient.active) {
    stompClient.publish({ destination: '/app/chat.send', body: JSON.stringify(data) });
  }
};

export default api;