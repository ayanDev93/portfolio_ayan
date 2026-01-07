"use client";

import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaUnity, FaDatabase } from "react-icons/fa";
import { SiNextdotjs, SiSharp, SiTailwindcss } from "react-icons/si";

const tech = [
  {
    icon: <FaReact size={28} />,
    label: "React",
    desc: "Component-driven UI development",
  },
  {
    icon: <SiNextdotjs size={28} />,
    label: "Next.js",
    desc: "Full-stack React & performance optimization",
  },
  {
    icon: <FaUnity size={28} />,
    label: "Unity",
    desc: "Game & XR development",
  },
  {
    icon: <SiSharp size={28} />,
    label: "C#",
    desc: "Gameplay & system logic",
  },
  {
    icon: <FaNodeJs size={28} />,
    label: "Node.js",
    desc: "Backend APIs & integrations",
  },
  {
    icon: <SiTailwindcss size={28} />,
    label: "Tailwind",
    desc: "Modern design systems",
  },
  {
    icon: <FaDatabase size={28} />,
    label: "Databases",
    desc: "MongoDB & relational data",
  },
];

export default function HomeTechOrbit() {
  return (
    <section className="px-6 md:px-12 py-36 text-center overflow-hidden">
      {/* Soft intro */}
      <p className="text-slate-400 text-lg mb-6">
        I enjoy working at the intersection of design, engineering, and impact.
      </p>

      {/* Main statement */}
      <h2 className="text-4xl md:text-5xl font-semibold max-w-4xl mx-auto leading-tight">
        I’m looking to grow as a{" "}
        <span className="text-indigo-400">developer and technical leader</span>,
        building scalable products that create real-world impact.
      </h2>

      {/* Radial system */}
      <div className="relative mt-28 flex justify-center">
        {/* Orbit container */}
        <motion.div
          className="relative w-[420px] h-[420px]"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 40,
            ease: "linear",
          }}
          whileHover={{ rotate: 0 }}
        >
          {/* Orbit ring */}
          <div className="absolute inset-0 rounded-full border border-indigo-500/20" />

          {/* Center core */}
          <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-indigo-600 flex items-center justify-center text-4xl font-bold shadow-xl">
            Σ
          </div>

          {/* Tech nodes */}
          {tech.map((item, i) => {
            const angle = (360 / tech.length) * i;
            return (
              <div
                key={item.label}
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `rotate(${angle}deg) translateX(190px) rotate(-${angle}deg)`,
                }}
              >
                <div className="group relative">
                  <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white shadow-md hover:scale-110 transition">
                    {item.icon}
                  </div>

                  {/* Tooltip */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-16 opacity-0 group-hover:opacity-100 transition pointer-events-none">
                    <div className="bg-black/80 text-sm text-white px-3 py-2 rounded-md whitespace-nowrap">
                      <strong>{item.label}</strong>
                      <div className="text-slate-400 text-xs">{item.desc}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
