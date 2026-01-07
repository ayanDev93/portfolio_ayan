"use client";

import { motion } from "framer-motion";

export default function Hero3D() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ rotateX: 25, rotateY: -25, opacity: 0 }}
        animate={{ rotateX: 0, rotateY: 0, opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="p-12 rounded-2xl bg-white/5 backdrop-blur border border-white/10 shadow-xl text-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <h1 className="text-5xl font-bold tracking-tight">Ayan Guha</h1>
        <p className="mt-4 text-slate-300">React • Mobile • Game Developer</p>
        <p className="mt-2 text-slate-400 max-w-md">
          Building scalable web apps, mobile apps and interactive game
          experiences.
        </p>
      </motion.div>
    </section>
  );
}
