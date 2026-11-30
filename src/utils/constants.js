// Static, non-secret frontend configuration. Model availability is ultimately
// controlled by the backend; this list is only the catalogue used by the UI.

export const API_BASE_URL =
  process.env.PARCEL_API_BASE_URL || "http://localhost:5000/api";

export const SOCKET_URL =
  process.env.PARCEL_SOCKET_URL ||
  API_BASE_URL.replace(/\/api\/?$/, "") ||
  "http://localhost:5000";

// Set PARCEL_USE_MOCK_DATA=true in .env to explore the UI with clearly labelled demo data.
export const USE_MOCK_DATA =
  String(process.env.PARCEL_USE_MOCK_DATA ?? "false").toLowerCase() === "true";

export const STORAGE_KEYS = {
  auth: "ai-session",
  settings: "ai-settings",
};

export const AI_MODELS = [
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    description: "Fast, efficient answers for everyday tasks.",
    contextWindow: "1M",
    enabled: true,
    badge: "Popular",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    description: "Advanced reasoning for complex problems.",
    contextWindow: "1M",
    enabled: true,
    badge: "Pro",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    description: "Versatile multimodal model.",
    contextWindow: "128K",
    enabled: true,
    badge: null,
  },
  {
    id: "gpt-4o-mini",
    name: "GPT-4o mini",
    provider: "OpenAI",
    description: "Quick and cost-effective.",
    contextWindow: "128K",
    enabled: true,
    badge: null,
  },
];

export const DEFAULT_MODEL_ID = AI_MODELS[0].id;

export const DEFAULT_PERSONALITY = {
  assistantName: "Nova",
  personality: "Helpful, thoughtful and concise.",
  systemInstructions:
    "You are Nova, a helpful and reliable AI assistant. Answer clearly, be honest about uncertainty, and format code with syntax highlighting.",
  language: "en",
  tone: "friendly",
  responseLength: "balanced",
  creativity: 0.6,
};

export const TONES = [
  { value: "friendly", label: "Friendly" },
  { value: "professional", label: "Professional" },
  { value: "concise", label: "Concise" },
  { value: "creative", label: "Creative" },
  { value: "academic", label: "Academic" },
];

export const RESPONSE_LENGTHS = [
  { value: "short", label: "Short" },
  { value: "balanced", label: "Balanced" },
  { value: "detailed", label: "Detailed" },
];

export const LANGUAGES = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "pt", label: "Português" },
  { value: "it", label: "Italiano" },
  { value: "ru", label: "Русский" },
  { value: "zh", label: "中文" },
  { value: "ja", label: "日本語" },
  { value: "ko", label: "한국어" },
  { value: "ar", label: "العربية" },
  { value: "hi", label: "हिन्दी" },
];

export const MEMORY_CATEGORIES = [
  { value: "personal", label: "Personal", color: "#8b5cf6" },
  { value: "preference", label: "Preference", color: "#3b82f6" },
  { value: "work", label: "Work", color: "#14b8a6" },
  { value: "study", label: "Study", color: "#f59e0b" },
  { value: "project", label: "Project", color: "#ec4899" },
  { value: "other", label: "Other", color: "#64748b" },
];

export const DOCUMENT_STATUSES = {
  processing: { label: "Processing", tone: "warning" },
  ready: { label: "Ready", tone: "success" },
  failed: { label: "Failed", tone: "danger" },
};

export const USER_ROLES = ["user", "admin"];

export const CHART_COLORS = [
  "#8b6cff",
  "#4f8cff",
  "#2fd39b",
  "#f5b74e",
  "#ff6b7d",
  "#22d3ee",
];

export const WELCOME_PROMPTS = [
  {
    icon: "code",
    title: "Write better code",
    subtitle: "Debug, explain and refactor",
  },
  {
    icon: "file",
    title: "Understand documents",
    subtitle: "Ask questions about your PDFs",
  },
  {
    icon: "brain",
    title: " brainstorm ideas",
    subtitle: "Explore concepts and plans",
  },
  {
    icon: "globe",
    title: "Learn anything",
    subtitle: "Break down complex topics",
  },
];

export const FILE_ACCEPT = {
  "application/pdf": [".pdf"],
  "text/plain": [".txt", ".md"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
};

export const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15 MB

export const ROUTES = {
  chat: "/chat",
  history: "/history",
  memory: "/memory",
  documents: "/documents",
  settings: "/settings",
  profile: "/profile",
  admin: "/admin",
};
