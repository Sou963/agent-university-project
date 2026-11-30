import { ENDPOINTS, createSocket, request } from "./api";
import { USE_MOCK_DATA } from "../utils/constants";
import { mockResponse } from "./mockData";
import { sleep, uid } from "../utils/helpers";

export const voiceService = {
  /** The backend owns the Gemini Live / provider connection and credentials. */
  async createSession({ language = "en", model } = {}) {
    if (USE_MOCK_DATA) {
      return mockResponse({ sessionId: uid("voice"), language, model, demo: true }, 200);
    }
    return request("post", ENDPOINTS.voice.session, { data: { language, model } });
  },

  async endSession(sessionId) {
    if (USE_MOCK_DATA) return mockResponse({ ok: true }, 120);
    return request("post", ENDPOINTS.voice.end(sessionId));
  },

  /** Sends recorded audio to the backend for transcription. */
  async transcribe({ sessionId, blob, language = "en" }) {
    if (USE_MOCK_DATA) {
      await sleep(700);
      return {
        text: "Could you summarise the main ideas of my lecture notes?",
        language,
        demo: true,
      };
    }
    const formData = new FormData();
    formData.append("audio", blob, "recording.webm");
    formData.append("sessionId", sessionId);
    formData.append("language", language);
    const { api } = await import("./api");
    const response = await api.post(ENDPOINTS.voice.transcribe, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  async synthesize({ sessionId, text, language = "en" }) {
    if (USE_MOCK_DATA) return mockResponse({ audioUrl: null, demo: true }, 200);
    return request("post", ENDPOINTS.voice.synthesize, {
      data: { sessionId, text, language },
    });
  },

  /** Optional realtime socket for future backend streaming support. */
  connectRealtime() {
    return createSocket();
  },
};
