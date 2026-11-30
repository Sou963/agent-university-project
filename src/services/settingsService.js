import { ENDPOINTS, request } from "./api";
import { DEFAULT_PERSONALITY, USE_MOCK_DATA } from "../utils/constants";
import { mockResponse } from "./mockData";

let savedPersonality = { ...DEFAULT_PERSONALITY };

export const settingsService = {
  async getPersonality() {
    if (USE_MOCK_DATA) return mockResponse(savedPersonality, 150);
    return request("get", ENDPOINTS.settings.personality);
  },

  async savePersonality(payload) {
    if (USE_MOCK_DATA) {
      savedPersonality = { ...savedPersonality, ...payload };
      return mockResponse(savedPersonality, 250);
    }
    return request("put", ENDPOINTS.settings.personality, { data: payload });
  },
};
