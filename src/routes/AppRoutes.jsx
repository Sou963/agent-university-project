import React from "react";
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";
import MainLayout from "../components/layout/MainLayout";
import AdminLayout from "../components/layout/AdminLayout";
import { useAuth } from "../hooks/useAuth";
import FullPageLoader from "../components/common/FullPageLoader";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ChatPage from "../pages/ChatPage";
import HistoryPage from "../pages/HistoryPage";
import MemoryPage from "../pages/MemoryPage";
import DocumentsPage from "../pages/DocumentsPage";
import SettingsPage from "../pages/SettingsPage";
import ProfilePage from "../pages/ProfilePage";
import NotFound from "../pages/NotFound";
import AdminDashboard from "../pages/admin/AdminDashboard";
import UsersPage from "../pages/admin/UsersPage";
import ModelsPage from "../pages/admin/ModelsPage";
import AdminDocuments from "../pages/admin/AdminDocuments";
import AnalyticsPage from "../pages/admin/AnalyticsPage";
import SystemPromptPage from "../pages/admin/SystemPromptPage";

function PublicOnlyRoute() {
  const { isAuthenticated, isBootstrapping } = useAuth();
  if (isBootstrapping) return <FullPageLoader />;
  if (isAuthenticated) return <Navigate to="/chat" replace />;
  return <Outlet />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route index element={<Navigate to="/chat" replace />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/memory" element={<MemoryPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="models" element={<ModelsPage />} />
            <Route path="documents" element={<AdminDocuments />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="system-prompt" element={<SystemPromptPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
