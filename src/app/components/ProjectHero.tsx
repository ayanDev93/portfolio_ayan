"use client";

import { motion } from "framer-motion";

export default function ProjectHero({
  title,
  category,
  description,
}: {
  title: string;
  category: string;
  description: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <p className="text-indigo-400 uppercase tracking-wide text-sm">
        {category}
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mt-2">{title}</h1>

      <p className="mt-6 text-lg text-slate-400 max-w-3xl">{description}</p>
    </motion.section>
  );
}
