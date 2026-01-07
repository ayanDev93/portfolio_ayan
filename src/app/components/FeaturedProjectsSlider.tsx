"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface Props {
  projects: Project[];
}

export default function FeaturedProjectsSlider({ projects }: Props) {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % featured.length),
      7000
    );
    return () => clearInterval(timer);
  }, [featured.length]);

  const project = featured[index];

  return (
    <section className="relative px-6 md:px-12 py-36 overflow-hidden">
      {/* Noise overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] bg-[url('/noise.png')] mix-blend-overlay" />

      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[160px]" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-indigo-400 uppercase tracking-wider mb-4">
            Featured Project
          </p>

          <AnimatePresence mode="wait">
            <motion.h2
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="text-4xl md:text-5xl font-semibold leading-tight"
            >
              {project.title}
            </motion.h2>
          </AnimatePresence>

          {/* Description */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.slug + "-desc"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-10 max-w-xl glow-card rounded-2xl"
            >
              <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
                <p className="text-slate-300 leading-relaxed">
                  {project.longDescription}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div className="mt-8 flex gap-6">
            <Link
              href={`/work/${project.slug}`}
              className="text-indigo-400 hover:underline"
            >
              View Case Study →
            </Link>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <Image
              src={project.image || "/projects/dummy.png"}
              alt={project.title}
              width={900}
              height={600}
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation dots */}
      <div className="relative mt-12 flex justify-center gap-3">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === index ? "bg-indigo-400" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
