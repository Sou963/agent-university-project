import { safeJsonParse } from "./helpers";

const TOKEN_KEY = "ai-session-token";
const USER_KEY = "ai-session-user";

// Only non-secret session data is stored. Passwords and provider keys are
// never written to browser storage.
export const storage = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  setToken: (token) =>
    token
      ? localStorage.setItem(TOKEN_KEY, token)
      : localStorage.removeItem(TOKEN_KEY),
  clearToken: () => localStorage.removeItem(TOKEN_KEY),
  getUser: () => safeJsonParse(localStorage.getItem(USER_KEY)),
  setUser: (user) =>
    user
      ? localStorage.setItem(USER_KEY, JSON.stringify(user))
      : localStorage.removeItem(USER_KEY),
  clearUser: () => localStorage.removeItem(USER_KEY),
  clearSession: () => {
    storage.clearToken();
    storage.clearUser();
  },
};
