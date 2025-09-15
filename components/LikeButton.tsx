"use client";
import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="mx-auto px-3 bg-purple-900 text-white rounded-xl hover:bg-purple-800 transition flex items-center gap-2"
    >
    Curtir {likes > 0 && <span>({likes})</span>} 🤍
    </button>
  );
}
