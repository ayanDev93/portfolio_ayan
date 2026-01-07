"use client";
import { useState } from "react";

const cards = ["🍎", "🍌", "🍇", "🍎", "🍌", "🍇"];

export default function MemoryGame() {
  const [open, setOpen] = useState<number[]>([]);

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <div
          key={i}
          onClick={() => setOpen([...open, i])}
          className="h-20 flex items-center justify-center bg-white/10 rounded-lg cursor-pointer"
        >
          {open.includes(i) ? card : "❓"}
        </div>
      ))}
    </div>
  );
}
