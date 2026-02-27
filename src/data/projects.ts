export interface Project {
  slug: string;
  title: string;
  category: "Web" | "Game" | "XR";
  description: string;
  longDescription: string;
  tech: string[];
  duration?: string;
  role?: string;
  client?: string;
  platform?: string[];
  image: string;
  gallery?: string[];
  links?: {
    web?: string;
    android?: string;
    ios?: string;
  };
  featured?: boolean;
}

export const projects: Project[] = [
  /* =========================
     ENTERPRISE / WEB PROJECTS
     ========================= */

  {
    slug: "icici-bulk-portal",
    title: "ICICI Bulk Payments Portal",
    category: "Web",
    description: "Enterprise bulk payments & transaction management platform",
    longDescription:
      "ICICI Bulk Portal is an enterprise-grade banking platform used for bulk payment processing, transaction management, exception handling, reporting, and reconciliation. I worked extensively on complex React-based workflows including bulk uploads, advanced search, pagination, exception resolution flows, reporting modules, and secure API integrations under strict banking compliance.",
    tech: [
      "React",
      "TypeScript",
      "Redux",
      "Formik",
      "Yup",
      "REST APIs",
      "Tailwind CSS",
    ],
    role: "Senior Frontend Developer",
    client: "ICICI Bank",
    image: "/projects/icici/card.png",
    gallery: ["/projects/icici/1.png", "/projects/icici/2.png"],

    featured: true,
  },

  {
    slug: "sbi-general-insurance",
    title: "SBI General Insurance",
    category: "Web",
    description: "Enterprise insurance purchase & servicing platform",
    longDescription:
      "SBI General Insurance is a large-scale enterprise insurance platform serving millions of users. I worked as a Lead Frontend Developer, responsible for React & Next.js architecture, CMS integration using Strapi, performance optimization, and delivery of multiple customer journeys under strict BFSI compliance.",
    tech: ["React", "Next.js", "Strapi", "JavaScript", "Node.js", "PHP"],
    role: "Lead Frontend Developer",
    client: "State Bank of India",
    image: "/projects/sbi/card.png",
    gallery: [
      "/projects/sbi/1.png",
      "/projects/sbi/2.png",
      "/projects/sbi/3.png",

      "/projects/sbi/4.png",
      "/projects/sbi/5.png",
    ],
    links: {
      web: "https://www.sbigeneral.in/",
    },
    featured: true,
  },

  {
    slug: "ageas-federal-life-insurance",
    title: "Ageas Federal Life Insurance",
    category: "Web",
    description: "Customer onboarding & insurance journey platform",
    longDescription:
      "Ageas Federal Life Insurance platform involved building scalable customer onboarding journeys, CMS-driven pages, CR implementation, and performance improvements. I worked closely with backend, CMS, and QA teams to ensure smooth production releases.",
    tech: ["Next.js", "React", "Strapi", "Azure"],
    role: "Senior Frontend Developer",
    client: "Ageas Federal Life Insurance",
    image: "/projects/afli/card.png",
    gallery: ["/projects/afli/1.png", "/projects/afli/2.png"],
    links: {
      web: "https://www.ageasfederal.com/",
    },
  },

  {
    slug: "accuride-senseon",
    title: "Accuride Senseon Dashboard",
    category: "Web",
    description: "IoT-based logistics & fleet management dashboard",
    longDescription:
      "Accuride Senseon is an IoT-enabled logistics platform for fleet tracking and analytics. I worked on building dashboards, data visualization, API integrations, and scalable UI components with React and Tailwind.",
    tech: ["React", "Next.js", "Tailwind CSS", "MongoDB"],
    role: "Frontend Developer",
    client: "Accuride Corporation",
    image: "/projects/accuride/card.png",
    gallery: ["/projects/accuride/1.png"],
    featured: true,
    links: {
      web: "https://www.accuride.com/",
    },
  },

  {
    slug: "tryloka",
    title: "Tryloka",
    category: "Web",
    description: "Spiritual & wellness content platform",
    longDescription:
      "Tryloka is a content-driven platform focusing on spirituality and wellness. I developed frontend components, CMS integration, and responsive UI for both mobile and desktop users.",
    tech: ["React", "CSS3", "JavaScript"],
    role: "Frontend Developer",
    image: "/projects/tryloka/card.png",
  },

  {
    slug: "saral-vaastu",
    title: "Saral Vaastu",
    category: "Web",
    description: "Vaastu consultation & booking platform",
    longDescription:
      "Saral Vaastu is a consultation-based platform that allows users to book vaastu-related services. I worked on frontend UI, form validation, booking flows, and content pages.",
    tech: ["React", "JavaScript", "HTML", "CSS"],
    role: "Frontend Developer",
    gallery: ["/projects/saral-vaastu/1.png", "/projects/saral-vaastu/2.png"],
    links: {
      web: "https://saralvaastu.com/",
    },
    image: "/projects/saral-vaastu/card.png",
  },

  {
    slug: "iamnot4sale",
    title: "IAmNot4Sale",
    category: "Web",
    description: "Social awareness & campaign platform",
    longDescription:
      "IAmNot4Sale is a social awareness platform focused on human trafficking prevention. I worked on UI development, animations, and responsive layouts for campaign storytelling.",
    tech: ["React", "CSS3", "JavaScript"],
    role: "Frontend Developer",
    gallery: ["/projects/iamnot4sale/1.png"],
    image: "/projects/iamnot4sale/card.png",
  },

  /* =========================
     GAME DEVELOPMENT PROJECTS
     ========================= */

  {
    slug: "3bodi",
    title: "3Bodi",
    category: "Game",
    description: "Endless runner mobile game",
    longDescription:
      "3Bodi is an endless runner mobile game set on the streets of Baghdad. The game includes dynamic hurdles, power-ups, increasing difficulty, VFX, and in-app purchases based on MSISDN integration.",
    tech: ["Unity3D", "C#", "REST API"],
    duration: "6 months",
    role: "Unity Game Developer",
    client: "Media World CO.",
    platform: ["Android", "iOS"],
    image: "/projects/3bodi/card.png",
    gallery: ["/projects/3bodi/1.png", "/projects/3bodi/2.png"],
    links: {
      android: "https://www.dropbox.com/s/054xxt9por85fv6/3BODI.apk?dl=0",
    },
  },

  {
    slug: "casinos",
    title: "Casinos",
    category: "Game",
    description: "Mobile casino-style game",
    longDescription:
      "Casinos is a mobile casino game featuring slot-style gameplay, UI animations, reward systems, and optimized performance for mobile devices.",
    tech: ["Unity3D", "C#"],
    role: "Unity Developer",
    platform: ["Android", "iOS", "webgl"],
    gallery: ["/projects/casinos/1.png", "/projects/casinos/2.png"],

    image: "/projects/casinos/card.png",
  },

  {
    slug: "cmr",
    title: "Circus Master's Revenge",
    category: "Game",
    description: "Audio Based RPG game",
    longDescription:
      "Audio based RPG game specially designed for visually impaired persons. Every stage is having full of hurdles, emotions, full enjoyment with 3D sound and ENVS.",
    tech: ["Unity3D", "C#", "Audacity", "VR", "IAP"],
    role: "Unity Developer",
    platform: ["Android"],
    gallery: ["/projects/cmr/1.png"],

    image: "/projects/cmr/card.png",
  },

  /* =========================
     XR / EXPERIMENTAL PROJECTS
     ========================= */

  {
    slug: "blind-shall-see",
    title: "Blind Shall See",
    category: "XR",
    description: "XR navigation system for visually impaired users",
    longDescription:
      "Blind Shall See is an XR-based accessibility project that helps visually impaired users navigate physical environments using LiDAR scanning, runtime meshing, object detection, voice navigation, and haptic feedback.",
    tech: ["Unity3D", "XR", "LiDAR", "Haptics"],
    role: "Unity XR Developer",
    platform: ["iOS"],
    image: "/projects/blind-shall-see/card.png",
    gallery: ["/projects/blind-shall-see/1.png"],
  },
];
