"use client";

import { useState } from "react";
import GamesHero from "@/app/components/games/GamesHero";
import GameGrid from "@/app/components/games/GameGrid";
import GameModal from "@/app/components/games/GameModal";
import type { GameItem, GameType } from "@/data/game";

const games: GameItem[] = [
  {
    title: "Flappy Bird",
    desc: "Canvas-based physics & collision demo",
    color: "from-yellow-400 to-orange-500",
    type: "flappy",
  },
  // {
  //   title: "Mini Mario",
  //   desc: "Platformer mechanics demo",
  //   color: "from-red-500 to-pink-500",
  //   type: "mario",
  // },
  // {
  //   title: "Puzzle Blocks",
  //   desc: "Logic & state-based puzzle",
  //   color: "from-green-400 to-emerald-500",
  //   type: "puzzle",
  // },
];

export default function GamesPageClient() {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);

  return (
    <>
      <GamesHero />
      <GameGrid games={games} onPlay={setActiveGame} />
      <GameModal activeGame={activeGame} onClose={() => setActiveGame(null)} />
    </>
  );
}
