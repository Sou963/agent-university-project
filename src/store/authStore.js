import { create } from "zustand";
import { authService } from "../services/authService";
import { storage } from "../utils/storage";
import { toErrorMessage } from "../utils/helpers";

export const useAuthStore = create((set, get) => ({
  user: storage.getUser(),
  token: storage.getToken(),
  isAuthenticated: Boolean(storage.getToken()),
  isBootstrapping: true,
  loading: false,
  error: null,

  setUser: (user) => {
    storage.setUser(user);
    set({ user, isAuthenticated: true, error: null });
  },

  clearSession: () => {
    storage.clearSession();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
  },

  bootstrap: async () => {
    if (!storage.getToken()) {
      set({ isBootstrapping: false });
      return;
    }
    set({ isBootstrapping: true });
    try {
      const user = await authService.me();
      storage.setUser(user);
      set({ user, isAuthenticated: true });
    } catch {
      get().clearSession();
    } finally {
      set({ isBootstrapping: false });
    }
  },

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const { token, user } = await authService.login(credentials);
      storage.setToken(token);
      storage.setUser(user);
      set({ token, user, isAuthenticated: true, loading: false });
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Invalid email or password.");
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  register: async (payload) => {
    set({ loading: true, error: null });
    try {
      const { token, user } = await authService.register(payload);
      storage.setToken(token);
      storage.setUser(user);
      set({ token, user, isAuthenticated: true, loading: false });
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Could not create your account.");
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } catch {
      // Always clear locally, even when the network is unavailable.
    }
    get().clearSession();
  },

  updateProfile: async (payload) => {
    set({ loading: true, error: null });
    try {
      const user = await authService.updateProfile(payload);
      storage.setUser(user);
      set({ user, loading: false });
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Could not save your profile.");
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },

  changePassword: async (payload) => {
    set({ loading: true, error: null });
    try {
      await authService.changePassword(payload);
      set({ loading: false });
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Could not change your password.");
      set({ error: message, loading: false });
      return { success: false, error: message };
    }
  },
}));
