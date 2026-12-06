# Nova AI — Chatbot Frontend

A complete, responsive AI chatbot frontend built with **React (JavaScript/JSX)**, **Parcel**, **Tailwind CSS v4**, React Router, Axios, Zustand, Lucide React, Sonner, react-markdown, react-syntax-highlighter, react-hook-form + zod, recharts, react-dropzone, date-fns, clsx and socket.io-client.

No Next.js, Vite, TypeScript, Firebase/Supabase or n8n is used. All AI provider keys stay on the backend.

## Features

- ChatGPT-style chat: streaming replies, markdown, code highlighting, tables, copy/regenerate, auto-scroll
- Multiple models (Groq / OpenAI / future providers) selected from the chat header
- Custom personality and response style settings saved through the backend
- Memory management: add/edit/delete/toggle/search, categories, AI suggestions with approve/reject
- Voice conversations: microphone capture, live transcription, visualizer, speech playback, language selection
- PDF/document knowledge: drag-and-drop upload with progress, processing status, document Q&A
- Conversation history with search and date grouping
- Admin dashboard: overview stats, charts, user management, model toggles, document moderation, analytics, system prompt/settings
- Auth: login, registration, profile, logout, protected and admin-only routes, validation and notifications
- Dark theme by default with a light theme toggle; fully responsive with mobile navigation

## Getting started

```bash
npm install
npm start          # http://localhost:3000
```

Production build:

```bash
npm run build      # output in dist/
npm run preview    # serve dist/ at http://localhost:3000 with SPA fallback
```

Parcel 2.14.4 is pinned in `package.json` because newer 2.16 releases emit bare module specifiers without an import map in dev, which breaks `npm start` in the browser.

## Configuration

To override the defaults, create a `.env` file in the project root:

```env
PARCEL_API_BASE_URL=https://university-ai-costom.vercel.app/api
PARCEL_USE_MOCK_DATA=false
PARCEL_SOCKET_URL=https://university-ai-costom.vercel.app
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `PARCEL_API_BASE_URL` | `https://university-ai-costom.vercel.app/api` | Backend API base URL. All endpoints are built from this. |
| `PARCEL_USE_MOCK_DATA` | `false` | `true` = labelled demo data, `false` = real backend calls. |
| `PARCEL_SOCKET_URL` | `https://university-ai-costom.vercel.app` | Optional Socket.IO server for realtime events. |

Only non-secret values belong in `.env`. **Never put Groq/OpenAI keys, database credentials or passwords here.**

The app calls the real backend by default. To explore the interface without a backend, set `PARCEL_USE_MOCK_DATA=true`; demo records are marked `demo: true` and should not be mistaken for live data. Set it back to `false` (or remove it) for real API calls.

## Architecture

```text
src/
├── assets/images/        logo.svg
├── components/
│   ├── common/           Button, Modal, Loader, Avatar, ConfirmDialog + shared UI primitives
│   ├── layout/           MainLayout, Sidebar, Header, MobileNavigation, admin shell
│   ├── chat/             ChatWindow, ChatHeader, MessageList, MessageBubble, ChatInput,
│   │                     TypingIndicator, MessageActions, ModelSelector, markdown/code rendering
│   ├── memory/           MemoryCard, MemoryList, MemoryEditor, MemorySuggestion, MemoryToggle
│   ├── voice/            VoiceButton, VoiceChat, AudioVisualizer, VoiceSettings
│   ├── documents/        FileUploader, DocumentCard, DocumentList, DocumentChatPanel
│   └── admin/            AdminSidebar, StatsCard, UsageChart
├── pages/                Chat, History, Memory, Documents, Settings, Profile, NotFound
│   ├── auth/             Login, Register
│   └── admin/            Dashboard, Users, Models, Documents, Analytics, System prompt
├── routes/               AppRoutes, ProtectedRoute, AdminRoute
├── context/              ThemeContext
├── store/                authStore, chatStore, memoryStore, settingsStore (Zustand)
├── hooks/                useAuth, useChat, useVoice, useMemory
├── services/             api.js (Axios instance + ENDPOINTS + streaming), auth/chat/memory/
│                         document/voice/admin/settings services, mockData.js
├── utils/                constants, formatDate, languageDetector, helpers, storage
├── styles/               components.css
├── App.jsx, main.jsx, index.html, index.css
```

All endpoint paths live in `src/services/api.js` → `ENDPOINTS`. Change them there if your backend differs; components never hard-code URLs.

## Backend API contract

The frontend expects these endpoints under `PARCEL_API_BASE_URL`:

