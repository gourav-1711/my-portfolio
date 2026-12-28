"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Short opening curtain on first load only. It covers the page while fonts and
 * the first frame settle, then slides up. Reduced-motion users skip it through
 * CSS and an immediate unmount after hydration.
 */
export function SitePreloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }

    let value = 0;
    const id = window.setInterval(() => {
      value = Math.min(100, value + 7 + Math.random() * 13);
      setProgress(Math.round(value));
      if (value >= 100) {
        window.clearInterval(id);
        window.setTimeout(() => setLeaving(true), 260);
      }
    }, 85);

    return () => window.clearInterval(id);
  }, [reduce]);

  if (!visible) return null;

  return (
    <motion.div
      initial={false}
      animate={{ y: leaving ? "-100%" : "0%" }}
      transition={{ duration: leaving ? 0.85 : 0, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (leaving) setVisible(false);
      }}
      className="site site-preloader fixed inset-0 z-[300] flex flex-col justify-between overflow-hidden bg-[#0b0b0a] px-5 py-6 text-[#f3f0e8] md:px-10 md:py-8"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(201,161,90,0.12),transparent_55%)]" />

      <div className="relative flex items-center justify-between">
        <span className="site-label text-[#f3f0e8]/70">Gaurav Dadhich</span>
        <span className="site-label text-[#f3f0e8]/45">Portfolio &apos;26</span>
      </div>

      <div className="relative">
        <p className="site-label mb-5 text-[#c9a15a]">Loading portfolio</p>
        <p className="site-display text-[clamp(2.8rem,11vw,10rem)]">
          Gaurav <span className="site-serif text-[#c9a15a]">Dadhich</span>
        </p>
      </div>

      <div className="relative">
        <div className="mb-4 flex items-end justify-between gap-6">
          <span className="site-label text-[#f3f0e8]/45">
            Full-Stack &amp; Mobile
          </span>
          <span className="site-display text-[clamp(2.4rem,6vw,5rem)] tabular-nums">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
        <div className="h-px w-full bg-white/15">
          <div
            className="h-full bg-[#c9a15a] transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
