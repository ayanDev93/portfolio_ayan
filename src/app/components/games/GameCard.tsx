"use client";

import type { GameItem } from "@/data/game";
import { motion } from "framer-motion";

interface GameCardProps {
  game: GameItem;
  onPlay: (type: GameItem["type"]) => void;
}

export default function GameCard({ game, onPlay }: GameCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="relative rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${game.color}`} />

      <div className="relative p-8 bg-black/40 backdrop-blur h-full flex flex-col">
        <h3 className="text-2xl font-bold">{game.title}</h3>
        <p className="text-white/80 mt-3 flex-grow">{game.desc}</p>

        <button
          onClick={() => onPlay(game.type)}
          className="mt-6 px-5 py-3 bg-black/80 rounded-lg font-semibold hover:bg-black"
        >
          ▶ Play Now
        </button>
      </div>
    </motion.div>
  );
}
