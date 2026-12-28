import type { HeroData, Project } from "@/lib/types";

export const SITE = {
  name: "Gaurav Dadhich",
  role: "Full-Stack & Mobile App Developer",
  location: "Jodhpur, Rajasthan, India",
  email: "gouravdadhich13@gmail.com",
  availability: "Available for freelance projects",
};

export const DEFAULT_HERO: HeroData = {
  title: "Freelance Full-Stack & Mobile App Developer",
  description:
    "Crafting high-performance digital experiences with a focus on clean architecture, intuitive design, and technical precision. Transforming complex problems into elegant software solutions.",
  typewriterWords: [
    "Full-Stack Developer",
    "React Native App Builder",
    "FastAPI Backend Engineer",
    "Freelance Problem Solver",
  ],
  bannerUrl: "/img/banner.webp",
  resumeUrl: "",
  socials: {
    github: "https://github.com/gourav-1711",
    linkedin: "https://www.linkedin.com/in/gaurav-dadhich-92a571353/",
    instagram:
      "https://www.instagram.com/gaurav.dadhich?igsh=bmQ1MnV0NDM0cDZn",
    email: SITE.email,
  },
};

export const SITE_NAV = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web",
    title: "Full-Stack Web",
    tagline: "Websites & platforms that feel fast and look sharp.",
    description:
      "Production-ready web products built with Next.js, React, and modern backend systems. I handle everything from architecture and UI to deployment and performance.",
    deliverables: [
      "Next.js & React applications",
      "Design systems & component libraries",
      "SEO, performance & accessibility",
      "Deployment, hosting & CI/CD",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    tagline: "Cross-platform apps with a native feel.",
    description:
      "Mobile products that ship on iOS and Android from one codebase, with offline support, smooth motion, and a clear, responsive interface.",
    deliverables: [
      "React Native applications",
      "Offline-first data architecture",
      "Push notifications & deep links",
      "App Store & Play Store releases",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    tagline: "Reliable systems behind the interface.",
    description:
      "Scalable APIs, real-time data, and clean service architecture that grow with your product and stay easy to maintain.",
    deliverables: [
      "REST & real-time APIs",
      "FastAPI, Node.js & Firebase",
      "Database design & optimisation",
      "Auth, security & integrations",
    ],
  },
  {
    id: "design",
    title: "UI/UX & Motion",
    tagline: "Interfaces with intent in every interaction.",
    description:
      "I design and build interfaces with clear hierarchy, intentional motion, and the small details that make a product feel premium.",
    deliverables: [
      "Interface design & prototyping",
      "Motion & micro-interactions",
      "Design tokens & systems",
      "Usability & conversion review",
    ],
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We define the problem, the audience, and what success looks like before any code is written.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Structure, interface, and motion come together into a clear, testable product direction.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Clean, typed, maintainable code with frequent previews so you always see real progress.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Testing, performance, deployment, and handover. Then we refine based on real feedback.",
  },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Gaurav Dadhich, a full-stack and mobile developer based in Jodhpur, India. I turn complex ideas into fast, reliable products with clean architecture and thoughtful design.",
  "My work sits at the intersection of engineering and design. Whether it is a real-time dashboard, a cross-platform app, or a high-converting storefront, I focus on the details users feel: speed, clarity, and flow.",
  "When I am not building, I explore new tools, experiment with motion, and refine interfaces until every interaction feels natural.",
];

export const CAPABILITIES = [
  "Product architecture",
  "Interface design",
  "Frontend engineering",
  "Backend & APIs",
  "Mobile development",
  "Motion & polish",
  "Performance tuning",
  "Deployment & support",
];

export const MARQUEE_WORDS = [
  "Full-Stack Development",
  "Mobile Apps",
  "UI/UX Engineering",
  "Backend Systems",
  "Motion Design",
  "Problem Solving",
];

export const MARQUEE_SECONDARY = [
  "Design",
  "Build",
  "Ship",
  "Refine",
  "Scale",
];

export const MARQUEE_QUOTES = [
  "Innovation",
  "Precision",
  "Trust",
  "Collaboration",
  "Excellence",
];

export function getHero(hero?: HeroData | null): HeroData {
  const source = hero || DEFAULT_HERO;
  const socials = source.socials || source.socialLinks || DEFAULT_HERO.socials;
  return {
    ...DEFAULT_HERO,
    ...source,
    socials: { ...DEFAULT_HERO.socials, ...socials },
    socialLinks: { ...DEFAULT_HERO.socials, ...socials },
  };
}

export function getProjectCategories(project: Project): string[] {
  if (Array.isArray(project.category)) {
    return project.category.filter(Boolean);
  }
  return project.category ? [project.category] : [];
}

export function getProjectGallery(project: Project): string[] {
  const gallery = Array.isArray(project.images)
    ? project.images.filter((url) => typeof url === "string" && url.length > 0)
    : [];

  const merged = [project.img, ...gallery].filter(
    (url): url is string => typeof url === "string" && url.length > 0,
  );

  return merged.filter((url, index) => merged.indexOf(url) === index);
}

export function isGif(url?: string | null): boolean {
  if (!url) return false;
  const clean = url.split("?")[0].toLowerCase();
  return clean.endsWith(".gif") || clean.endsWith("/gif");
}

export function getProjectResults(project: Project): { label: string; value: string }[] {
  if (!Array.isArray(project.results)) return [];
  return project.results
    .map((result) => {
      if (typeof result === "string") {
        return result.trim() ? { label: result.trim(), value: "" } : null;
      }
      if (result && typeof result === "object") {
        const label = String(result.label || "").trim();
        const value = String(result.value || "").trim();
        if (!label && !value) return null;
        return { label: label || value, value: label ? value : "" };
      }
      return null;
    })
    .filter((item): item is { label: string; value: string } => item !== null);
}

export function getProjectFeatures(project: Project): string[] {
  if (Array.isArray(project.features)) {
    return project.features.map((f) => String(f).trim()).filter(Boolean);
  }
  return [];
}

export function formatCategoryLabel(category: string): string {
  return category
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
