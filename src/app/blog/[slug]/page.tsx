import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) return notFound();

  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold">{blog.title}</h1>
      <p className="text-slate-400 mt-3">{blog.date}</p>

      <article className="mt-10 text-lg leading-relaxed text-slate-300 whitespace-pre-line">
        {blog.content}
      </article>
    </section>
  );
}
