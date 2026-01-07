import { services } from "@/data/services";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  return (
    <section className="px-6 md:px-12 py-32 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-20">
        <p className="text-indigo-400 text-sm uppercase tracking-wider mb-3">
          Services
        </p>

        <h1 className="text-4xl md:text-5xl font-semibold">
          What I can help you build
        </h1>

        <p className="text-slate-400 mt-6 text-lg">
          From enterprise-grade applications to immersive digital experiences, I
          help teams design, build, and scale meaningful products.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((s) => (
          <ServiceCard key={s.title} service={s} />
        ))}
      </div>
    </section>
  );
}
