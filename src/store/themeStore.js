// ==========================
// themeStore.js
// Purpose: Global theme state (light/dark). Small, focused.
// ==========================
import { create } from 'zustand'

// Simple Zustand store for theme state.
// - isDark: boolean
// - toggle: flip the isDark boolean
// - setDark: explicit setter (useful while initializing from localStorage)
export const useThemeStore = create((set) => ({
  isDark: false, // initial value (light theme)
  toggle: () => set((s) => ({ isDark: !s.isDark })), // toggle action
  setDark: (v) => set({ isDark: v }), // direct setter
}))

/*
Notes:
- If you want persistence, combine with persist middleware similar to favStore.
- On app load you might want to check user's OS theme preference (prefers-color-scheme)
  and call setDark(true) accordingly.
*/
