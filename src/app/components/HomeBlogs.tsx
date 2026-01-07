import { blogs } from "@/data/blogs";
import Link from "next/link";

export default function HomeBlogs() {
  return (
    <section className="px-6 md:px-12 py-20 border-t border-white/10">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Latest Insights</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.slug}
            className="p-6 bg-white/5 rounded-xl border border-white/10"
          >
            <p className="text-sm text-slate-400">{blog.date}</p>

            <h3 className="text-xl font-semibold mt-2">{blog.title}</h3>

            <p className="text-slate-400 mt-3">{blog.excerpt}</p>

            <Link
              href={`/blog/${blog.slug}`}
              className="inline-block mt-4 text-indigo-400"
            >
              Read more →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
