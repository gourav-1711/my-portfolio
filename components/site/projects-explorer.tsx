"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Images } from "lucide-react";
import type { Category, Project } from "@/lib/types";
import {
  formatCategoryLabel,
  getProjectCategories,
  getProjectGallery,
  isGif,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { ScrollingImage } from "@/components/site/scrolling-image";

interface ProjectsExplorerProps {
  projects: Project[];
  categories: Category[];
}

function getYear(project: Project): string {
  if (project.year) return project.year;
  if (project.createdAt) {
    const date = new Date(project.createdAt);
    if (!Number.isNaN(date.getFullYear())) return String(date.getFullYear());
  }
  return "";
}

export function ProjectsExplorer({
  projects,
  categories,
}: ProjectsExplorerProps) {
  const [active, setActive] = useState("All");
  const [hovered, setHovered] = useState<string | null>(null);

  const categoryNames = useMemo(() => {
    const names = new Set<string>();
    categories.forEach((category) => names.add(category.name));
    projects.forEach((project) =>
      getProjectCategories(project).forEach((category) => names.add(category)),
    );
    return Array.from(names).filter(Boolean);
  }, [categories, projects]);

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((project) =>
      getProjectCategories(project).includes(active),
    );
  }, [active, projects]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-8">
        {["All", ...categoryNames].map((name) => {
          const count =
            name === "All"
              ? projects.length
              : projects.filter((project) =>
                  getProjectCategories(project).includes(name),
                ).length;
          const isActive = active === name;

          return (
            <button
              key={name}
              type="button"
              onClick={() => {
                setActive(name);
                setHovered(null);
              }}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all",
                isActive
                  ? "border-[#ece9e2] bg-[#ece9e2] text-[#0d0d0c]"
                  : "border-white/15 text-[#a7a296] hover:border-[#ece9e2] hover:text-[#f3f0e8]",
              )}
            >
              {formatCategoryLabel(name)}
              <span
                className={cn(
                  "text-[10px]",
                  isActive ? "text-[#9a6f28]" : "text-[#a7a296]/80",
                )}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/20 py-24 text-center">
              <p className="site-display text-3xl">No projects yet</p>
              <p className="mt-3 text-sm text-[#a7a296]">
                New work is on the way. Check back soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((project, index) => {
                const categoryList = getProjectCategories(project);
                const galleryCount = getProjectGallery(project).length - 1;
                const year = getYear(project);

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.65,
                      delay: (index % 3) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHovered(project.id)}
                    onMouseLeave={() =>
                      setHovered((current) =>
                        current === project.id ? null : current,
                      )
                    }
                  >
                    <Link href={`/work/${project.id}`} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#181816]">
                        {project.img ? (
                          <div className="absolute inset-0">
                            <ScrollingImage
                              src={project.img}
                              alt={project.title}
                              active={hovered === project.id}
                              className="h-full w-full"
                            />
                          </div>
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <span className="site-display text-5xl text-white/15">
                              GD
                            </span>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                          {categoryList.slice(0, 2).map((category) => (
                            <span
                              key={category}
                              className="rounded-full bg-[#ece9e2]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c] backdrop-blur"
                            >
                              {category}
                            </span>
                          ))}
                        </div>

                        <div className="absolute right-4 top-4 flex items-center gap-2">
                          {isGif(project.img) && (
                            <span className="rounded-full bg-[#b88a3e] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c]">
                              GIF
                            </span>
                          )}
                          {galleryCount > 0 && (
                            <span className="flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                              <Images className="size-3" />
                              {galleryCount + 1}
                            </span>
                          )}
                        </div>

                        <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-[#ece9e2] text-[#0d0d0c] opacity-0 transition-all duration-500 group-hover:bg-[#b88a3e] group-hover:opacity-100">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="site-display text-2xl transition-colors group-hover:text-[#b88a3e] md:text-3xl">
                            {project.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#a7a296]">
                            {project.description}
                          </p>
                        </div>
                        {year && (
                          <span className="site-label mt-1 shrink-0 text-[#a7a296]/80">
                            {year}
                          </span>
                        )}
                      </div>

                      {project.tags && project.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a7a296]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
