"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    let raf = 0;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Counter row with gradient dividers, adapted from the stats section of the
 * awwwards reference. Values come from real project and skill counts.
 */
export function StatsBand({ stats }: { stats: StatItem[] }) {
  return (
    <section className="border-b border-white/10">
      <div className="site-container grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:py-20">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={cn(
              "relative px-2 text-center md:px-6",
              index > 0 && "md:border-l md:border-white/10",
            )}
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 hidden w-px bg-gradient-to-b from-transparent via-white/30 to-transparent md:block"
              />
            )}
            <p className="site-display text-[clamp(2.6rem,5.6vw,4.8rem)]">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="site-label mt-3 text-[#a7a296]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
