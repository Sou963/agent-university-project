import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Command,
  FileText,
  GraduationCap,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings2,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import api from "./api/axios";
import "./App.css";

const suggestions = [
  {
    icon: BookOpen,
    title: "Course information",
    prompt: "আমার কোর্স সম্পর্কে কীভাবে জানতে পারি?",
  },
  {
    icon: Clock3,
    title: "Class schedule",
    prompt: "আমার ক্লাসের সময়সূচি কোথায় পাব?",
  },
  {
    icon: FileText,
    title: "University notices",
    prompt: "সাম্প্রতিক নোটিশগুলো দেখাও",
  },
];

function AssistantMark({ small = false }) {
  return (
    <span className={`assistant-mark${small ? " assistant-mark-small" : ""}`} aria-hidden="true">
      <GraduationCap size={small ? 17 : 20} strokeWidth={2.1} />
    </span>
  );
}

function Sidebar({ open, onClose, onNewChat, chats, activeChatId, onSelectChat, onClearHistory }) {
  return (
    <>
      {open && <button className="sidebar-scrim" onClick={onClose} aria-label="Close menu" />}
      <aside className={`sidebar${open ? " sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <a className="brand" href="/" aria-label="University AI Assistant home">
            <AssistantMark />
            <span className="brand-copy">
              <strong>Campus AI</strong>
              <small>UNIVERSITY ASSISTANT</small>
            </span>
          </a>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close menu">
            <X size={19} />
          </button>
          <button className="icon-button sidebar-search" aria-label="Search chats" title="Search chats">
            <Search size={18} />
          </button>
        </div>

        <button className="new-chat-button" onClick={onNewChat}>
          <Plus size={17} strokeWidth={2.2} />
          <span>নতুন chat</span>
          <span className="shortcut"><Command size={11} /> K</span>
        </button>

        <nav className="chat-history" aria-label="Chat history">
          <div className="history-heading"><p className="section-label">Your conversations</p>{chats.length > 0 && <button className="clear-history" onClick={onClearHistory} title="Delete all chats" aria-label="Delete all chats"><Trash2 size={14} /></button>}</div>
          {chats.length === 0 ? (
            <div className="empty-history">এখানে আপনার chat দেখা যাবে</div>
          ) : (
            <>
              <p className="history-group-label">আজ</p>
              {chats.map((chat) => (
                <button
                  className={`history-item${chat.id === activeChatId ? " history-item-active" : ""}`}
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  title={chat.title}
                >
                  <MessageSquareText size={15} />
                  <span>{chat.title}</span>
                </button>
              ))}
            </>
          )}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-note">
            <span className="help-icon"><CircleHelp size={16} /></span>
            <div><strong>সহায়তা দরকার?</strong><span>ক্যাম্পাস সম্পর্কে জিজ্ঞেস করুন</span></div>
            <ChevronDown size={15} />
          </div>
          <button className="profile-button">
            <span className="profile-avatar">S</span>
            <span className="profile-copy"><strong>শিক্ষার্থী</strong><small>Student account</small></span>
            <MoreHorizontal size={19} />
          </button>
        </div>
      </aside>
    </>
  );
}

function ChatHeader({ onMenuClick, hasMessages, onNewChat }) {
  return (
    <header className="chat-header">
      <div className="header-title-wrap">
        <button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className="header-title">
          <span>নতুন কথোপকথন</span>
          <span className="model-label"><Sparkles size={12} /> Campus Assistant <ChevronDown size={13} /></span>
        </div>
      </div>
      <div className="header-actions">
        <span className="online-status"><i /> প্রস্তুত</span>
        {hasMessages && <button className="text-action" onClick={onNewChat}><Plus size={15} /> নতুন chat</button>}
        <button className="icon-button settings-button" aria-label="Settings"><Settings2 size={18} /></button>
      </div>
    </header>
  );
}

function Welcome({ onSuggestionClick }) {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="welcome-mark-wrap"><AssistantMark /></div>
      <p className="eyebrow"><span /> আপনার ক্যাম্পাস সহকারী</p>
      <h1 id="welcome-title">ক্যাম্পাসের ব্যাপারে<br /><em>কী জানতে চান?</em></h1>
      <p className="welcome-description">কোর্স, ক্লাসের সময়সূচি, নোটিশ বা বিশ্ববিদ্যালয়ের তথ্য—যেকোনো প্রশ্ন করুন।</p>
      <div className="suggestion-list" aria-label="Suggested questions">
        {suggestions.map(({ icon: Icon, title, prompt }) => (
          <button className="suggestion" key={title} onClick={() => onSuggestionClick(prompt)}>
            <span className="suggestion-icon"><Icon size={17} /></span>
            <span>{title}</span>
            <ArrowUp className="suggestion-arrow" size={15} />
          </button>
        ))}
      </div>
      <p className="welcome-footnote"><Sparkles size={13} /> বাংলায় বা English-এ লিখতে পারেন</p>
    </section>
  );
}

function MessageList({ messages, busy }) {
  return (
    <div className="messages" aria-live="polite">
      {messages.map((message) => (
        <article className={`message message-${message.role}`} key={message.id}>
          {message.role === "assistant" && <AssistantMark small />}
          <div className="message-content">
            <span className="message-author">{message.role === "user" ? "আপনি" : "Campus Assistant"}</span>
            <p>{message.text}</p>
          </div>
        </article>
      ))}
      {busy && (
        <div className="assistant-loading" role="status" aria-live="polite">
          <AssistantMark small />
          <span className="typing-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="sr-only">Campus Assistant is responding</span>
        </div>
      )}
    </div>
  );
}

function Composer({ value, onChange, onSubmit, busy }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmit();
    }
  }

  return (
    <form className="composer" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
      <label className="sr-only" htmlFor="chat-message">আপনার প্রশ্ন লিখুন</label>
      <textarea
        ref={inputRef}
        id="chat-message"
        rows="1"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="আপনার প্রশ্নটি লিখুন..."
        maxLength={2000}
        disabled={busy}
        aria-busy={busy}
      />
      <div className="composer-footer">
        <span className="composer-hint">ভালো উত্তর পেতে প্রশ্নটি নির্দিষ্ট করে লিখুন</span>
        <div className="composer-controls">
          <span className="character-count">{value.length > 0 ? `${value.length}/2000` : ""}</span>
          <button className="send-button" type="submit" disabled={!value.trim() || busy} aria-label={busy ? "Message being sent" : "Send message"}>
            {busy ? <span className="button-spinner" aria-hidden="true" /> : <Send size={16} />}
            <span>{busy ? "পাঠানো হচ্ছে" : "পাঠান"}</span>
          </button>
        </div>
      </div>
    </form>
  );
}

function App() {
  const [messages, setMessages] = useState([]);
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [draft, setDraft] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/api/auth/me").then(({ data }) => setUser(data)).catch(() => setUser(null)).finally(() => setAuthReady(true));
  }, []);
  useEffect(() => {
    if (user) api.get("/api/chat/history").then(({ data }) => setChats(data.map((chat) => ({ id: chat.id, title: chat.title || "New chat" })))).catch(() => {});
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function startNewChat() {
    setActiveChatId(null);
    setMessages([]);
    setDraft("");
    setSidebarOpen(false);
  }

  async function clearHistory() {
    try {
      await api.delete("/api/chat/history");
      setChats([]);
      startNewChat();
      setAuthError("");
    } catch (error) {
      setAuthError(error.response?.data?.message || "Could not delete chat history.");
    }
  }

  function sendMessage(text = draft) {
    const cleanText = text.trim();
    if (!cleanText || busy) return;

    const now = Date.now();
    const chatId = activeChatId || String(now);
    const firstMessage = !activeChatId;

    setMessages((current) => [...current, { id: `${now}-user`, role: "user", text: cleanText }]);
    setChats((current) => {
      if (!firstMessage) return current;
      return [{ id: chatId, title: cleanText.length > 34 ? `${cleanText.slice(0, 34)}…` : cleanText }, ...current];
    });
    setActiveChatId(chatId);
    setDraft("");
    setSidebarOpen(false);
    setBusy(true);
    setAuthError("");
    api.post("/api/chat", { content: cleanText, ...(activeChatId && !/^\d+$/.test(activeChatId) ? { conversationId: activeChatId } : {}) })
      .then(({ data }) => {
        const id = data.conversation.id;
        setActiveChatId(id);
        setMessages((current) => [...current, { id: data.assistantMessage.id, role: "assistant", text: data.assistantMessage.content }]);
        setChats((current) => [{ id, title: data.conversation.title || cleanText.slice(0, 48) }, ...current.filter((chat) => chat.id !== id)]);
      })
      .catch((error) => setAuthError(error.response?.data?.message || "Could not reach the assistant. Please try again."))
      .finally(() => setBusy(false));
  }

  function selectChat(chatId) {
    const selectedChat = chats.find((chat) => chat.id === chatId);
    setActiveChatId(chatId);
    setMessages(selectedChat ? [{ id: `${chatId}-preview`, role: "user", text: selectedChat.title.replace(/…$/, "") }] : []);
    setSidebarOpen(false);
    api.get(`/api/chat/${chatId}`)
      .then(({ data }) => setMessages((data.messages || []).map((message) => ({ id: message.id, role: message.role, text: message.content }))))
      .catch((error) => setAuthError(error.response?.data?.message || "Could not load this conversation."));
  }

  async function submitAuth(event) {
    event.preventDefault(); setBusy(true); setAuthError("");
    try {
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const { data } = await api.post(endpoint, authForm);
      setUser(data.user);
    } catch (error) { setAuthError(error.response?.data?.message || "Could not sign in. Check the backend connection."); }
    finally { setBusy(false); }
  }

  if (!authReady) return (
    <main className="auth-screen">
      <div className="auth-loading" role="status" aria-live="polite">
        <AssistantMark />
        <span className="typing-dots" aria-hidden="true"><i /><i /><i /></span>
        <p>Connecting to Campus AI…</p>
      </div>
    </main>
  );
  if (!user) return (
    <main className="auth-screen"><form className="auth-card" onSubmit={submitAuth}>
      <AssistantMark /><h1>{authMode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p>Sign in to chat with your university assistant.</p>
      {authMode === "register" && <input required autoComplete="name" placeholder="Name" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} />}
      <input required type="email" autoComplete="email" placeholder="University email" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} />
      <input required type="password" autoComplete={authMode === "login" ? "current-password" : "new-password"} placeholder="Password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} />
      {authError && <p className="auth-error" role="alert">{authError}</p>}
      <button className="auth-submit" disabled={busy}>{busy ? <><span className="button-spinner" aria-hidden="true" /> Please wait…</> : authMode === "login" ? "Sign in" : "Create account"}</button>
      <button type="button" onClick={() => { setAuthMode(authMode === "login" ? "register" : "login"); setAuthError(""); }}>{authMode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}</button>
    </form></main>
  );

  return (
    <main className="app-shell">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={startNewChat}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={selectChat}
        onClearHistory={clearHistory}
      />
      <section className="chat-panel">
        <ChatHeader onMenuClick={() => setSidebarOpen(true)} hasMessages={messages.length > 0} onNewChat={startNewChat} />
        <div className={`conversation${messages.length ? " conversation-active" : ""}`}>
          {authError && <p className="chat-error" role="alert">{authError}</p>}
          {messages.length === 0 ? <Welcome onSuggestionClick={(prompt) => sendMessage(prompt)} /> : <MessageList messages={messages} busy={busy} />}
          <div ref={messagesEndRef} />
        </div>
        <div className="composer-area">
          <Composer value={draft} onChange={setDraft} onSubmit={() => sendMessage()} busy={busy} />
          <p className="privacy-line"><Check size={12} /> আপনার প্রশ্ন ব্যক্তিগতভাবে পরিচালিত হয়</p>
        </div>
      </section>
    </main>
  );
}

export default App;
