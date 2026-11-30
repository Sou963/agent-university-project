import { ENDPOINTS, request } from "./api";
import { USE_MOCK_DATA } from "../utils/constants";
import { demoUser, mockResponse } from "./mockData";

export const authService = {
  async register(payload) {
    if (USE_MOCK_DATA) {
      return mockResponse({
        token: "demo-token",
        user: { ...demoUser, name: payload.name, email: payload.email, demo: true },
      });
    }
    return request("post", ENDPOINTS.auth.register, { data: payload });
  },

  async login(payload) {
    if (USE_MOCK_DATA) {
      return mockResponse({
        token: "demo-token",
        user: { ...demoUser, email: payload.email, demo: true },
      });
    }
    return request("post", ENDPOINTS.auth.login, { data: payload });
  },

  async logout() {
    if (USE_MOCK_DATA) return mockResponse({ ok: true }, 150);
    return request("post", ENDPOINTS.auth.logout);
  },

  async me() {
    if (USE_MOCK_DATA) return mockResponse(demoUser, 150);
    return request("get", ENDPOINTS.auth.me);
  },

  async updateProfile(payload) {
    if (USE_MOCK_DATA) return mockResponse({ ...demoUser, ...payload, demo: true });
    return request("patch", ENDPOINTS.auth.profile, { data: payload });
  },

  async changePassword(payload) {
    if (USE_MOCK_DATA) return mockResponse({ ok: true });
    return request("post", ENDPOINTS.auth.password, { data: payload });
  },
};
