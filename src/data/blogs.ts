export interface Blog {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  content: string;
  tags?: string[];
}

export const blogs: Blog[] = [
  {
    slug: "react-19-whats-new",
    title: "What’s New in React 19",
    excerpt:
      "A practical overview of the biggest changes in React 19 and how they impact real-world apps.",
    date: "Jan 2026",
    tags: ["React", "Frontend"],
    content: `
React 19 introduces major improvements for performance and developer experience.

Key highlights:
- React Compiler
- Improved Server Components
- Better suspense handling
- Faster rendering patterns

Real-world impact:
React apps become easier to optimize without manual micro-optimizations.
    `,
  },

  {
    slug: "nextjs-16-performance",
    title: "Next.js 16 Performance Improvements",
    excerpt:
      "Why Next.js 16 is a major leap for production-grade applications.",
    date: "Jan 2026",
    tags: ["Next.js", "Performance"],
    content: `
Next.js 16 improves build speed and streaming performance.

Highlights:
- Turbopack improvements
- Better caching
- Faster server rendering
- Smarter static generation

For developers:
You get faster deploys and improved SEO out of the box.
    `,
  },

  {
    slug: "building-web-games-with-react-phaser",
    title: "Building Web Games with React + Phaser",
    excerpt: "How I integrated Phaser games into a modern React portfolio.",
    date: "Jan 2026",
    tags: ["Game Dev", "Phaser", "React"],
    content: `
Combining React UI with Phaser gameplay is powerful.

Architecture used:
- React manages UI
- Phaser handles rendering
- Modal-based game launch
- Client-only components

Result:
Recruiters can play real demos instead of watching videos.
    `,
  },

  {
    slug: "unity-vs-web-games",
    title: "Unity vs Web Games: When to Choose What",
    excerpt:
      "Choosing between Unity and browser-based games for different use cases.",
    date: "Jan 2026",
    tags: ["Unity", "Game Dev"],
    content: `
Unity:
- Powerful rendering
- Cross-platform
- Complex physics

Web games:
- Instant access
- No install required
- Great for demos & portfolios

Best approach:
Use Unity for production games, web games for demos.
    `,
  },

  {
    slug: "frontend-developer-to-tech-lead",
    title: "From Frontend Developer to Technical Lead",
    excerpt: "Skills beyond coding that help you grow toward leadership.",
    date: "Jan 2026",
    tags: ["Career", "Leadership"],
    content: `
Growth areas:
- Communication
- System thinking
- Mentoring juniors
- Architecture decisions

Technical leadership is about enabling teams, not just writing code.
    `,
  },
];
