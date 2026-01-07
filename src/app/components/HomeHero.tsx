"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="min-h-[85vh] flex items-center px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
          I build enterprise web apps,
          <br />
          mobile apps & playable games.
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl">
          9+ years of experience building React & Next.js platforms, Unity
          games, XR applications, and scalable tech solutions for enterprises
          and startups.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/work"
            className="px-6 py-3 bg-indigo-600 rounded-lg font-semibold hover:scale-105 transition"
          >
            View Work
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition"
          >
            Contact Me
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
