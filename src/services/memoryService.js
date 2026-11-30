import { ENDPOINTS, request } from "./api";
import { USE_MOCK_DATA } from "../utils/constants";
import { demoMemories, demoSuggestions, mockResponse } from "./mockData";
import { uid } from "../utils/helpers";

let memories = [...demoMemories];
let suggestions = [...demoSuggestions];
let memoryEnabled = true;

export const memoryService = {
  async listMemories() {
    if (USE_MOCK_DATA) return mockResponse(memories);
    return request("get", ENDPOINTS.memory.root);
  },

  async createMemory(payload) {
    if (USE_MOCK_DATA) {
      const memory = {
        id: uid("mem"),
        ...payload,
        enabled: true,
        source: "manual",
        createdAt: new Date().toISOString(),
        demo: true,
      };
      memories = [memory, ...memories];
      return mockResponse(memory, 200);
    }
    return request("post", ENDPOINTS.memory.root, { data: payload });
  },

  async updateMemory(id, payload) {
    if (USE_MOCK_DATA) {
      memories = memories.map((memory) =>
        memory.id === id ? { ...memory, ...payload } : memory
      );
      return mockResponse(memories.find((memory) => memory.id === id), 200);
    }
    return request("patch", ENDPOINTS.memory.item(id), { data: payload });
  },

  async deleteMemory(id) {
    if (USE_MOCK_DATA) {
      memories = memories.filter((memory) => memory.id !== id);
      return mockResponse({ ok: true }, 180);
    }
    return request("delete", ENDPOINTS.memory.item(id));
  },

  async toggleMemory(id, enabled) {
    if (USE_MOCK_DATA) {
      memories = memories.map((memory) =>
        memory.id === id ? { ...memory, enabled } : memory
      );
      return mockResponse({ id, enabled }, 150);
    }
    return request("patch", ENDPOINTS.memory.toggle(id), { data: { enabled } });
  },

  async setGlobalEnabled(enabled) {
    if (USE_MOCK_DATA) {
      memoryEnabled = enabled;
      return mockResponse({ enabled }, 150);
    }
    return request("patch", ENDPOINTS.memory.settings, { data: { enabled } });
  },

  async getGlobalEnabled() {
    if (USE_MOCK_DATA) return mockResponse({ enabled: memoryEnabled }, 100);
    return request("get", ENDPOINTS.memory.settings);
  },

  async listSuggestions() {
    if (USE_MOCK_DATA) return mockResponse(suggestions);
    return request("get", ENDPOINTS.memory.suggestions);
  },

  async approveSuggestion(id) {
    if (USE_MOCK_DATA) {
      const suggestion = suggestions.find((item) => item.id === id);
      if (suggestion) {
        memories = [
          {
            id: uid("mem"),
            content: suggestion.content,
            category: suggestion.category,
            enabled: true,
            source: "ai",
            createdAt: new Date().toISOString(),
            demo: true,
          },
          ...memories,
        ];
        suggestions = suggestions.filter((item) => item.id !== id);
      }
      return mockResponse({ ok: true }, 200);
    }
    return request("post", ENDPOINTS.memory.approve(id));
  },

  async rejectSuggestion(id) {
    if (USE_MOCK_DATA) {
      suggestions = suggestions.filter((item) => item.id !== id);
      return mockResponse({ ok: true }, 180);
    }
    return request("post", ENDPOINTS.memory.reject(id));
  },
};
