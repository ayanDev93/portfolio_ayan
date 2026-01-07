import { projects } from "@/data/projects";
import ProjectCard3D from "./ProjectCard3D";
import Link from "next/link";

export default function HomeProjects() {
  const featured = projects.slice(0, 3); // pick top 3

  return (
    <section className="px-6 md:px-12 py-20">
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Selected Work</h2>

        <Link href="/work" className="text-indigo-400 hover:underline">
          View all →
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((project) => (
          <ProjectCard3D key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
