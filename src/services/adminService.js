import { ENDPOINTS, request } from "./api";
import { USE_MOCK_DATA } from "../utils/constants";
import {
  demoAdminSettings,
  demoDashboard,
  demoDocuments,
  demoUsers,
  AI_MODELS,
  mockResponse,
} from "./mockData";

let users = [...demoUsers];
let models = [...AI_MODELS];
let settings = { ...demoAdminSettings };
let adminDocuments = [...demoDocuments];

export const adminService = {
  async getDashboard() {
    if (USE_MOCK_DATA) return mockResponse(demoDashboard);
    return request("get", ENDPOINTS.admin.dashboard);
  },

  async getUsers() {
    if (USE_MOCK_DATA) return mockResponse(users);
    return request("get", ENDPOINTS.admin.users);
  },

  async updateUser(id, payload) {
    if (USE_MOCK_DATA) {
      users = users.map((user) => (user.id === id ? { ...user, ...payload } : user));
      return mockResponse(users.find((user) => user.id === id), 200);
    }
    return request("patch", ENDPOINTS.admin.user(id), { data: payload });
  },

  async deleteUser(id) {
    if (USE_MOCK_DATA) {
      users = users.filter((user) => user.id !== id);
      return mockResponse({ ok: true }, 180);
    }
    return request("delete", ENDPOINTS.admin.user(id));
  },

  async getModels() {
    if (USE_MOCK_DATA) return mockResponse(models);
    return request("get", ENDPOINTS.admin.models);
  },

  async updateModel(id, payload) {
    if (USE_MOCK_DATA) {
      models = models.map((model) =>
        model.id === id ? { ...model, ...payload } : model
      );
      return mockResponse(models.find((model) => model.id === id), 180);
    }
    return request("patch", ENDPOINTS.admin.model(id), { data: payload });
  },

  async getDocuments() {
    if (USE_MOCK_DATA) return mockResponse(adminDocuments);
    return request("get", ENDPOINTS.admin.documents);
  },

  async createKnowledge(payload) {
    if (USE_MOCK_DATA) {
      const document = {
        id: `knowledge-${Date.now()}`,
        name: payload.title,
        size: new Blob([payload.content]).size,
        type: "text/plain",
        status: "ready",
        pages: null,
        chunks: Math.max(1, Math.ceil(payload.content.length / 900)),
        uploadedAt: new Date().toISOString(),
        ownerName: "University",
        ownerEmail: "",
        source: "university",
        sourceUrl: payload.sourceUrl || "",
      };
      adminDocuments = [document, ...adminDocuments];
      return mockResponse(document, 180);
    }
    return request("post", ENDPOINTS.admin.knowledge, { data: payload });
  },

  async deleteDocument(id) {
    if (USE_MOCK_DATA) {
      adminDocuments = adminDocuments.filter((document) => document.id !== id);
      return mockResponse({ ok: true }, 180);
    }
    return request("delete", ENDPOINTS.admin.document(id));
  },

  async getSettings() {
    if (USE_MOCK_DATA) return mockResponse(settings);
    return request("get", ENDPOINTS.admin.settings);
  },

  async updateSettings(payload) {
    if (USE_MOCK_DATA) {
      settings = { ...settings, ...payload };
      return mockResponse(settings, 250);
    }
    return request("put", ENDPOINTS.admin.settings, { data: payload });
  },

  async getAnalytics(range = "7d") {
    if (USE_MOCK_DATA) return mockResponse({ ...demoDashboard, range, demo: true });
    return request("get", ENDPOINTS.admin.analytics, { params: { range } });
  },
};
