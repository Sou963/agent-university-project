import React, { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import Skeleton from "../common/Skeleton";
import { useChat } from "../../hooks/useChat";

export default function MessageList({ onRegenerate }) {
  const { messages, isLoadingMessages, isSending } = useChat();
  const containerRef = useRef(null);
  const [stickToBottom, setStickToBottom] = useState(true);

  const lastLength = messages[messages.length - 1]?.content?.length || 0;
  const lastAssistantIndex = messages.reduce(
    (acc, message, index) => (message.role === "assistant" ? index : acc),
    -1
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!stickToBottom || !container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: isSending ? "auto" : "smooth",
    });
  }, [messages.length, lastLength, stickToBottom, isSending]);

  const handleScroll = () => {
    const element = containerRef.current;
    if (!element) return;
    const distance = element.scrollHeight - element.scrollTop - element.clientHeight;
    setStickToBottom(distance < 120);
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="min-h-0 flex-1 overflow-y-auto px-4 scrollbar-thin sm:px-6"
    >
      <div className="mx-auto max-w-3xl space-y-7 py-6">
        {isLoadingMessages ? (
          <div className="space-y-6">
            <Skeleton className="ml-auto h-14 w-2/3 rounded-2xl" />
            <Skeleton className="h-28 w-4/5 rounded-2xl" />
            <Skeleton className="ml-auto h-10 w-1/2 rounded-2xl" />
          </div>
        ) : (
          messages.map((message, index) => (
            <MessageBubble
              key={message.id}
              message={message}
              isLastAssistant={index === lastAssistantIndex}
              onRegenerate={onRegenerate}
            />
          ))
        )}

        {isSending && !messages.some((message) => message.streaming) && (
          <TypingIndicator />
        )}
      </div>
    </div>
  );
}
