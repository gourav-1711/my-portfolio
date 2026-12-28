import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import {
  formatCategoryLabel,
  getProjectCategories,
  isGif,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

interface FramesBentoProps {
  projects: Project[];
}

/**
 * Bordered bento mosaic of real project covers, adapted from the ClientsLogo
 * bento grid in the awwwards reference. Eight cells give a full 4-column grid.
 */
export function FramesBento({ projects }: FramesBentoProps) {
  const cells = Array.from({ length: 8 }, (_, index) => projects[index] ?? null);

  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 md:grid-cols-4">
      {cells.map((project, index) => {
        const span =
          index === 0
            ? "col-span-2 row-span-2"
            : index === 5
              ? "col-span-2 md:aspect-auto"
              : "";

        if (!project) {
          return (
            <div
              key={`empty-${index}`}
              className={cn("bg-[#0c0c0b]", span, index !== 5 && "aspect-square")}
            />
          );
        }

        const andLarge = index === 0 || index === 5;
        const categories = getProjectCategories(project);

        return (
          <Link
            key={project.id}
            href={`/work/${project.id}`}
            className={cn(
              "group relative block overflow-hidden bg-[#0c0c0b] outline-none focus-visible:ring-2 focus-visible:ring-[#c9a15a]",
              span,
              index !== 5 && "aspect-square",
              index === 5 && "aspect-[2/1] md:h-full",
            )}
          >
            {project.img ? (
              <img
                src={project.img}
                alt={project.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover grayscale-[35%] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:grayscale-0"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="site-display text-4xl text-white/15">GD</span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-opacity duration-500 group-hover:from-black/80" />

            <span className="site-label absolute left-4 top-4 text-white/65 md:left-5 md:top-5">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="absolute right-4 top-4 flex items-center gap-2 md:right-5 md:top-5">
              {isGif(project.img) && (
                <span className="rounded-full bg-[#c9a15a] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c]">
                  GIF
                </span>
              )}
              {categories[0] && (
                <span className="hidden rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80 backdrop-blur sm:inline-flex">
                  {formatCategoryLabel(categories[0])}
                </span>
              )}
            </div>

            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 md:inset-x-6 md:bottom-5">
              <div className="min-w-0">
                <h3
                  className={cn(
                    "site-display line-clamp-2 break-words text-white transition-colors duration-300 group-hover:text-[#c9a15a]",
                    andLarge ? "text-xl md:text-3xl" : "text-base md:text-xl",
                  )}
                >
                  {project.title}
                </h3>
                {project.tags && project.tags.length > 0 && (
                  <p className="mt-1.5 truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 md:text-[11px]">
                    {project.tags.slice(0, 3).join(" · ")}
                  </p>
                )}
              </div>
              <span
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full bg-[#ece9e2] text-[#0d0d0c] transition-all duration-500 group-hover:bg-[#c9a15a]",
                  andLarge ? "size-10 md:size-12" : "size-8 md:size-9",
                )}
              >
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
