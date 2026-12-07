"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className="mt-4 rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
