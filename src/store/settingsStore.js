import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { settingsService } from "../services/settingsService";
import { DEFAULT_PERSONALITY, STORAGE_KEYS } from "../utils/constants";
import { toErrorMessage } from "../utils/helpers";

export function applyTheme(theme) {
  const dark = theme !== "light";
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#08090d" : "#f6f7fb");
}

export const useSettingsStore = create(
  persist(
    (set) => ({
      theme: "dark",
      personality: { ...DEFAULT_PERSONALITY },
      streamResponses: true,
      soundEnabled: false,
      loading: false,
      error: null,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      setPreference: (key, value) => set({ [key]: value }),

      loadPersonality: async () => {
        set({ loading: true, error: null });
        try {
          const personality = await settingsService.getPersonality();
          set({ personality, loading: false });
          return { success: true };
        } catch (error) {
          set({ error: toErrorMessage(error), loading: false });
          return { success: false };
        }
      },

      savePersonality: async (payload) => {
        set({ loading: true, error: null });
        try {
          const personality = await settingsService.savePersonality(payload);
          set({ personality, loading: false });
          return { success: true };
        } catch (error) {
          const message = toErrorMessage(error, "Could not save settings.");
          set({ error: message, loading: false });
          return { success: false, error: message };
        }
      },
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
        personality: state.personality,
        streamResponses: state.streamResponses,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);
