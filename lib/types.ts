export interface HeroSocials {
  github?: string;
  linkedin?: string;
  instagram?: string;
  email?: string;
  twitter?: string;
}

export interface HeroData {
  title: string;
  description: string;
  typewriterWords: string[];
  bannerUrl: string;
  resumeUrl: string;
  socials?: HeroSocials;
  socialLinks?: HeroSocials;
}

export interface ProjectResult {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  /** Cover image or GIF URL */
  img: string;
  /** Gallery of additional images and GIFs */
  images?: string[];
  tags: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  category: string[] | string;
  gradient?: string;

  // Detail page fields
  longDescription?: string;
  role?: string;
  client?: string;
  year?: string;
  duration?: string;
  status?: string;
  features?: string[];
  results?: Array<ProjectResult | string>;
  featured?: boolean;
  createdAt?: number;
  updatedAt?: number;
}

export interface Skill {
  id: string;
  name: string;
  img: string;
  description: string;
  proficiency: number;
  category: "Core Web" | "Frontend" | "Backend" | "Mobile" | "Tools";
}

export interface Category {
  id: string;
  name: string;
}
