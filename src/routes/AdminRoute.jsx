import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import FullPageLoader from "../components/common/FullPageLoader";

export default function AdminRoute() {
  const { isAuthenticated, isBootstrapping, isAdmin } = useAuth();

  if (isBootstrapping) return <FullPageLoader label="Checking permissions" />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  // The backend must still enforce this on every /admin API call.
  if (!isAdmin) return <Navigate to="/chat" replace />;

  return <Outlet />;
}
