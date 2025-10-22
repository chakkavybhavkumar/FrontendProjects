// ==========================
// favStore.js
// Purpose: Manage user's favorite list using Zustand, persisted to localStorage.
// ==========================
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// create + persist: creates a global store and saves it to localStorage under the name 'fav-storage'.
// persist middleware ensures favorites survive page reloads.
// create + persist ద్వారా global store సృష్టించి localStorage లో సేవ్ చేస్తుంది.
export const useFavStore = create(
  persist(
    (set) => ({
      // favs: array holding user objects that were favorited.
      favs: [],

      // addFav: appends a user object to favs array.
      // We use functional set((s) => ...) to ensure we always read the latest state.
      addFav: (user) => set((s) => ({ favs: [...s.favs, user] })),

      // removeFav: filter out by id to remove a favorite
      removeFav: (id) => set((s) => ({ favs: s.favs.filter((u) => u.id !== id) })),

      // clear: reset favorites to empty array
      clear: () => set({ favs: [] }),
    }),
    { name: 'fav-storage' } // key used in localStorage
  )
)

/*
Notes & best practices:
- Persisting the full user object duplicates server data (store minimal data like id, name).
- When storing objects, consider updates: if server user data changes, local persisted user might be stale.
- You can store only IDs and fetch details on demand, or reconcile server changes during app load.
- Ensure sensitive data is not stored to localStorage.
*/
