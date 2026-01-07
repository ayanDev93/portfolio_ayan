import { services } from "@/data/services";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) return notFound();

  return (
    <section className="px-6 md:px-12 py-32 max-w-4xl mx-auto">
      <p className="text-indigo-400 uppercase tracking-wider text-sm mb-4">
        Service
      </p>

      <h1 className="text-4xl md:text-5xl font-semibold">{service.title}</h1>

      <p className="text-slate-400 mt-6 text-lg">{service.longDesc}</p>

      {/* Highlights */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">What I deliver</h3>

        <ul className="grid md:grid-cols-2 gap-4">
          {service.highlights.map((h) => (
            <li
              key={h}
              className="p-4 rounded-lg bg-white/5 border border-white/10"
            >
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="mt-20 border-t border-white/10 pt-12 text-center">
        <h3 className="text-2xl font-semibold">Interested in this service?</h3>

        <p className="text-slate-400 mt-4">
          Let’s discuss your requirements and timelines.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/contact"
            className="px-6 py-3 bg-indigo-600 rounded-lg font-semibold"
          >
            Discuss Project
          </Link>

          <a
            href="https://wa.me/919051635514"
            target="_blank"
            className="px-6 py-3 border border-white/20 rounded-lg"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
