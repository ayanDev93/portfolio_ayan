"use client";

import { useEffect, useRef } from "react";
import * as Phaser from "phaser";
import MainScene from "./scenes/MainScene";

interface Props {
  onExit: () => void;
}

export default function MarioGame({ onExit }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      width: 800,
      height: 500,
      parent: containerRef.current,
      backgroundColor: "#1e293b", // 👈 visible background
      physics: {
        default: "arcade",
        arcade: {
          gravity: { x: 0, y: 900 },
          debug: false,
        },
      },
      scene: [MainScene],
    });

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        game.destroy(true);
        onExit();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      game.destroy(true);
    };
  }, [onExit]);

  return (
    <div className="relative flex justify-center">
      <div
        ref={containerRef}
        className="w-[800px] h-[500px] bg-slate-800 rounded-xl overflow-hidden shadow-2xl"
      />

      <button
        onClick={onExit}
        className="absolute top-4 right-4 px-4 py-2 bg-red-600 rounded-lg text-white font-semibold hover:bg-red-700"
      >
        Exit
      </button>
    </div>
  );
}
