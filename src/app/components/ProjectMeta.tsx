export default function ProjectMeta({
  role,
  client,
  duration,
  tech,
}: {
  role?: string;
  client?: string;
  duration?: string;
  tech: string[];
}) {
  return (
    <section className="grid md:grid-cols-2 gap-10 mb-16">
      <div>
        <h3 className="text-xl font-semibold mb-4">Project Details</h3>

        <ul className="space-y-2 text-slate-400">
          {role && (
            <li>
              <strong>Role:</strong> {role}
            </li>
          )}
          {client && (
            <li>
              <strong>Client:</strong> {client}
            </li>
          )}
          {duration && (
            <li>
              <strong>Duration:</strong> {duration}
            </li>
          )}
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>

        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="px-3 py-1 bg-white/10 rounded text-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
