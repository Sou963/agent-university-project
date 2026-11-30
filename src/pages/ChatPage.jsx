import React from "react";
import { useOutletContext } from "react-router-dom";
import ChatWindow from "../components/chat/ChatWindow";

export default function ChatPage() {
  const context = useOutletContext() || {};
  return <ChatWindow onMenu={context.onMenu} />;
}
