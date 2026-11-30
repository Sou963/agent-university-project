import { ENDPOINTS, request, streamChat } from "./api";
import { AI_MODELS, USE_MOCK_DATA } from "../utils/constants";
import {
  demoAssistantReply,
  demoConversations,
  makeDemoConversation,
  mockResponse,
} from "./mockData";
import { sleep, uid } from "../utils/helpers";

let demoStore = [...demoConversations];

const findDemo = (id) => demoStore.find((conversation) => conversation.id === id);

export const chatService = {
  async listConversations() {
    if (USE_MOCK_DATA) {
      return mockResponse(
        demoStore.map(({ messages, ...rest }) => ({ ...rest, messages: undefined }))
      );
    }
    return request("get", ENDPOINTS.chat.history);
  },

  async getConversation(id) {
    if (USE_MOCK_DATA) {
      const conversation = findDemo(id);
      if (!conversation) throw new Error("Conversation not found");
      return mockResponse(conversation);
    }
    return request("get", ENDPOINTS.chat.conversation(id));
  },

  async createConversation(payload = {}) {
    if (USE_MOCK_DATA) {
      const conversation = makeDemoConversation(payload.title, payload.model);
      demoStore = [conversation, ...demoStore];
      return mockResponse(conversation, 180);
    }
    return request("post", ENDPOINTS.chat.root, { data: payload });
  },

  async renameConversation(id, title) {
    if (USE_MOCK_DATA) {
      const conversation = findDemo(id);
      if (!conversation) throw new Error("Conversation not found");
      conversation.title = title;
      conversation.updatedAt = new Date().toISOString();
      return mockResponse({ ...conversation }, 180);
    }
    return request("patch", ENDPOINTS.chat.rename(id), { data: { title } });
  },

  async deleteConversation(id) {
    if (USE_MOCK_DATA) {
      demoStore = demoStore.filter((conversation) => conversation.id !== id);
      return mockResponse({ ok: true }, 180);
    }
    return request("delete", ENDPOINTS.chat.conversation(id));
  },

  async sendMessage(payload) {
    if (USE_MOCK_DATA) {
      await sleep(500);
      const conversation = findDemo(payload.conversationId);
      const createdAt = new Date().toISOString();
      const userMessage = {
        id: uid("msg"),
        role: "user",
        content: payload.content,
        attachments: payload.attachments || [],
        createdAt,
      };
      const assistantMessage = {
        id: uid("msg"),
        role: "assistant",
        content: demoAssistantReply(payload.content),
        model: payload.model,
        createdAt: new Date().toISOString(),
        demo: true,
      };
      if (conversation) {
        conversation.messages = [...(conversation.messages || []), userMessage, assistantMessage];
        conversation.updatedAt = createdAt;
        if (!conversation.title || conversation.title === "New chat") {
          conversation.title = payload.content.slice(0, 44);
        }
      }
      return { userMessage, assistantMessage };
    }
    return request("post", ENDPOINTS.chat.root, { data: payload });
  },

  /** Non-blocking reply used for regeneration. */
  async regenerateMessage({ conversationId, messageId, model, content }) {
    if (USE_MOCK_DATA) {
      const reply = {
        id: uid("msg"),
        role: "assistant",
        content: demoAssistantReply(content || "your last message"),
        model,
        createdAt: new Date().toISOString(),
        demo: true,
      };
      const conversation = findDemo(conversationId);
      if (conversation) {
        conversation.messages = [
          ...(conversation.messages || []).filter((message) => message.id !== messageId),
          reply,
        ];
      }
      return mockResponse(reply, 550);
    }
    return request("post", ENDPOINTS.chat.regenerate(conversationId), {
      data: { messageId, model },
    });
  },

  async getModels() {
    if (USE_MOCK_DATA) return mockResponse(AI_MODELS, 120);
    return request("get", ENDPOINTS.chat.models);
  },

  streamMessage(payload, onToken, signal) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        const tokens = demoAssistantReply(payload.content).match(/\S+\s*/g) || [];
        let index = 0;
        const timer = setInterval(() => {
          if (signal?.aborted || index >= tokens.length) {
            clearInterval(timer);
            resolve();
            return;
          }
          onToken(tokens[index++]);
        }, 28);
      });
    }
    return streamChat(payload, onToken, signal);
  },
};
