import { projects } from "@/data/projects";
import ProjectCard3D from "../components/ProjectCard3D";

export default function Work() {
  return (
    <section className="p-10 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-10">Projects</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <ProjectCard3D key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
