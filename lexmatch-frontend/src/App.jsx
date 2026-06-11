import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isLoggedIn, getUser } from './utils/auth';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Client
import ClientDashboard from './pages/client/ClientDashboard';
import Chats from './pages/client/Chats';
import MyCases from './pages/client/MyCases';
import Recommendations from './pages/client/Recommendations';
import SubmitCase from './pages/client/SubmitCase';

// Lawyer
import LawyerDashboard from './pages/lawyer/LawyerDashboard';
import Requests from './pages/lawyer/Requests';
import ApprovalStatus from './pages/lawyer/ApprovalStatus';
import LawyerProfile from './pages/lawyer/LawyerProfile';
import CaseHistoryForm from './pages/lawyer/CaseHistoryForm';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminAccountabilityPage from './pages/admin/AdminAccountabilityPage';
import AdminAuditPage from './pages/admin/AdminAuditPage';
import AdminCasesPage from './pages/admin/AdminCasesPage';
import AdminClientsPage from './pages/admin/AdminClientsPage';
import AllLawyers from './pages/admin/AllLawyers';
import PendingLawyers from './pages/admin/PendingLawyers';

// Shared
import Layout from './components/Layout';
import LawyerRegisterPage from './LawyerRegisterPage';
import Chatpage from './Chatpage';

import './App.css';

// ── Role-specific protected routes ────────────────────────────────────────
// Each checks ONLY its own role's session key.
// ClientRoute checks client_token — unaffected by lawyer/admin sessions.
// LawyerRoute checks lawyer_token — unaffected by client/admin sessions.
// AdminRoute  checks admin_token  — unaffected by client/lawyer sessions.

const ClientRoute = ({ children }) => {
  if (!isLoggedIn('CLIENT')) return <Navigate to="/login" replace />;
  return children;
};

const LawyerRoute = ({ children }) => {
  if (!isLoggedIn('LAWYER')) return <Navigate to="/login" replace />;
  return children;
};

// ApprovalRoute: lawyer is logged in (approved or not)
const LawyerAnyRoute = ({ children }) => {
  if (!isLoggedIn('LAWYER')) return <Navigate to="/login" replace />;
  return children;
};

const AdminRoute = ({ children }) => {
  if (!isLoggedIn('ADMIN')) return <Navigate to="/login" replace />;
  return children;
};

// Shared: CLIENT or LAWYER (for chat)
const SharedRoute = ({ children }) => {
  if (!isLoggedIn('CLIENT') && !isLoggedIn('LAWYER')) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <Router>
      <Routes>

        {/* Public */}
        <Route path="/login"            element={<Login />} />
        <Route path="/register"         element={<Register />} />
        <Route path="/register/lawyer"  element={<LawyerRegisterPage />} />
        <Route path="/"                 element={<Navigate to="/login" replace />} />

        {/* Client Routes */}
        <Route path="/dashboard" element={
          <ClientRoute><Layout><ClientDashboard /></Layout></ClientRoute>
        } />
        <Route path="/chats" element={
          <ClientRoute><Layout><Chats /></Layout></ClientRoute>
        } />
        <Route path="/my-cases" element={
          <ClientRoute><Layout><MyCases /></Layout></ClientRoute>
        } />
        <Route path="/recommendations" element={
          <ClientRoute><Layout><Recommendations /></Layout></ClientRoute>
        } />
        <Route path="/submit-case" element={
          <ClientRoute><Layout><SubmitCase /></Layout></ClientRoute>
        } />

        {/* Lawyer Routes */}
        <Route path="/lawyer/dashboard" element={
          <LawyerRoute><Layout><LawyerDashboard /></Layout></LawyerRoute>
        } />
        <Route path="/lawyer/requests" element={
          <LawyerRoute><Layout><Requests /></Layout></LawyerRoute>
        } />
        <Route path="/lawyer/approval" element={
          <LawyerAnyRoute><ApprovalStatus /></LawyerAnyRoute>
        } />
        <Route path="/lawyer/profile" element={
          <LawyerRoute><Layout><LawyerProfile /></Layout></LawyerRoute>
        } />
        <Route path="/lawyer/case-history" element={
          <LawyerRoute><Layout><CaseHistoryForm /></Layout></LawyerRoute>
        } />

        {/* Shared Chat */}
        <Route path="/chat/:conversationId" element={
          <SharedRoute><Chatpage /></SharedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <AdminRoute><AdminDashboard /></AdminRoute>
        } />
        <Route path="/admin/accountability" element={
          <AdminRoute><AdminAccountabilityPage /></AdminRoute>
        } />
        <Route path="/admin/audit" element={
          <AdminRoute><AdminAuditPage /></AdminRoute>
        } />
        <Route path="/admin/cases" element={
          <AdminRoute><AdminCasesPage /></AdminRoute>
        } />
        <Route path="/admin/clients" element={
          <AdminRoute><AdminClientsPage /></AdminRoute>
        } />
        <Route path="/admin/lawyers" element={
          <AdminRoute><AllLawyers /></AdminRoute>
        } />
        <Route path="/admin/lawyers/pending" element={
          <AdminRoute><PendingLawyers /></AdminRoute>
        } />

      </Routes>
    </Router>
  );
}

export default App;