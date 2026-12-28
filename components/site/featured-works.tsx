"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { getProjectCategories, isGif } from "@/lib/site-data";
import { ScrollingImage } from "@/components/site/scrolling-image";

interface FeaturedWorksProps {
  projects: Project[];
}

export function FeaturedWorks({ projects }: FeaturedWorksProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.6 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const previewWidth = window.innerWidth >= 1280 ? 460 : 400;
    const maxX = Math.max(0, rect.width - previewWidth - 16);
    const maxY = Math.max(12, rect.height - 360);
    const x = Math.min(Math.max(event.clientX - rect.left + 32, 0), maxX);
    const y = Math.min(Math.max(event.clientY - rect.top - 160, 12), maxY);
    mouseX.set(x);
    mouseY.set(y);
  };

  const activeProject = activeIndex !== null ? projects[activeIndex] : null;
  const activeCategories = activeProject
    ? getProjectCategories(activeProject)
    : [];

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveIndex(null)}
    >
      <div className="border-t border-white/15">
        {projects.map((project, index) => {
          const categories = getProjectCategories(project);
          return (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              className="group relative block border-b border-white/15 py-6 transition-colors duration-500 md:py-8"
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
            >
              <div
                className="absolute inset-0 origin-bottom scale-y-0 bg-[#ece9e2] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-start justify-between gap-6 md:items-center">
                <div className="flex items-start gap-4 md:items-center md:gap-8">
                  <span className="site-label mt-2 shrink-0 text-[#b88a3e] transition-colors duration-500 group-hover:text-[#9a6f28] md:mt-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="site-display text-[clamp(1.7rem,4.2vw,3.4rem)] transition-colors duration-500 group-hover:text-[#0d0d0c]">
                      {project.title}
                    </h3>
                    {project.tags && project.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 md:gap-x-6">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#a7a296] transition-colors duration-500 group-hover:text-[#0d0d0c]/55"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-6">
                  <div className="hidden flex-col items-end gap-1 text-right md:flex">
                    {categories.length > 0 && (
                      <span className="site-label text-[#a7a296] transition-colors duration-500 group-hover:text-[#0d0d0c]/60">
                        {categories.join(" / ")}
                      </span>
                    )}
                    {project.year && (
                      <span className="site-label text-[#a7a296] transition-colors duration-500 group-hover:text-[#0d0d0c]/60">
                        {project.year}
                      </span>
                    )}
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:border-[#c9a15a] group-hover:bg-[#c9a15a] group-hover:text-[#0d0d0c] md:size-12">
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:size-5" />
                  </span>
                </div>
              </div>

              {/* Mobile preview */}
              <div className="relative z-10 mt-5 overflow-hidden rounded-2xl md:hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#181816]">
                  {project.img && (
                    <img
                      src={project.img}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  )}
                  {isGif(project.img) && (
                    <span className="absolute right-3 top-3 rounded-full bg-black/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white">
                      GIF
                    </span>
                  )}
                </div>
              </div>

            </Link>
          );
        })}
      </div>

      {/* Desktop floating preview */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ x: springX, y: springY }}
            className="pointer-events-none absolute left-0 top-0 z-30 hidden w-[400px] overflow-hidden rounded-2xl border-[6px] border-[#ece9e2]/20 bg-[#141412] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] lg:block xl:w-[460px]"
          >
            <div className="relative bg-[#1a1a18]">
              {activeProject.img ? (
                <ScrollingImage
                  src={activeProject.img}
                  alt={activeProject.title}
                  active
                  loading="eager"
                  className="aspect-[16/11] w-full"
                />
              ) : (
                <div className="flex aspect-[16/11] items-center justify-center">
                  <span className="site-display text-5xl text-white/15">GD</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                <div>
                  <p className="site-label text-white/70">
                    {activeCategories[0] || "Project"}
                  </p>
                  <p className="mt-1 font-display text-lg font-black uppercase leading-none tracking-tight text-white">
                    {activeProject.title}
                  </p>
                </div>
                {isGif(activeProject.img) && (
                  <span className="rounded-full bg-[#c9a15a] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c]">
                    GIF
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
