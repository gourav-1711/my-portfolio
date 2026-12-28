"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Skill } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TechStackProps {
  skills: Skill[];
}

interface StackItem {
  id: string;
  name: string;
  category: string;
  description: string;
  proficiency: number;
}

const FALLBACK_SKILLS: StackItem[] = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    description: "Component-driven interfaces with modern hooks and patterns.",
    proficiency: 94,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Core Web",
    description: "Production web apps with server rendering and clean routing.",
    proficiency: 92,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    description: "Typed codebases that stay maintainable as products grow.",
    proficiency: 90,
  },
  {
    id: "react-native",
    name: "React Native",
    category: "Mobile",
    description: "Cross-platform mobile apps with a native feel.",
    proficiency: 88,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend",
    description: "Fast, typed Python APIs with clean service structure.",
    proficiency: 86,
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "Backend",
    description: "Realtime data, auth, and storage for fast product launches.",
    proficiency: 84,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    description: "Design systems built directly in the interface layer.",
    proficiency: 93,
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    description: "Server logic, integrations, and API services.",
    proficiency: 85,
  },
];

export function TechStack({ skills }: TechStackProps) {
  const items: StackItem[] = useMemo(() => {
    if (skills && skills.length > 0) {
      return skills.map((skill) => ({
        id: skill.id,
        name: skill.name,
        category: skill.category || "Core Web",
        description: skill.description || "",
        proficiency:
          typeof skill.proficiency === "number" ? skill.proficiency : 0,
      }));
    }
    return FALLBACK_SKILLS;
  }, [skills]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-7">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all",
              active === category
                ? "border-[#ece9e2] bg-[#ece9e2] text-[#0d0d0c]"
                : "border-white/15 text-[#a7a296] hover:border-[#ece9e2] hover:text-[#f3f0e8]",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-1 gap-x-10 md:grid-cols-2"
        >
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className="group border-t border-white/15 py-6 transition-colors duration-300 last:border-b md:even:border-t"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-4">
                  <span className="site-label mt-1.5 text-[#b88a3e]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-display text-2xl font-bold uppercase leading-none tracking-tight transition-colors group-hover:text-[#b88a3e] md:text-3xl">
                      {item.name}
                    </h4>
                    {item.description && (
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#a7a296]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
                <span className="site-label mt-1 shrink-0 text-[#a7a296]/80">
                  {item.category}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4 pl-9">
                <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.9,
                      delay: 0.1 + index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full rounded-full bg-[#b88a3e]"
                  />
                </div>
                <span className="site-label w-10 text-right text-[#a7a296]">
                  {item.proficiency}%
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
