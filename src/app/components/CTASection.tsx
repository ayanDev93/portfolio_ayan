import Link from "next/link";

export default function CTASection() {
  return (
    <section className="px-6 md:px-12 py-24 text-center border-t border-white/10">
      <h2 className="text-4xl md:text-5xl font-bold">
        Let’s build something impactful.
      </h2>

      <p className="mt-6 text-slate-400 text-lg">
        Available for freelance, consulting, and full-time opportunities.
      </p>

      <div className="mt-10">
        <Link
          href="/contact"
          className="px-8 py-4 bg-indigo-600 rounded-lg font-semibold hover:scale-105 transition"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}
