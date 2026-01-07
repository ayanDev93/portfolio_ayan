"use client";

import GameCard from "./GameCard";
import type { GameItem } from "@/data/game";

interface Props {
  games: GameItem[];
  onPlay: (type: GameItem["type"]) => void;
}

export default function GameGrid({ games, onPlay }: Props) {
  return (
    <section className="px-6 py-24 max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
      {games.map((game) => (
        <GameCard key={game.title} game={game} onPlay={onPlay} />
      ))}
    </section>
  );
}