### Auth
| Method | Endpoint | Response |
| --- | --- | --- |
| POST | `/auth/register` | `{ token, user }` |
| POST | `/auth/login` | `{ token, user }` |
| POST | `/auth/logout` | `{ ok: true }` |
| GET | `/auth/me` | `user` |
| PATCH | `/auth/me` | updated `user` |
| POST | `/auth/password` | `{ ok: true }` |

### Chat
| Method | Endpoint | Response |
| --- | --- | --- |
| POST | `/chat` | `{ userMessage, assistantMessage }` |
| GET | `/chat/history` | `conversation[]` |
| GET | `/chat/:conversationId` | conversation with `messages[]` |
| PATCH | `/chat/:conversationId/rename` | updated conversation (`{ title }` in) |
| DELETE | `/chat/:conversationId` | `{ ok: true }` |
| POST | `/chat/stream` | SSE/JSON-token stream (`{ token }` or raw text) |
| POST | `/chat/:conversationId/regenerate` | `assistantMessage` |
| GET | `/chat/models` | model catalogue array |

The model list from `/chat/models` is filtered by `enabled !== false`; the backend is the source of truth for which models a user may use.

### Memory
| Method | Endpoint |
| --- | --- |
| GET / POST | `/memory`, `/memory/suggestions` |
| PATCH / DELETE | `/memory/:id` |
| PATCH | `/memory/:id/toggle` (`{ enabled }`) |
| POST | `/memory/suggestions/:id/approve`, `/memory/suggestions/:id/reject` |
| GET / PATCH | `/memory/settings` (`{ enabled }`) |

### Documents
| Method | Endpoint |
| --- | --- |
| GET | `/documents` |
| POST | `/documents/upload` (multipart field `file`, supports upload progress) |
| GET / DELETE | `/documents/:id` |
| POST | `/documents/:id/ask` (`{ question }`) → `{ answer, sources }` |

### Voice
| Method | Endpoint |
| --- | --- |
| POST | `/voice/session` (`{ language, model }`) → `{ sessionId }` |
| POST | `/voice/session/:id/end` |
| POST | `/voice/transcribe` (multipart `audio`, `sessionId`, `language`) → `{ text }` |
| POST | `/voice/synthesize` (`{ sessionId, text, language }`) |
| Socket.IO | optional realtime events (`createSocket()` in `services/api.js`) |

Speech provider credentials must be handled entirely by the backend.

### Settings & admin
| Method | Endpoint |
| --- | --- |
| GET / PUT | `/settings/personality` |
| GET | `/admin/dashboard`, `/admin/analytics?range=7d`, `/admin/users`, `/admin/models`, `/admin/settings`, `/admin/documents` |
| PATCH / DELETE | `/admin/users/:id`, `/admin/models/:id`, `/admin/documents/:id` |
| PUT | `/admin/settings` |

### Shapes used by the UI

- `user`: `{ id, name, email, role, active, avatar?, createdAt }`
- `conversation`: `{ id, title, model, createdAt, updatedAt, messages[] }`
- `message`: `{ id, role: 'user'|'assistant', content, createdAt, model?, attachments? }`
- `memory`: `{ id, content, category, enabled, source, createdAt }`
- `document`: `{ id, name, size, type, status: 'processing'|'ready'|'failed', pages?, chunks?, uploadedAt }`
- `model`: `{ id, name, provider, description, contextWindow, enabled, badge? }`

Admin data and dashboard/analytics numbers come from the backend — the frontend does not compute or fabricate them.

## Backend work still required

1. Implement the endpoints above; return the response shapes listed (extra fields are harmless).
2. Issue a Bearer token on login/register and validate it on every protected request. Respond `401` when it is missing/expired — the frontend clears the session automatically.
3. **Enforce admin roles server-side on every `/admin/*` route.** The frontend route guard is only cosmetic.
4. Store conversation memory, personality settings and documents server-side; browser storage is used only for the session token and local UI preferences.
5. Handle PDF/text extraction, chunking, embeddings and retrieval on the backend; the browser only uploads files.
6. Implement streaming at `POST /chat/stream` (SSE `data: {"token":"..."}` lines or plain text chunks). The client falls back to `POST /chat` automatically if streaming fails.
7. Own all Groq/OpenAI/voice credentials and provider connections on the server.
8. Restrict uploads by type/size on the server as well (client limit: 15 MB, PDF/TXT/MD/DOCX).

## Security notes

- No provider API keys, passwords or secrets are present in frontend code or `.env`.
- Role checks exist in the UI but authorization must always be confirmed by the backend.
- Internal error details are never shown to users; API errors are normalised into safe messages.
- Uploaded files go directly to the backend; nothing is stored in browser storage.
