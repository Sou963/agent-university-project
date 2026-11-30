import { useMemo } from "react";
import { useMemoryStore } from "../store/memoryStore";
import { matchesSearch } from "../utils/helpers";

export function useMemory() {
  const store = useMemoryStore();

  const filteredMemories = useMemo(
    () =>
      store.memories.filter((memory) =>
        matchesSearch(memory, store.searchQuery, ["content", "category"])
      ),
    [store.memories, store.searchQuery]
  );

  const grouped = useMemo(() => {
    return filteredMemories.reduce((acc, memory) => {
      const key = memory.category || "other";
      (acc[key] ||= []).push(memory);
      return acc;
    }, {});
  }, [filteredMemories]);

  return { ...store, filteredMemories, grouped };
}

export default useMemory;
