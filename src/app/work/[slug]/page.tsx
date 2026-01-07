import { notFound } from "next/navigation";
import ProjectHero from "../../components/ProjectHero";
import ProjectMeta from "../../components/ProjectMeta";
import ProjectGallery from "../../components/ProjectGallery";
import ProjectLinks from "../../components/ProjectLinks";
import { projects } from "@/data/projects";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) return notFound();

  return (
    <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
      <ProjectHero
        title={project.title}
        category={project.category}
        description={project.longDescription}
      />

      <ProjectMeta
        role={project.role}
        client={project.client}
        duration={project.duration}
        tech={project.tech}
      />

      <ProjectGallery images={project.gallery} />

      <ProjectLinks links={project.links} />

      <div className="text-center border-t border-white/10 pt-16">
        <h3 className="text-3xl font-bold">Interested in a similar project?</h3>
        <p className="mt-4 text-slate-400">Let’s talk about your idea.</p>
        <a
          href="/contact"
          className="inline-block mt-8 px-8 py-4 bg-indigo-600 rounded-lg font-semibold"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
