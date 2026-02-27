"use client";

import { motion, AnimatePresence } from "framer-motion";
import FlappyBird from "./games/FlappyBird";
import type { GameType } from "@/data/game";
import MarioGame from "./phaser/MarioGame";
import { useEffect } from "react";

interface Props {
  activeGame: GameType | null;
  onClose: () => void;
}

export default function GameModal({ activeGame, onClose }: Props) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      {activeGame && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white text-xl"
          >
            ✕
          </button>

          <div className="bg-black p-6 rounded-xl">
            {activeGame === "flappy" && <FlappyBird onExit={onClose} />}
            {/* {activeGame === "mario" && <MarioGame onExit={onClose} />} */}

            {/* mario & puzzle later */}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
