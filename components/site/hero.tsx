"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { MaskReveal, Reveal } from "@/components/site/reveal";
import { Starfield } from "@/components/site/starfield";
import { SITE, getHero } from "@/lib/site-data";
import type { HeroData } from "@/lib/types";

interface HeroProps {
  hero?: HeroData | null;
  projectCount: number;
  skillCount: number;
}

export function Hero({ hero, projectCount, skillCount }: HeroProps) {
  const activeHero = getHero(hero);
  const words =
    activeHero.typewriterWords && activeHero.typewriterWords.length > 0
      ? activeHero.typewriterWords
      : [SITE.role];

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const id = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % words.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [words.length]);

  const title = activeHero.title || SITE.role;
  const ampIndex = title.indexOf("&");
  const titleStart = ampIndex >= 0 ? title.slice(0, ampIndex).trim() : title;
  const titleEnd = ampIndex >= 0 ? title.slice(ampIndex + 1).trim() : "";

  const socials = activeHero.socials || {};
  const socialItems = [
    {
      label: "GitHub",
      href: socials.github || "https://github.com/gourav-1711",
      icon: Github,
    },
    {
      label: "LinkedIn",
      href:
        socials.linkedin ||
        "https://www.linkedin.com/in/gaurav-dadhich-92a571353/",
      icon: Linkedin,
    },
    {
      label: "Instagram",
      href: socials.instagram || "https://www.instagram.com/gaurav.dadhich",
      icon: Instagram,
    },
    {
      label: "Email",
      href: `mailto:${socials.email || SITE.email}`,
      icon: Mail,
    },
  ];

  const stats = [
    {
      value: `${Math.max(projectCount, 1)}+`,
      label: "Projects shipped",
    },
    {
      value: `${Math.max(skillCount, 8)}+`,
      label: "Technologies used",
    },
    {
      value: "Web & Mobile",
      label: "Platforms covered",
    },
    {
      value: "End-to-End",
      label: "Concept to launch",
    },
  ];

  return (
    <section className="relative overflow-hidden pb-8 pt-28 md:pb-12 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_18%,rgba(201,161,90,0.13),transparent_55%)]"
      />
      <Starfield className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-20 hidden size-[36rem] rounded-full border border-[#c9a15a]/15 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-36 hidden size-[27rem] rounded-full border border-white/[0.06] lg:block"
      />

      <div className="site-container relative">
        <Reveal y={12}>
          <div className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-emerald-500" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="site-label text-[#a7a296]">
                {SITE.availability}
              </span>
            </div>
            <div className="site-label flex items-center gap-3 text-[#a7a296]/80">
              <span>{SITE.location}</span>
              <span className="text-[#b88a3e]">✦</span>
              <span>Portfolio &apos;26</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 md:mt-12">
          <p className="site-label mb-6 text-[#b88a3e]">
            {SITE.name} — {SITE.role}
          </p>
          <h1 className="site-display text-[clamp(2.2rem,5.7vw,6rem)]">
            <MaskReveal>{titleStart}</MaskReveal>
            {titleEnd && (
              <MaskReveal delay={0.12}>
                <span className="site-serif mr-3 text-[0.82em] text-[#b88a3e]">
                  &amp;
                </span>
                {titleEnd}
              </MaskReveal>
            )}
          </h1>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal delay={0.16}>
              <div className="flex h-7 items-center gap-3">
                <span className="site-label shrink-0 whitespace-nowrap text-[#a7a296]/80">
                  Focused on
                </span>
                <span className="relative h-7 flex-1">
                  <span
                    key={wordIndex % words.length}
                    className="word-cycle absolute inset-y-0 left-0 flex items-center whitespace-nowrap text-base font-semibold text-[#f3f0e8] md:text-lg"
                  >
                    {words[wordIndex % words.length]}
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#a7a296] md:text-xl">
                {activeHero.description}
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#ece9e2] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0d0d0c] transition-all hover:bg-[#b88a3e] hover:text-[#0d0d0c]"
                >
                  View Selected Work
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#f3f0e8] transition-all hover:border-[#ece9e2] hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
                >
                  Start a Project
                </Link>
                {activeHero.resumeUrl && (
                  <a
                    href={activeHero.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-2 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#a7a296] transition-colors hover:text-[#f3f0e8]"
                  >
                    <Download className="size-4" />
                    Resume
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-10 flex items-center gap-3">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("mailto:") ? undefined : "_blank"
                      }
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex size-11 items-center justify-center rounded-full border border-white/15 text-[#f3f0e8] transition-all hover:border-[#ece9e2] hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
                    >
                      <Icon className="size-4" />
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10 bg-[#181816] sm:aspect-[16/11] lg:aspect-[4/4.4]">
                {activeHero.bannerUrl ? (
                  <img
                    src={activeHero.bannerUrl}
                    alt={SITE.name}
                    className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 ease-out hover:scale-[1.03] hover:grayscale-0"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#dcd7cb] to-[#c5bfb2]">
                    <span className="site-display text-8xl text-white/15">
                      GD
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:left-28 md:left-32">
                  <div>
                    <p className="site-label text-white/70">Based in</p>
                    <p className="mt-1 font-display text-lg font-bold uppercase leading-none tracking-tight">
                      Jodhpur, India
                    </p>
                  </div>
                  <span className="rounded-full border border-white/30 bg-black/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur">
                    Freelance / Remote
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-3 hidden size-28 items-center justify-center rounded-full bg-[#b88a3e] text-[#0d0d0c] shadow-xl sm:flex md:-left-6">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 size-full animate-[spin_18s_linear_infinite]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="hero-circle-path"
                      d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current text-[9px] font-bold uppercase tracking-[0.2em]">
                    <textPath href="#hero-circle-path">
                      Open to work • Full-Stack • Mobile •
                    </textPath>
                  </text>
                </svg>
                <ArrowDown className="size-5" />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 md:mt-20 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="site-display text-2xl md:text-4xl">{stat.value}</p>
                <p className="site-label mt-2 text-[#a7a296]/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6 md:mt-12">
          <span className="site-label text-[#a7a296]/60">
            Scroll to explore
          </span>
          <a
            href="#work"
            aria-label="Scroll to selected work"
            className="group flex size-11 items-center justify-center rounded-full border border-white/15 text-[#f3f0e8] transition-all duration-300 hover:border-[#c9a15a] hover:bg-[#c9a15a] hover:text-[#0d0d0c]"
          >
            <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
