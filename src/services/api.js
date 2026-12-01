import axios from "axios";
import { io } from "socket.io-client";
import { API_BASE_URL, SOCKET_URL } from "../utils/constants";
import { storage } from "../utils/storage";
import { toErrorMessage } from "../utils/helpers";

/**
 * Every endpoint lives here. Change a single value if your backend differs.
 * Placeholders are functions so ids never get scattered through components.
 */
export const ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
    profile: "/auth/me",
    password: "/auth/password",
  },
  chat: {
    root: "/chat",
    history: "/chat/history",
    models: "/chat/models",
    stream: "/chat/stream",
    conversation: (id) => `/chat/${id}`,
    rename: (id) => `/chat/${id}/rename`,
    regenerate: (id) => `/chat/${id}/regenerate`,
  },
  memory: {
    root: "/memory",
    item: (id) => `/memory/${id}`,
    toggle: (id) => `/memory/${id}/toggle`,
    suggestions: "/memory/suggestions",
    approve: (id) => `/memory/suggestions/${id}/approve`,
    reject: (id) => `/memory/suggestions/${id}/reject`,
    settings: "/memory/settings",
  },
  documents: {
    root: "/documents",
    upload: "/documents/upload",
    item: (id) => `/documents/${id}`,
    ask: (id) => `/documents/${id}/ask`,
  },
  voice: {
    session: "/voice/session",
    end: (id) => `/voice/session/${id}/end`,
    transcribe: "/voice/transcribe",
    synthesize: "/voice/synthesize",
  },
  settings: {
    personality: "/settings/personality",
  },
  admin: {
    dashboard: "/admin/dashboard",
    users: "/admin/users",
    user: (id) => `/admin/users/${id}`,
    models: "/admin/models",
    model: (id) => `/admin/models/${id}`,
    settings: "/admin/settings",
    analytics: "/admin/analytics",
    documents: "/admin/documents",
    document: (id) => `/admin/documents/${id}`,
    knowledge: "/admin/knowledge",
  },
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // One place handles expired sessions; stores/components listen for this.
    if (error.response?.status === 401) {
      storage.clearSession();
      window.dispatchEvent(new CustomEvent("ai:unauthorized"));
    }
    error.userMessage = toErrorMessage(
      error,
      "We could not reach the server. Please try again."
    );
    return Promise.reject(error);
  }
);

/** Thin wrapper that returns only the response body. */
export async function request(method, url, options = {}) {
  const { data, params, signal, headers } = options;
  const response = await api.request({
    method,
    url,
    data,
    params,
    signal,
    headers,
  });
  return response.data;
}

export async function uploadFile(url, file, onProgress, fieldName = "file") {
  const formData = new FormData();
  formData.append(fieldName, file);
  const response = await api.post(url, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (event) => {
      if (!onProgress || !event.total) return;
      onProgress(Math.min(100, Math.round((event.loaded * 100) / event.total)));
    },
  });
  return response.data;
}

/**
 * Streaming chat over fetch/SSE. Falls back to the caller's non-streaming path
 * when the backend does not support streaming (caller catches the error).
 */
export async function streamChat(payload, onToken, signal) {
  const response = await fetch(`${API_BASE_URL}${ENDPOINTS.chat.stream}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Authorization: storage.getToken() ? `Bearer ${storage.getToken()}` : "",
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok || !response.body) {
    const error = new Error(`Streaming failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const result = { sources: [] };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const raw = trimmed.startsWith("data:") ? trimmed.slice(5).trim() : trimmed;
      if (raw === "[DONE]") return result;

      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        onToken(raw);
        continue;
      }

      if (parsed.error) {
        const error = new Error(parsed.error);
        error.isStreamError = true;
        throw error;
      }
      if (Array.isArray(parsed.sources)) result.sources = parsed.sources;
      const token =
        parsed.token ??
        parsed.delta ??
        parsed.content ??
        parsed.choices?.[0]?.delta?.content ??
        "";
      if (token) onToken(String(token));
    }
  }
  if (buffer.trim()) onToken(buffer.trim());
  return result;
}

export function createSocket() {
  return io(SOCKET_URL, {
    autoConnect: false,
    auth: { token: storage.getToken() },
    transports: ["websocket", "polling"],
  });
}

export { api };
export default api;
