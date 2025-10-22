// ==========================
// ProfileCard.jsx
// Purpose: Presentational component to display a user's details and a Favorite button.
// ==========================
import React from 'react'

// ProfileCard receives props: user (object), onFav (callback), isFav (boolean).
// - user: object with name, email, phone, id, etc.
// - onFav: function invoked when the favorite button is clicked.
// - isFav: boolean indicating whether this user is currently favorited.
// ProfileCard కి props లాగే user, onFav, isFav వస్తాయి.
export default function ProfileCard({ user, onFav, isFav }) {
  // Render a simple card. Tailwind classes are used for styling.
  // The favorite button calls onFav(user) and toggles the display based on isFav.
  // సరళమైన కార్డ్‌ను రేండ్ర్ చేస్తుంది. ఫేవరైట్ బటన్ onFav(user) పిలుస్తుంది.
  return (
    <div className="p-4 card-shadow bg-white dark:bg-gray-800 text-black dark:text-white">
      {/* User's name */}
      {/* యూజర్ పేరు */}
      <h3 className="font-semibold">{user.name}</h3>

      {/* User's email */}
      {/* ఇమెయిల్ */}
      <p className="text-sm">{user.email}</p>

      {/* User's phone (optional) */}
      {/* ఫోన్ (ఐచ్ఛికం) */}
      <p className="text-xs text-gray-500">{user.phone}</p>

      {/* Favorite toggle button */}
      {/* ఫేవరైట్ టోగుల్ బటన్ */}
      <div className="mt-3 flex gap-2">
        <button onClick={() => onFav(user)} className="px-2 py-1 border rounded">
          {/* Show filled star if favorited, else empty star */}
          {/* ఫేవవైటెడ్ అయితే పూర్తి స్టార్ చూపించు, లేనప్పుడు ఖాళీ స్టార్ */}
          {isFav ? '★ Favorited' : '☆ Favorite'}
        </button>
      </div>
    </div>
  )
}
