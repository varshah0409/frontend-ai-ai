import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import AuthLayout from './components/layout/AuthLayout'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import DashboardPage from './pages/app/DashboardPage'
import MeetingsPage from './pages/app/MeetingsPage'
import MeetingDetailPage from './pages/app/MeetingDetailPage'
import LiveMeetingPage from './pages/app/LiveMeetingPage'
import DocumentsPage from './pages/app/DocumentsPage'
import DocumentDetailPage from './pages/app/DocumentDetailPage'
import CopilotPage from './pages/app/CopilotPage'
import MemoryPage from './pages/app/MemoryPage'
import AnalyticsPage from './pages/app/AnalyticsPage'
import NotificationsPage from './pages/app/NotificationsPage'
import IntegrationsPage from './pages/app/IntegrationsPage'
import SettingsPage from './pages/app/SettingsPage'
import AdminPage from './pages/app/AdminPage'
import ProfilePage from './pages/app/ProfilePage'
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/meetings" element={<MeetingsPage />} />
        <Route path="/meetings/:id" element={<MeetingDetailPage />} />
        <Route path="/meetings/live" element={<LiveMeetingPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/documents/:id" element={<DocumentDetailPage />} />
        <Route path="/copilot" element={<CopilotPage />} />
        <Route path="/memory" element={<MemoryPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
