import { create } from "zustand";
import { chatService } from "../services/chatService";
import { DEFAULT_MODEL_ID } from "../utils/constants";
import { toErrorMessage, uid } from "../utils/helpers";
import { useSettingsStore } from "./settingsStore";

const emptyMessage = (role, content, extra = {}) => ({
  id: uid("msg"),
  role,
  content,
  createdAt: new Date().toISOString(),
  ...extra,
});

export const useChatStore = create((set, get) => ({
  conversations: [],
  activeConversationId: null,
  messages: [],
  models: [],
  selectedModel: DEFAULT_MODEL_ID,
  searchQuery: "",
  isLoadingConversations: false,
  isLoadingMessages: false,
  isSending: false,
  isStreaming: false,
  streamingId: null,
  error: null,

  clearError: () => set({ error: null }),

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setSelectedModel: (selectedModel) => set({ selectedModel }),

  loadModels: async () => {
    try {
      const models = await chatService.getModels();
      const availableModels = models.filter((model) => model.enabled !== false);
      set((state) => ({
        models: availableModels,
        selectedModel: availableModels.some(
          (model) => model.id === state.selectedModel
        )
          ? state.selectedModel
          : availableModels[0]?.id || state.selectedModel,
      }));
    } catch {
      // Keep the built-in catalogue when models cannot be fetched.
    }
  },

  loadConversations: async () => {
    set({ isLoadingConversations: true });
    try {
      const conversations = await chatService.listConversations();
      set({ conversations, isLoadingConversations: false });
    } catch (error) {
      set({
        error: toErrorMessage(error, "Could not load conversations."),
        isLoadingConversations: false,
      });
    }
  },

  selectConversation: async (id) => {
    if (!id || get().activeConversationId === id) return;
    set({ activeConversationId: id, isLoadingMessages: true, error: null, messages: [] });
    try {
      const conversation = await chatService.getConversation(id);
      set({
        messages: conversation.messages || [],
        selectedModel: conversation.model || get().selectedModel,
        isLoadingMessages: false,
      });
    } catch (error) {
      set({
        error: toErrorMessage(error, "Could not open this conversation."),
        isLoadingMessages: false,
      });
    }
  },

  newConversation: async (model) => {
    try {
      const conversation = await chatService.createConversation({
        title: "New chat",
        model: model || get().selectedModel,
      });
      set((state) => ({
        conversations: [conversation, ...state.conversations],
        activeConversationId: conversation.id,
        messages: [],
        selectedModel: conversation.model || state.selectedModel,
        error: null,
      }));
      return conversation;
    } catch (error) {
      set({ error: toErrorMessage(error, "Could not start a new chat.") });
      return null;
    }
  },

  renameConversation: async (id, title) => {
    const clean = String(title || "").trim();
    if (!clean) return false;
    // Optimistic update.
    set((state) => ({
      conversations: state.conversations.map((item) =>
        item.id === id ? { ...item, title: clean } : item
      ),
    }));
    try {
      const updated = await chatService.renameConversation(id, clean);
      set((state) => ({
        conversations: state.conversations.map((item) =>
          item.id === id ? { ...item, ...updated } : item
        ),
      }));
      return true;
    } catch (error) {
      set({ error: toErrorMessage(error, "Could not rename the conversation.") });
      get().loadConversations();
      return false;
    }
  },

  deleteConversation: async (id) => {
    try {
      await chatService.deleteConversation(id);
      const isActive = get().activeConversationId === id;
      set((state) => ({
        conversations: state.conversations.filter((item) => item.id !== id),
        ...(isActive ? { activeConversationId: null, messages: [] } : {}),
      }));
      return true;
    } catch (error) {
      set({ error: toErrorMessage(error, "Could not delete the conversation.") });
      return false;
    }
  },

  sendMessage: async ({ content, attachments = [] }) => {
    const text = String(content || "").trim();
    if ((!text && !attachments.length) || get().isSending) return;

    let conversationId = get().activeConversationId;
    if (!conversationId) {
      const created = await get().newConversation();
      if (!created) return;
      conversationId = created.id;
    }

    const model = get().selectedModel;
    const userMessage = emptyMessage("user", text, { attachments });
    const assistantId = uid("msg");
    const assistantMessage = {
      ...emptyMessage("assistant", "", { model }),
      id: assistantId,
      streaming: true,
    };

    set((state) => ({
      messages: [...state.messages, userMessage, assistantMessage],
      isSending: true,
      isStreaming: false,
      streamingId: assistantId,
      error: null,
    }));

    const appendToken = (token) =>
      set((state) => ({
        isStreaming: true,
        messages: state.messages.map((message) =>
          message.id === assistantId
            ? { ...message, content: message.content + token }
            : message
        ),
      }));

    const payload = {
      conversationId,
      content: text,
      model,
      attachments,
      personality: useSettingsStore.getState().personality,
    };

    const replaceAssistant = (finalMessage) =>
      set((state) => ({
        messages: state.messages.map((message) =>
          message.id === assistantId ? { ...finalMessage, id: assistantId } : message
        ),
      }));

    try {
      if (useSettingsStore.getState().streamResponses) {
        try {
          const streamResult = await chatService.streamMessage(payload, appendToken);
          if (Array.isArray(streamResult?.sources)) {
            set((state) => ({
              messages: state.messages.map((message) =>
                message.id === assistantId
                  ? { ...message, sources: streamResult.sources }
                  : message
              ),
            }));
          }
        } catch (error) {
          if (error?.isStreamError) throw error;
          // Backend may not support streaming — fall back to a normal request.
          set((state) => ({
            isStreaming: false,
            messages: state.messages.map((message) =>
              message.id === assistantId ? { ...message, content: "" } : message
            ),
          }));
          const result = await chatService.sendMessage(payload);
          replaceAssistant(result.assistantMessage);
        }
      } else {
        const result = await chatService.sendMessage(payload);
        replaceAssistant(result.assistantMessage);
      }

      set((state) => ({
        conversations: state.conversations.map((item) =>
          item.id === conversationId
            ? {
                ...item,
                updatedAt: new Date().toISOString(),
                title:
                  !item.title || item.title === "New chat"
                    ? text.slice(0, 44) || "Untitled chat"
                    : item.title,
              }
            : item
        ),
      }));
      get().loadConversations();
    } catch (error) {
      const message = toErrorMessage(error, "The assistant could not reply. Please retry.");
      replaceAssistant({
        ...emptyMessage("assistant", "", { model }),
        id: assistantId,
        content: message,
        error: true,
      });
      set({ error: message });
    } finally {
      set((state) => ({
        messages: state.messages.map((message) =>
          message.id === assistantId ? { ...message, streaming: false } : message
        ),
        isSending: false,
        isStreaming: false,
        streamingId: null,
      }));
    }
  },

  regenerate: async () => {
    const { messages, activeConversationId, selectedModel, isSending } = get();
    if (!activeConversationId || isSending || !messages.length) return;

    const lastUser = [...messages].reverse().find((message) => message.role === "user");
    const lastAssistantIndex = [...messages]
      .map((message, index) => ({ message, index }))
      .reverse()
      .find((entry) => entry.message.role === "assistant")?.index;

    if (!lastUser || lastAssistantIndex === undefined) return;

    const assistantId = uid("msg");
    set((state) => ({
      isSending: true,
      error: null,
      messages: state.messages.map((message, index) =>
        index === lastAssistantIndex
          ? { ...emptyMessage("assistant", "", { model: selectedModel }), id: assistantId, streaming: true }
          : message
      ),
    }));

    try {
      const reply = await chatService.regenerateMessage({
        conversationId: activeConversationId,
        messageId: messages[lastAssistantIndex].id,
        model: selectedModel,
        content: lastUser.content,
      });
      set((state) => ({
        messages: state.messages.map((message) =>
          message.id === assistantId ? { ...reply, id: assistantId } : message
        ),
      }));
    } catch (error) {
      set((state) => ({
        messages: state.messages.map((message) =>
          message.id === assistantId
            ? { ...message, content: toErrorMessage(error, "Could not regenerate."), error: true }
            : message
        ),
      }));
    } finally {
      set({ isSending: false });
    }
  },

  reset: () =>
    set({
      conversations: [],
      activeConversationId: null,
      messages: [],
      error: null,
      isSending: false,
      isStreaming: false,
      streamingId: null,
    }),
}));
