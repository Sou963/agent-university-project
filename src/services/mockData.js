/**
 * Demo data used only when PARCEL_USE_MOCK_DATA=true.
 * Every record carries `demo: true` so the UI can label it clearly.
 * Nothing here is ever presented as a real backend response.
 */
import { AI_MODELS, DEFAULT_PERSONALITY } from "../utils/constants";
import { sleep, uid } from "../utils/helpers";

const now = Date.now();
const minutesAgo = (m) => new Date(now - m * 60_000).toISOString();
const daysAgo = (d) => new Date(now - d * 86_400_000).toISOString();

export const mockResponse = async (data, delay = 320) => {
  await sleep(delay);
  return structuredClone(data);
};

export const mockFail = async (message = "Demo mode: action unavailable") => {
  await sleep(200);
  throw new Error(message);
};

export const demoUser = {
  id: "demo-user",
  name: "Alex Morgan",
  email: "alex@university.edu",
  role: "admin",
  avatar: null,
  active: true,
  demo: true,
  createdAt: daysAgo(120),
};

export const demoConversations = [
  {
    id: "conv-1",
    title: "Study plan for finals",
    model: "openai/gpt-oss-120b",
    createdAt: minutesAgo(46),
    updatedAt: minutesAgo(4),
    demo: true,
    messages: [
      {
        id: "m-1",
        role: "user",
        content: "Can you help me build a revision plan for my finals in 3 weeks?",
        createdAt: minutesAgo(46),
      },
      {
        id: "m-2",
        role: "assistant",
        model: "openai/gpt-oss-120b",
        createdAt: minutesAgo(45),
        content:
          "Absolutely! Here is a focused plan you can adapt:\n\n| Week | Focus | Method |\n| --- | --- | --- |\n| 1 | Core concepts | Read notes, summarise each chapter |\n| 2 | Practice | Past papers and active recall |\n| 3 | Review | Spaced repetition and mock exams |\n\nA simple routine that works well:\n\n```js\nconst sessions = 3; // per day\nconst minutesPerSession = 45;\nconst breakMinutes = 10;\n```\n\nWould you like me to tailor this to your subjects?",
      },
    ],
  },
  {
    id: "conv-2",
    title: "Explain React hooks",
    model: "gpt-4o",
    createdAt: daysAgo(1),
    updatedAt: minutesAgo(180),
    demo: true,
    messages: [],
  },
  {
    id: "conv-3",
    title: "Research: renewable energy",
    model: "openai/gpt-oss-120b",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    demo: true,
    messages: [],
  },
  {
    id: "conv-4",
    title: "Email to my supervisor",
    model: "openai/gpt-oss-120b",
    createdAt: daysAgo(4),
    updatedAt: daysAgo(4),
    demo: true,
    messages: [],
  },
  {
    id: "conv-5",
    title: "Debugging a Node API",
    model: "gpt-4o-mini",
    createdAt: daysAgo(9),
    updatedAt: daysAgo(8),
    demo: true,
    messages: [],
  },
  {
    id: "conv-6",
    title: "Travel itinerary — Lisbon",
    model: "openai/gpt-oss-120b",
    createdAt: daysAgo(21),
    updatedAt: daysAgo(20),
    demo: true,
    messages: [],
  },
];

export const demoMemories = [
  {
    id: "mem-1",
    content: "The user is a final-year computer science student.",
    category: "personal",
    enabled: true,
    source: "manual",
    createdAt: daysAgo(30),
    demo: true,
  },
  {
    id: "mem-2",
    content: "Prefers concise answers with code examples in JavaScript.",
    category: "preference",
    enabled: true,
    source: "manual",
    createdAt: daysAgo(18),
    demo: true,
  },
  {
    id: "mem-3",
    content: "Working on a final-year project about AI in education.",
    category: "project",
    enabled: true,
    source: "ai",
    createdAt: daysAgo(6),
    demo: true,
  },
  {
    id: "mem-4",
    content: "Studies best in 45-minute focused blocks.",
    category: "study",
    enabled: false,
    source: "ai",
    createdAt: daysAgo(2),
    demo: true,
  },
];

export const demoSuggestions = [
  {
    id: "sug-1",
    content: "The user is preparing for final exams in June.",
    category: "study",
    status: "pending",
    createdAt: minutesAgo(90),
    demo: true,
  },
  {
    id: "sug-2",
    content: "The user prefers explanations with practical examples.",
    category: "preference",
    status: "pending",
    createdAt: minutesAgo(300),
    demo: true,
  },
];

