"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollingImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  active?: boolean;
  loading?: "eager" | "lazy";
}

const PAN_SPEED = 110;

/**
 * Image frame with two modes, adapted from the 3d-portfolio reference:
 * - tall screenshots pan from top to bottom while `active` (hover)
 * - regular landscape/square images zoom slightly instead
 */
export function ScrollingImage({
  src,
  alt,
  className,
  imageClassName,
  active = false,
  loading = "lazy",
}: ScrollingImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);

  const measure = useCallback(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img || !img.naturalWidth || !frame.clientHeight) return;
    const displayedHeight =
      frame.clientWidth * (img.naturalHeight / img.naturalWidth);
    const overflow = displayedHeight - frame.clientHeight;
    setDistance(overflow > frame.clientHeight * 0.2 ? overflow : 0);
  }, []);

  useEffect(() => {
    measure();
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [src, measure]);

  const pan = distance > 0 && !reduce;

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden", className)}>
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={measure}
        className={cn(
          "absolute left-0 top-0 w-full max-w-none will-change-transform",
          pan ? "h-auto" : "h-full object-cover",
          imageClassName,
        )}
        animate={
          pan
            ? { y: active ? -distance : 0 }
            : { scale: active && !reduce ? 1.045 : 1, y: 0 }
        }
        transition={
          pan
            ? {
                duration: active ? Math.max(distance / PAN_SPEED, 0.8) : 0.55,
                ease: active ? "linear" : [0.25, 1, 0.5, 1],
              }
            : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
      />
    </div>
  );
}
