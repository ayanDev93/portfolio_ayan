import Image from "next/image";
import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  // pick the best available link
  const projectLink =
    project.links?.web ?? project.links?.android ?? project.links?.ios;

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:scale-[1.02] transition">
      <div className="relative h-48">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="text-slate-400 mt-2">{project.description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-black/40 rounded">
              {t}
            </span>
          ))}
        </div>

        {projectLink && (
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-indigo-400 underline"
          >
            Visit Project →
          </a>
        )}
      </div>
    </div>
  );
}
