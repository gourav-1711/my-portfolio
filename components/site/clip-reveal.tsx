"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Reveals its children with a bottom-up clip-path wipe tied to scroll position,
 * like the About image in the awwwards reference. Reduced motion is handled by
 * a CSS override on `.clip-reveal` so SSR and client markup stay identical.
 */
export function ClipReveal({ children, className }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );

  return (
    <motion.div
      ref={ref}
      style={{ clipPath }}
      className={cn("clip-reveal", className)}
    >
      {children}
    </motion.div>
  );
}
