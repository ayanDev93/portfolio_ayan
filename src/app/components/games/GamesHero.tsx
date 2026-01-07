"use client";

import { motion } from "framer-motion";

export default function GamesHero() {
  return (
    <section className="relative py-32 px-6 text-center">
      {/* Color blast */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/40 via-purple-500/40 to-cyan-500/40 blur-3xl" />
      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-bold">🎮 Play My Games</h1>

        <p className="text-xl text-slate-200 mt-6">
          Real, playable web game demos built with JavaScript, Canvas, and Unity
          WebGL.
        </p>

        <p className="text-slate-400 mt-4">
          No videos. No screenshots. Click and play.
        </p>
      </motion.div>
    </section>
  );
}
