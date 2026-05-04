// store.js
import { create } from "zustand";

// create() returns a custom hook, which we conventionally name useStore
export const useStore = create((set) => ({
    
  // State
  count: 0,

  // Actions
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
