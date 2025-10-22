// ==========================
// UserList.jsx
// Purpose: Fetch and display a grid of users using useQuery. Allow favoriting via Zustand.
// ==========================
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import ProfileCard from './ProfileCard'
import { useFavStore } from '../store/favStore'

// fetchUsers: async function to GET users from a remote endpoint.
// This will be the queryFn passed to useQuery. Keeping it inside the module is okay;
// for larger projects separate API layer is recommended.
const fetchUsers = async () => {
  // Fetch user list
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  // If not ok, throw an Error so useQuery sets isError = true
  if (!res.ok) throw new Error('Failed to fetch')
  // parse json and return array of users
  return res.json()
}

export default function UserList() {
  // useQuery fetches data and manages cache for the key ['users'].
  // Returned values:
  // - data: the fetched users (or undefined while loading)
  // - isLoading: boolean for initial loading
  // - isError: boolean if query failed
  // - refetch: function to manually refetch the data
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['users'], // unique cache key for this data
    queryFn: fetchUsers, // function that returns a promise resolving to the data
  })

  // Use the favorites store (Zustand)
  // favs: array of favorited users
  // addFav: function to add a favorite
  // removeFav: function to remove a favorite
  const { favs, addFav, removeFav } = useFavStore()

  // UI: loading / error states
  if (isLoading) return <div className="p-6">Loading users...</div>
  if (isError) return <div className="p-6">Error loading users</div>

  // toggleFav: helper that toggles favorite state for a given user.
  // Uses id to check existence to avoid duplicate favorites.
  const toggleFav = (user) => {
    const exists = favs.find((f) => f.id === user.id)
    if (exists) removeFav(user.id)
    else addFav(user)
  }

  // Render header and grid of ProfileCard components
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Users</h2>

        {/* Manual refresh button — useful when underlying data changes on server */}
        <button className="px-3 py-2 border rounded" onClick={() => refetch()}>
          🔄 Refresh
        </button>
      </div>

      {/* Grid layout — responsive with Tailwind classes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {data.map((u) => (
          // For each user create ProfileCard.
          // isFav is determined by checking if user.id exists in favs.
          <ProfileCard
            key={u.id}
            user={u}
            onFav={toggleFav}
            isFav={!!favs.find((f) => f.id === u.id)}
          />
        ))}
      </div>
    </div>
  )
}
