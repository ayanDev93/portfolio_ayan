export interface Service {
  slug: string;
  title: string;
  desc: string;
  longDesc: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    slug: "react-web-development",
    title: "React Web Development",
    desc: "High-performance, scalable React & Next.js applications.",
    longDesc:
      "I build enterprise-grade, scalable web applications using React and Next.js, focusing on performance, maintainability, and clean architecture. My experience spans BFSI platforms, dashboards, CMS-driven apps, and complex workflows.",
    highlights: [
      "React & Next.js architecture",
      "Performance optimization",
      "Enterprise-grade UI",
      "CMS & API integrations",
    ],
  },
  {
    slug: "react-native-app-development",
    title: "React Native Mobile App Development",
    desc: "Cross-platform Android & iOS apps with native performance.",
    longDesc:
      "I develop production-ready React Native applications with a focus on performance, smooth UX, and scalable codebases, enabling faster go-to-market for mobile products.",
    highlights: [
      "Android & iOS apps",
      "Reusable components",
      "API & backend integration",
      "App store deployment",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    desc: "End-to-end mobile app solutions.",
    longDesc:
      "From idea to production, I build end-to-end mobile applications including UI, backend integration, testing, and deployment.",
    highlights: [
      "End-to-end delivery",
      "Scalable architecture",
      "Testing & optimization",
      "Store publishing",
    ],
  },
  {
    slug: "unity-game-development",
    title: "Unity Game Development",
    desc: "2D & 3D games for web and mobile using Unity.",
    longDesc:
      "I build engaging 2D & 3D games using Unity and C#, including mobile games, WebGL builds, and XR experiences.",
    highlights: [
      "2D & 3D gameplay",
      "Mobile & WebGL builds",
      "XR & experimental projects",
      "Performance optimization",
    ],
  },
  {
    slug: "business-content-writing",
    title: "Business Content Writing",
    desc: "Technical and business-focused product content.",
    longDesc:
      "I write clear, technical, and business-focused content including product documentation, blogs, and technical explainers.",
    highlights: [
      "Technical blogs",
      "Product documentation",
      "Business storytelling",
      "SEO-friendly content",
    ],
  },
  {
    slug: "tech-consulting",
    title: "Tech Solutions & Consulting",
    desc: "Architecture, optimization, and tech strategy.",
    longDesc:
      "I help teams make better technical decisions through architecture reviews, optimization strategies, and scalable system design.",
    highlights: [
      "Architecture reviews",
      "Performance optimization",
      "Scalable system design",
      "Technical leadership",
    ],
  },
];
