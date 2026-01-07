"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { FiExternalLink } from "react-icons/fi";

interface Props {
  project: Project;
}

export default function FeaturedProject({ project }: Props) {
  return (
    <section className="relative px-6 md:px-12 py-36 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-indigo-900/40" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[160px]" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-indigo-400 uppercase tracking-wider mb-4">
            Featured Project
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
            {project.title}
          </h2>

          {/* Glass description */}
          <div className="mt-10 max-w-xl glow-card rounded-2xl">
            <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-6">
              <p className="text-slate-300 leading-relaxed">
                {project.longDescription}
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 flex items-center gap-6">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 text-indigo-400 hover:underline"
            >
              View Case Study <FiExternalLink />
            </Link>

            {project.links?.web && (
              <a
                href={project.links.web}
                target="_blank"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white"
              >
                Live Preview <FiExternalLink />
              </a>
            )}
          </div>
        </div>

        {/* RIGHT PREVIEW */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
            <Image
              src={project.image || "/projects/dummy.png"}
              alt={project.title}
              width={900}
              height={600}
              className="object-cover"
              priority
            />
          </div>

          {/* Frame glow */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
