import { createJSONStorage, type StateStorage } from "zustand/middleware";

// localStorage wrapper that never throws: a QuotaExceededError (e.g. from a
// large image data URL) would otherwise abort the zustand set() mid-action
// and crash React. Failed writes degrade to in-memory-only state.
const quotaSafeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value);
    } catch {
      // Quota exceeded or storage unavailable — keep state in memory only.
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch {
      // Ignore.
    }
  },
};

export const safeJSONStorage = createJSONStorage(() => quotaSafeStorage);
