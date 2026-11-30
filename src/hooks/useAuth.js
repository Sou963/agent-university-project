import { useAuthStore } from "../store/authStore";

export function useAuth() {
  const store = useAuthStore();
  return {
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isBootstrapping: store.isBootstrapping,
    isLoading: store.loading,
    error: store.error,
    isAdmin:
      store.user?.role === "admin" || store.user?.role === "moderator",
    login: store.login,
    register: store.register,
    logout: store.logout,
    updateProfile: store.updateProfile,
    changePassword: store.changePassword,
    clearSession: store.clearSession,
  };
}

export default useAuth;
