// ==========================
// AddUser.jsx
// Purpose: Demonstrates a simple mutation (POST) using React Query.
// Shows loading / success / error UI and invalidates the "users" query on success.
// ==========================

// Import React (JSX support). In modern setups you may not need this if using the new JSX transform,
// but importing is still common and explicit.
// React ని ఇంపోర్ట్ చేయడం — JSX వాడటానికి అవసరం.
// గమనిక: కొత్త JSX transform ఉంటే explicit React import అవసరం కాకపోవచ్చు.
import React from 'react'

// Import hooks from TanStack Query for mutations and cache control.
// useMutation → perform POST/PUT/DELETE operations.
// useQueryClient → interact with the QueryClient (cache invalidation, set/get queryData).
// TanStack Query నుండి hooks దిగుమతి — mutations మరియు cache నియంత్రణ కోసం.
// useMutation → POST/PUT/DELETE లాంటి operations కోసం.
// useQueryClient → cache (QueryClient) తో పని చేయడానికి.
import { useMutation, useQueryClient } from '@tanstack/react-query'

// --------------------
// API helper: addUserToApi
// --------------------

// Define an async function that sends a POST request to the API endpoint.
// This is the mutation function passed to useMutation. Keeping it external helps testing
// and reusability (you can call it outside of React, or mock it).
// POST అభ్యర్థన పంపే async ఫంక్షన్. ఇది useMutation కి ఇస్తారు.
// దీన్ని వెలుపల నిర్వచించడం పరీక్షలు మరియు పునఃఉపయోగం కోసం మంచిది.
const addUserToApi = async (user) => {
  // Call fetch with method POST; convert the JS object to JSON using JSON.stringify.
  // Provide Content-Type header to indicate JSON body.
  // fetch తో POST చేస్తున్నాం; JS object ను JSON.stringify తో మారుస్తాం.
  // Content-Type header ద్వారా సర్వర్ కు JSON వస్తుందని తెలియజేస్తాం.
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  })

  // If response status is not in 200-299 range, treat it as an error.
  // This forces the caller (React Query) to go into error state, so onError/onSettled run.
  // res.ok false అయితే error గా పరిగణించాలి — ఇది onError కి కారణమవుతుంది.
  if (!res.ok) throw new Error('Failed to add')

  // Parse and return JSON. The resolved value is available as mutation.result (or in onSuccess).
  // JSON_PARSE చేసి తిరిగి ఇవ్వడం — ఇది mutation పాస్ చేసిన తర్వాత లభిస్తుంది.
  return res.json()
}

// Component: AddUser
// Exports a small UI with a button to add a demo user.
// The component shows stateful feedback using mutation.isLoading / isError / isSuccess.
// AddUser కాంపోనెంట్ — ఒక బటన్ తో డెమో యూజర్ జోడించే UI. మ్యూటేషన్ స్టేటస్ చూపిస్తుంది.
export default function AddUser() {
  // Get QueryClient instance so we can invalidate the 'users' cache after success.
  // QueryClient ని పొందడం — సక్సెస్ తర్వాత users cache invalidate చేయడానికి.
  const qc = useQueryClient()

  // Create a mutation using useMutation.
  // - mutationFn: the async function to call (addUserToApi)
  // - onSuccess: callback when the server returns success; here we invalidate ['users'] so the list refreshes.
  // You can also use onMutate (for optimistic updates), onError (rollback), onSettled (always run).
  // useMutation సెట్ చేయడం:
  // - mutationFn: హ్యాండ్లర్ ఫంక్షన్
  // - onSuccess: సక్సెస్ వచ్చినప్పుడు cache invalidate చేయటం (ఇక్కడ ['users'])
  const mutation = useMutation({
    mutationFn: addUserToApi,
    onSuccess: () => {
      // Invalidate the 'users' query so other components (UserList) will refetch fresh data.
      // invalidateQueries→ ఉన్న cache ను పాడుచేసి refetch కి కారణమవుతుంది.
      qc.invalidateQueries(['users'])
    },
  })

  // handleAdd builds a new user object and calls mutation.mutate(newUser).
  // mutate triggers the mutationFn with provided variables.
  // This function is synchronous (it triggers the mutation); mutation.mutate can accept options too.
  // handleAdd ఒక 새로운 user object తయారు చేసి mutation.mutate() పిలుస్తుంది.
  const handleAdd = async () => {
    const newUser = { name: 'New User', email: 'new@example.com' }
    // Trigger the mutation — the mutationFn will run and React Query will manage the state.
    // మ్యూటేషన్ ని ప్రేరేపించడం — mutationFn నడుస్తుంది, మరియు React Query స్టేటు నిర్వహిస్తుంది.
    mutation.mutate(newUser)
  }

  // Render the simple UI:
  // - A button that triggers handleAdd
  // - Conditional text showing loading / error / success
  // UI: బటన్ + మ్యూటేషన్ స్టేటస్ చూపించే టెక్స్ట్
  return (
    <div className="p-6">
      {/* Button triggers handleAdd. Disabled state not used here but could be controlled by mutation.isLoading */}
      {/* బటన్ handleAdd ని ట్రిగ్గర్ చేస్తుంది. డిసేబుల్ చేయాలంటే mutation.isLoading ఉపయోగించండి */}
      <button onClick={handleAdd} className="px-3 py-2 border rounded">
        ➕ Add User
      </button>

      {/* Feedback to user about mutation status */}
      {/* మ్యూటేషన్ స్టేటస్ గురించి ఫీడ్బ్యాక్ చూపించడం */}
      {mutation.isLoading && <p className="text-sm mt-2">Adding...</p>}
      {mutation.isError && <p className="text-sm mt-2 text-red-500">Error adding user</p>}
      {mutation.isSuccess && <p className="text-sm mt-2 text-green-500">Added (demo)</p>}
    </div>
  )
}