export const demoDocuments = [
  {
    id: "doc-1",
    name: "lecture-notes-ai.pdf",
    size: 2_460_000,
    type: "application/pdf",
    status: "ready",
    pages: 42,
    chunks: 168,
    uploadedAt: daysAgo(3),
    demo: true,
  },
  {
    id: "doc-2",
    name: "research-methodology.pdf",
    size: 1_120_000,
    type: "application/pdf",
    status: "ready",
    pages: 18,
    chunks: 72,
    uploadedAt: daysAgo(7),
    demo: true,
  },
  {
    id: "doc-3",
    name: "course-outline.txt",
    size: 18_400,
    type: "text/plain",
    status: "processing",
    pages: null,
    chunks: null,
    uploadedAt: minutesAgo(12),
    demo: true,
  },
];

export const demoUsers = [
  { id: "u-1", name: "Alex Morgan", email: "alex@university.edu", role: "admin", active: true, conversations: 48, messages: 612, createdAt: daysAgo(120), demo: true },
  { id: "u-2", name: "Priya Shah", email: "priya@university.edu", role: "user", active: true, conversations: 31, messages: 402, createdAt: daysAgo(98), demo: true },
  { id: "u-3", name: "Daniel Kim", email: "daniel@university.edu", role: "user", active: true, conversations: 22, messages: 288, createdAt: daysAgo(74), demo: true },
  { id: "u-4", name: "Sara Lopez", email: "sara@university.edu", role: "user", active: false, conversations: 9, messages: 96, createdAt: daysAgo(51), demo: true },
  { id: "u-5", name: "Omar Haddad", email: "omar@university.edu", role: "moderator", active: true, conversations: 17, messages: 205, createdAt: daysAgo(33), demo: true },
];

export const demoDashboard = {
  totalUsers: 248,
  totalConversations: 3921,
  totalMessages: 28450,
  aiRequests: 31280,
  activeUsersToday: 64,
  documentsProcessed: 517,
  modelUsage: [
    { name: "GPT OSS 120B", value: 14200 },
    { name: "GPT-4o", value: 8100 },
    { name: "GPT OSS 120B", value: 5600 },
    { name: "GPT-4o mini", value: 3380 },
  ],
  recentActivity: [
    { date: "Mon", messages: 2100, users: 140 },
    { date: "Tue", messages: 2600, users: 165 },
    { date: "Wed", messages: 2300, users: 152 },
    { date: "Thu", messages: 3100, users: 190 },
    { date: "Fri", messages: 3600, users: 215 },
    { date: "Sat", messages: 1800, users: 110 },
    { date: "Sun", messages: 1500, users: 96 },
  ],
  documentStats: [
    { date: "Mon", uploads: 42 },
    { date: "Tue", uploads: 55 },
    { date: "Wed", uploads: 38 },
    { date: "Thu", uploads: 61 },
    { date: "Fri", uploads: 72 },
    { date: "Sat", uploads: 29 },
    { date: "Sun", uploads: 24 },
  ],
  demo: true,
};

export const demoAdminSettings = {
  defaultPersonality: "Helpful, thoughtful and concise.",
  defaultSystemPrompt: DEFAULT_PERSONALITY.systemInstructions,
  defaultLanguage: "en",
  supportedLanguages: ["en", "es", "fr", "de", "pt", "zh"],
  maintenanceMode: false,
  allowRegistrations: true,
  maxUploadMB: 15,
  demo: true,
};

/** Builds a plausible assistant reply for demo conversations. */
export function demoAssistantReply(prompt = "") {
  const text = prompt.trim();
  return `Here is a focused answer to **"${text.slice(0, 90)}${text.length > 90 ? "…" : ""}"**:\n\n1. Start by breaking the problem into small, testable parts.\n2. Tackle the highest-impact part first and validate the result.\n3. Iterate with short feedback loops.\n\n\`\`\`js\nconst nextStep = () => {\n  // Your implementation here\n  return "Done";\n};\n\`\`\`\n\nWant me to go deeper into any of these steps?`;
}

export function makeDemoConversation(title = "New chat", model = "openai/gpt-oss-120b") {
  return {
    id: uid("conv"),
    title,
    model,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [],
    demo: true,
  };
}

export { AI_MODELS };
