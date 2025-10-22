// ==========================
// ThemeToggle.jsx
// Purpose: Toggle application theme (light/dark) using Zustand store + DOM class.
// Notes: We toggle both Zustand state and the document.documentElement 'dark' class
// so Tailwind's dark: utilities work. Persisting this choice requires storing isDark in localStorage.
// ==========================
import React from 'react'
import { useThemeStore } from '../store/themeStore' // Zustand hook

export default function ThemeToggle() {
  // Destructure state and action from Zustand store.
  // isDark: boolean flag — whether dark mode is active.
  // toggle: function to flip isDark in store.
  // Zustand state accessed via custom hook useThemeStore.
  const { isDark, toggle } = useThemeStore()

  // Render a button. On click:
  // 1) toggle Zustand store boolean so other components can reactively read it.
  // 2) toggle 'dark' class on documentElement (html element) so CSS dark: classes apply.
  // మీరు store అప్డేట్ చేస్తే కంపోనెంట్స్ రీరెండర్ అవుతాయి; DOM class తగినట్లు మార్చాలి.
  return (
    <button
      className="px-3 py-2 rounded-md border"
      onClick={() => {
        // Flip Zustand state
        toggle() // Zustand state లో isDark ను పేరంమార్చు
        // Add/remove 'dark' class on <html> so Tailwind dark styles are applied globally.
        // Tailwind uses the presence of 'dark' class on root to enable dark: variants.
        document.documentElement.classList.toggle('dark')
      }}
    >
      {isDark ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}
