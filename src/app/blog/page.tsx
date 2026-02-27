import { blogs } from "@/data/blogs";
import Link from "next/link";

export default function Blog() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold mb-12">Latest Tech Articles ✨</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((b) => (
          <article
            key={b.slug}
            className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:scale-[1.02]"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition pointer-events-none" />

            <div className="relative z-10">
              <p className="text-sm text-slate-400">{b.date}</p>

              <h2 className="text-2xl font-semibold mt-2">{b.title}</h2>

              <p className="text-slate-400 mt-3">{b.excerpt}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {b.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-indigo-500/20 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blog/${b.slug}`}
                className="inline-block mt-6 text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
