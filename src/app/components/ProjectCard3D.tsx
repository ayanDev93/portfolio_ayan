"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/data/projects";
import { getProjectImage } from "../utils/getProjectImage";

export default function ProjectCard3D({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      whileHover={{ rotateX: 8, rotateY: -8, scale: 1.04 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
      style={{ transformStyle: "preserve-3d" }}
    >
      <Link href={`/work/${project.slug}`}>
        <div className="relative h-52">
          <Image
            src={getProjectImage(project.image)}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-semibold">{project.title}</h3>

          <p className="text-slate-400 mt-2">{project.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}
