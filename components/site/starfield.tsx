"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  alpha: number;
  phase: number;
  gold: boolean;
}

/**
 * Lightweight canvas particle field behind the hero (inspired by the space
 * theme in the 3d-portfolio reference). Uses very few particles and stops
 * completely when the user prefers reduced motion.
 */
export function Starfield({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let particles: Particle[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const build = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, rect?.width ?? window.innerWidth);
      height = Math.max(1, rect?.height ?? window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(90, Math.max(36, Math.round((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.5,
        speed: 0.05 + Math.random() * 0.22,
        drift: (Math.random() - 0.5) * 0.12,
        alpha: 0.12 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.32,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      for (const p of particles) {
        const twinkle = 0.65 + Math.sin(time * 0.0011 + p.phase) * 0.35;
        const alpha = p.alpha * twinkle;
        const x = p.x + pointer.x * (p.radius * 6);
        const y = p.y + pointer.y * (p.radius * 6);
        ctx.beginPath();
        ctx.arc(x, y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(201, 161, 90, ${alpha})`
          : `rgba(243, 240, 232, ${alpha * 0.85})`;
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -4) {
          p.y = height + 4;
          p.x = Math.random() * width;
        }
        if (p.x < -4) p.x = width + 4;
        if (p.x > width + 4) p.x = -4;
      }
      draw(time);
      raf = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / width - 0.5;
      pointer.ty = (event.clientY - rect.top) / height - 0.5;
    };

    build();
    if (reduce) {
      draw(0);
    } else {
      raf = window.requestAnimationFrame(tick);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const onResize = () => {
      build();
      if (reduce) draw(0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
    />
  );
}
