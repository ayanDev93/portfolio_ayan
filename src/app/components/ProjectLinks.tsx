export default function ProjectLinks({
  links,
}: {
  links?: {
    web?: string;
    android?: string;
    ios?: string;
  };
}) {
  if (!links) return null;

  return (
    <section className="mb-20">
      <h3 className="text-xl font-semibold mb-4">Project Links</h3>

      <div className="flex flex-wrap gap-4">
        {links.web && (
          <a
            href={links.web}
            target="_blank"
            className="px-5 py-2 bg-indigo-600 rounded-lg"
          >
            Website
          </a>
        )}

        {links.android && (
          <a
            href={links.android}
            target="_blank"
            className="px-5 py-2 bg-green-600 rounded-lg"
          >
            Android
          </a>
        )}

        {links.ios && (
          <a
            href={links.ios}
            target="_blank"
            className="px-5 py-2 bg-blue-600 rounded-lg"
          >
            iOS
          </a>
        )}
      </div>
    </section>
  );
}
