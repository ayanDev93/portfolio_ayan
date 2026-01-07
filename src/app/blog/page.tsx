import { blogs } from "../../data/blogs";
import Link from "next/link";

export default function Blog() {
  return (
    <section className="p-10 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>

      <div className="space-y-6">
        {blogs.map((b) => (
          <div key={b.slug} className="p-6 bg-white/5 rounded-xl">
            <h3 className="text-xl font-semibold">{b.title}</h3>
            <p className="text-slate-400 mt-2">{b.excerpt}</p>
            <Link href={`/blog/${b.slug}`} className="text-indigo-400">
              Read more →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
