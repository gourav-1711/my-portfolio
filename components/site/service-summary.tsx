"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

type PartKind = "light" | "black" | "italic" | "gold-italic" | "upper";

interface SummaryPart {
  text: string;
  kind: PartKind;
}

interface SummaryRow {
  parts: SummaryPart[];
  from: string;
  to: string;
}

const ROWS: SummaryRow[] = [
  {
    parts: [
      { text: "Backends", kind: "italic" },
      { text: "Ecommerce", kind: "light" },
    ],
    from: "5%",
    to: "-5%",
  },
  {
    parts: [
      { text: "Development", kind: "black" },
      { text: "Deployment", kind: "light" },
    ],
    from: "-7%",
    to: "7%",
  },
  {
    parts: [
      { text: "APIs", kind: "light" },
      { text: "Frontends", kind: "gold-italic" },
      { text: "Scalability", kind: "light" },
    ],
    from: "7%",
    to: "-7%",
  },
  {
    parts: [
      { text: "Databases", kind: "upper" },
      { text: "SaaS", kind: "italic" },
    ],
    from: "-5%",
    to: "5%",
  },
];

const partClass: Record<PartKind, string> = {
  light: "font-light",
  black: "font-black",
  italic: "site-serif font-normal",
  "gold-italic": "site-serif font-normal text-[#c9a15a]",
  upper: "font-normal uppercase",
};

function Row({
  row,
  progress,
}: {
  row: SummaryRow;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(progress, [0, 1], [row.from, row.to]);

  useEffect(() => {
    if (reduce) x.set("0%");
  }, [reduce, x]);

  return (
    <motion.div
      style={{ x }}
      className="flex items-center justify-center gap-4 whitespace-nowrap py-1.5 text-[clamp(1.9rem,5.6vw,5.6rem)] leading-[1.05] tracking-[-0.02em] text-[#f3f0e8] md:gap-8"
    >
      {row.parts.map((part, index) => (
        <span key={`${part.text}-${index}`} className="flex items-center gap-4 md:gap-8">
          {index > 0 && (
            <span
              aria-hidden="true"
              className="h-[3px] w-9 shrink-0 rounded-full bg-[#c9a15a] md:w-20"
            />
          )}
          <span className={cn("font-display", partClass[part.kind])}>
            {part.text}
          </span>
        </span>
      ))}
    </motion.div>
  );
}

/**
 * Giant service words that drift horizontally with scroll position, adapted
 * from the ServiceSummary section of the awwwards reference.
 */
export function ServiceSummary() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-white/10 py-14 md:py-20"
    >
      <div className="site-container">
        <div className="site-label mb-8 flex items-center justify-between gap-4 text-[#a7a296]/70">
          <span className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#c9a15a]" />
            What I engineer
          </span>
          <span className="hidden sm:inline">Scroll to explore</span>
        </div>

        <div className="flex flex-col items-center">
          {ROWS.map((row) => (
            <Row
              key={row.parts.map((part) => part.text).join("-")}
              row={row}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
