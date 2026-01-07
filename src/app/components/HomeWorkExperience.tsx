"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function HomeWorkExperience() {
  const featured = projects.slice(0, 4);

  return (
    <section className="px-6 md:px-12 py-28">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">
        Work Experience
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        {featured.map((project) => (
          <motion.div
            key={project.slug}
            whileHover={{ scale: 1.025 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            className="glow-card rounded-2xl"
          >
            {/* Gradient border */}
            <div className="rounded-2xl p-[1px] bg-gradient-to-r from-purple-600 to-indigo-600">
              {/* Glass card */}
              <div className="relative h-full rounded-2xl bg-black/70 backdrop-blur-xl p-8 overflow-hidden">
                {/* Inner soft glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-indigo-500/10 pointer-events-none" />

                <h3 className="text-2xl font-semibold relative z-10">
                  {project.title}
                </h3>

                <p className="text-slate-400 mt-4 relative z-10">
                  {project.description}
                </p>

                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 mt-6 text-indigo-400 relative z-10"
                >
                  More Details...
                  <span>→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
