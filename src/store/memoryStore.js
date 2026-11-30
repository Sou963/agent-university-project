import { create } from "zustand";
import { memoryService } from "../services/memoryService";
import { toErrorMessage } from "../utils/helpers";

export const useMemoryStore = create((set, get) => ({
  memories: [],
  suggestions: [],
  searchQuery: "",
  memoryEnabled: true,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  loadAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const [memories, suggestions, settings] = await Promise.all([
        memoryService.listMemories(),
        memoryService.listSuggestions(),
        memoryService.getGlobalEnabled(),
      ]);
      set({
        memories,
        suggestions,
        memoryEnabled: settings.enabled ?? true,
        isLoading: false,
      });
    } catch (error) {
      set({ error: toErrorMessage(error, "Could not load memories."), isLoading: false });
    }
  },

  createMemory: async (payload) => {
    try {
      const memory = await memoryService.createMemory(payload);
      set((state) => ({ memories: [memory, ...state.memories] }));
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Could not add the memory.");
      set({ error: message });
      return { success: false, error: message };
    }
  },

  updateMemory: async (id, payload) => {
    try {
      const updated = await memoryService.updateMemory(id, payload);
      set((state) => ({
        memories: state.memories.map((memory) =>
          memory.id === id ? { ...memory, ...updated } : memory
        ),
      }));
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Could not update the memory.");
      set({ error: message });
      return { success: false, error: message };
    }
  },

  deleteMemory: async (id) => {
    try {
      await memoryService.deleteMemory(id);
      set((state) => ({ memories: state.memories.filter((memory) => memory.id !== id) }));
      return { success: true };
    } catch (error) {
      const message = toErrorMessage(error, "Could not delete the memory.");
      set({ error: message });
      return { success: false, error: message };
    }
  },

  toggleMemory: async (id, enabled) => {
    set((state) => ({
      memories: state.memories.map((memory) =>
        memory.id === id ? { ...memory, enabled } : memory
      ),
    }));
    try {
      await memoryService.toggleMemory(id, enabled);
      return { success: true };
    } catch (error) {
      set((state) => ({
        memories: state.memories.map((memory) =>
          memory.id === id ? { ...memory, enabled: !enabled } : memory
        ),
        error: toErrorMessage(error, "Could not update the memory."),
      }));
      return { success: false };
    }
  },

  setGlobalEnabled: async (enabled) => {
    set({ memoryEnabled: enabled });
    try {
      await memoryService.setGlobalEnabled(enabled);
      return { success: true };
    } catch (error) {
      set({ memoryEnabled: !enabled, error: toErrorMessage(error) });
      return { success: false };
    }
  },

  approveSuggestion: async (id) => {
    try {
      await memoryService.approveSuggestion(id);
      set((state) => ({
        suggestions: state.suggestions.filter((item) => item.id !== id),
      }));
      await get().loadAll();
      return { success: true };
    } catch (error) {
      set({ error: toErrorMessage(error, "Could not approve the suggestion.") });
      return { success: false };
    }
  },

  rejectSuggestion: async (id) => {
    try {
      await memoryService.rejectSuggestion(id);
      set((state) => ({
        suggestions: state.suggestions.filter((item) => item.id !== id),
      }));
      return { success: true };
    } catch (error) {
      set({ error: toErrorMessage(error, "Could not reject the suggestion.") });
      return { success: false };
    }
  },

  reset: () =>
    set({ memories: [], suggestions: [], error: null, isLoading: false }),
}));
