"use client";
import { useState } from "react";

export default function ClickerGame() {
  const [score, setScore] = useState(0);

  return (
    <div className="p-6 bg-white/5 rounded-xl text-center border border-white/10">
      <p className="text-xl">Score: {score}</p>
      <button
        onClick={() => setScore(score + 1)}
        className="mt-4 px-6 py-3 bg-indigo-600 rounded"
      >
        Click Me
      </button>
    </div>
  );
}
