import React from "react";
import { Toaster } from "sonner";
import AppRoutes from "./routes/AppRoutes";
import ErrorBoundary from "./components/common/ErrorBoundary";
import ThemeProvider, { useTheme } from "./context/ThemeContext";
import { useAuthStore } from "./store/authStore";
import { useChatStore } from "./store/chatStore";
import { useMemoryStore } from "./store/memoryStore";

function ToasterHost() {
  const { isDark } = useTheme();
  return (
    <Toaster
      position="top-right"
      theme={isDark ? "dark" : "light"}
      richColors
      closeButton
      toastOptions={{ style: { borderRadius: "12px", fontSize: "13px" } }}
    />
  );
}

export default function App() {
  const bootstrap = useAuthStore((state) => state.bootstrap);
  const clearSession = useAuthStore((state) => state.clearSession);
  const resetChat = useChatStore((state) => state.reset);
  const resetMemory = useMemoryStore((state) => state.reset);

  React.useEffect(() => {
    bootstrap();
    // Runs once on application mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const onUnauthorized = () => {
      clearSession();
      resetChat();
      resetMemory();
    };
    window.addEventListener("ai:unauthorized", onUnauthorized);
    return () => window.removeEventListener("ai:unauthorized", onUnauthorized);
  }, [clearSession, resetChat, resetMemory]);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AppRoutes />
        <ToasterHost />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
