import Image from "next/image";

export default function ProjectGallery({ images }: { images?: string[] }) {
  if (!images || images.length === 0) return null;

  return (
    <section className="mb-20">
      <h3 className="text-xl font-semibold mb-6">Screenshots</h3>

      <div className="grid md:grid-cols-2 gap-6">
        {images.map((img) => (
          <div
            key={img}
            className="relative h-64 rounded-xl overflow-hidden border border-white/10"
          >
            <Image src={img} alt="" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
