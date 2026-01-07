"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaMobileAlt,
  FaUnity,
  FaPenFancy,
  FaCogs,
} from "react-icons/fa";
import { SiReact } from "react-icons/si";
import type { Service } from "@/data/services";

/* Icon map with proper typing */
const iconMap: Record<string, React.ReactNode> = {
  "React Web Development": <FaReact size={26} />,
  "React Native Mobile App Development": <SiReact size={26} />,
  "Mobile App Development": <FaMobileAlt size={26} />,
  "Unity Game Development": <FaUnity size={26} />,
  "Business Content Writing": <FaPenFancy size={26} />,
  "Tech Solutions & Consulting": <FaCogs size={26} />,
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="glow-card rounded-2xl"
    >
      <div className="rounded-2xl p-[1px] bg-gradient-to-r from-indigo-500/60 to-purple-500/60 h-full">
        {/* 👇 Make this a flex column */}
        <div className="relative h-full rounded-2xl bg-black/70 backdrop-blur-xl p-8 overflow-hidden flex flex-col">
          {/* Icon */}
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
            {iconMap[service.title]}
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold">{service.title}</h3>

          {/* Description grows naturally */}
          <p className="text-slate-400 mt-4 leading-relaxed">{service.desc}</p>

          {/* 👇 CTA pushed to bottom */}
          <div className="mt-auto pt-6 flex gap-3">
            <a
              href={`/services/${service.slug}`}
              className="text-sm px-4 py-2 rounded-md bg-indigo-600 font-medium"
            >
              Learn More
            </a>

            <a
              href="https://wa.me/919051635514"
              target="_blank"
              className="text-sm px-4 py-2 rounded-md border border-white/20"
            >
              Discuss
            </a>
          </div>

          {/* Inner hover glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-400/10 via-transparent to-purple-400/10 opacity-0 hover:opacity-100 transition pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
}
