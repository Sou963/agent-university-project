import { useCallback } from "react";
import { useChatStore } from "../store/chatStore";
import { matchesSearch } from "../utils/helpers";

export function useChat() {
  const store = useChatStore();

  const send = useCallback(
    (content, attachments = []) => store.sendMessage({ content, attachments }),
    [store.sendMessage]
  );

  const filteredConversations = store.conversations.filter((conversation) =>
    matchesSearch(conversation, store.searchQuery, ["title"])
  );

  return {
    ...store,
    send,
    filteredConversations,
    hasActiveConversation: Boolean(store.activeConversationId),
  };
}

export default useChat;
