// ==========================
// App.jsx
// Purpose: Main layout combining ThemeToggle, AddUser, UserList and a favorites header.
// ==========================
import React from 'react'
import ThemeToggle from './components/ThemeToggle'
import UserList from './components/UserList'
import AddUser from './components/AddUser'
import { useThemeStore } from './store/themeStore'
import { useFavStore } from './store/favStore'

// Top-level App component — reads global state and renders main layout.
export default function App() {
  // Read theme and favorites from global stores.
  // These calls subscribe the component to changes in the stores.
  const { isDark } = useThemeStore() // read theme boolean
  const { favs, clear } = useFavStore() // read favorites and clear action

  // Render the page; CSS classes switch by isDark for background/text.
  // Tailwind classes are used — ensure Tailwind configured with 'dark' strategy using class.
  return (
    <div className={isDark ? 'dark bg-gray-900 text-white min-h-screen' : 'bg-gray-50 text-black min-h-screen'}>
      <header className="max-w-6xl mx-auto p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">👥 User Dashboard</h1>

        {/* Right-side header: favorites count, clear button, theme toggle */}
        <div className="flex gap-3 items-center">
          {/* Show number of favorited users */}
          <div className="text-sm">Favorites: {favs.length}</div>

          {/* Clear favorites — calls clear from zustand store */}
          <button onClick={() => clear()} className="px-2 py-1 border rounded text-sm">
            Clear Favs
          </button>

          {/* Theme toggle component */}
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        {/* Add user UI and the user list */}
        <AddUser />
        <UserList />
      </main>

      <footer className="max-w-6xl mx-auto p-6 text-center text-sm text-gray-400">
        Built with React Query + Zustand + Tailwind
      </footer>
    </div>
  )
}
