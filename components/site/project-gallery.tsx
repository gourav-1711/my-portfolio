"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { isGif } from "@/lib/site-data";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(() => {
    setOpenIndex((current) =>
      current === null ? null : (current + 1) % images.length,
    );
  }, [images.length]);
  const prev = useCallback(() => {
    setOpenIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex, close, next, prev]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
        {images.map((src, index) => {
          const featured = index === 0 && images.length !== 2 && images.length !== 4;
          return (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setOpenIndex(index)}
              className={cn(
                "group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#181816] text-left",
                featured ? "sm:col-span-2" : "",
              )}
            >
              <div
                className={cn(
                  "w-full overflow-hidden",
                  featured ? "aspect-[16/9]" : "aspect-[4/3]",
                )}
              >
                <img
                  src={src}
                  alt={`${title} — media ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <span className="absolute right-4 top-4 flex items-center gap-2">
                {isGif(src) && (
                  <span className="rounded-full bg-[#b88a3e] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c]">
                    GIF
                  </span>
                )}
                <span className="flex size-9 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="size-4" />
                </span>
              </span>

              <span className="absolute bottom-4 left-4 rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold tracking-widest text-white backdrop-blur">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm"
            onClick={close}
          >
            <div className="flex items-center justify-between px-5 py-4 text-white md:px-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                {title}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-white/70">
                  {String(openIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close gallery"
                  className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20"
              onClick={(event) => event.stopPropagation()}
            >
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous image"
                  className="absolute left-3 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition-colors hover:bg-white hover:text-black md:left-6 md:size-12"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}

              <motion.img
                key={images[openIndex]}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                src={images[openIndex]}
                alt={`${title} — media ${openIndex + 1}`}
                className="max-h-[80vh] max-w-full rounded-xl object-contain"
              />

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next image"
                  className="absolute right-3 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition-colors hover:bg-white hover:text-black md:right-6 md:size-12"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>

            {images.length > 1 && (
              <div
                className="flex items-center justify-center gap-2 overflow-x-auto px-4 pb-6"
                onClick={(event) => event.stopPropagation()}
              >
                {images.map((src, index) => (
                  <button
                    key={`thumb-${src}-${index}`}
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-label={`View media ${index + 1}`}
                    className={cn(
                      "h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all md:h-16 md:w-24",
                      openIndex === index
                        ? "border-[#c9a15a] opacity-100"
                        : "border-transparent opacity-45 hover:opacity-80",
                    )}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
