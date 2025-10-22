// ==========================
// main.jsx
// Purpose: Application entry — set up React root and React Query provider.
// ==========================
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css' // Tailwind styles (ensure Tailwind compiled into this)
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Create a QueryClient instance. This central object manages caching, retries, defaults, etc.
// You can configure default options here (staleTime, retry, refetchOnWindowFocus).
// Example: new QueryClient({ defaultOptions: { queries: { staleTime: 1000*60 } }})
const queryClient = new QueryClient()

// Mount the app in the DOM and wrap with QueryClientProvider so useQuery/useMutation can access it.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
)
/*
✅ Extra detailed usage notes (why & alternatives) — read these after the code

React Query: useQuery / useMutation

Why used: simplifies data fetching, caching, revalidation, and server-state sync. Reduces manual loading/error state management.

Alternatives: manual fetch + useState/useEffect, SWR (another library), Apollo (if GraphQL).

Best practices:

Use queryKey arrays to namespace queries.

Configure staleTime if data doesn't change often.

Use onMutate + optimistic update for quicker UX; remember rollback in onError.

Prefer invalidateQueries or setQueryData to keep cache consistent.

Zustand

Why used: tiny, fast global state with minimal boilerplate. Works well for small to medium global state like theme, favorites.

Alternatives: Redux, Context + useReducer, recoil, jotai.

Persist: persist middleware helps keep state across reloads, but be mindful of stale or sensitive data.

Best practices: store minimal data; store IDs not entire objects for denormalization and easier server sync.

Tailwind & Dark Mode

We toggle document.documentElement.classList.toggle('dark') because Tailwind's dark mode (class strategy) checks the presence of .dark on a parent (commonly <html>).

Alternative: use media strategy for following OS theme, or use CSS variables.

Error Handling

Currently we throw an Error for non-OK responses to drive isError. In production:

Show helpful validation errors from server.

Use try/catch when calling mutation.mutateAsync if you need to await result.

Avoid alert() for friendly UX; use toast/snackbar.

Performance

Avoid persisting large objects to localStorage — store ids or small metadata.

Use staleTime to reduce network calls if data is mostly static.

Use React.memo or stable handlers (useCallback) if child components re-render unnecessarily.
*/ 