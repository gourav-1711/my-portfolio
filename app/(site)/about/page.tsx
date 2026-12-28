import Link from "next/link";
import { ArrowUpRight, Download, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ProcessSteps } from "@/components/site/process-steps";
import { TechStack } from "@/components/site/tech-stack";
import { SiteCta } from "@/components/site/site-cta";
import { Reveal } from "@/components/site/reveal";
import { ClipReveal } from "@/components/site/clip-reveal";
import { StatsBand } from "@/components/site/stats-band";
import {
  ABOUT_PARAGRAPHS,
  CAPABILITIES,
  SERVICES,
  SITE,
  getHero,
} from "@/lib/site-data";
import { getHeroData, getProjects, getSkills } from "@/lib/site-queries";

export const revalidate = 60;

export const metadata = {
  title: "About — Gaurav Dadhich",
  description:
    "About Gaurav Dadhich — a full-stack and mobile developer building fast, reliable, and carefully designed digital products.",
};

export default async function AboutPage() {
  const [heroData, skills, projects] = await Promise.all([
    getHeroData(),
    getSkills(),
    getProjects(),
  ]);
  const activeHero = getHero(heroData);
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

  return (
    <>
      <PageHero
        index="03"
        label="About"
        title={
          <>
            About <span className="site-serif text-[#b88a3e]">me</span>
          </>
        }
        description="A full-stack and mobile developer who believes great ideas deserve exceptional execution. I blend clean engineering with design that feels intentional."
      />

      <section className="border-b border-white/10">
        <div className="site-container py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ClipReveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#181816]">
                <div className="relative">
                  <img
                    src={activeHero.bannerUrl || "/img/banner.webp"}
                    alt={SITE.name}
                    className="aspect-[4/5] w-full object-cover grayscale-[25%] transition-all duration-700 hover:scale-[1.03] hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="site-label text-white/70">Based in</p>
                    <p className="mt-1 font-display text-xl font-black uppercase leading-none tracking-tight">
                      Jodhpur, Rajasthan, India
                    </p>
                  </div>
                </div>
              </ClipReveal>

              <Reveal delay={0.12} className="mt-6 flex flex-wrap items-center gap-3">
                {activeHero.resumeUrl && (
                  <a
                    href={activeHero.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#ece9e2] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0d0d0c] transition-all hover:bg-[#b88a3e] hover:text-[#0d0d0c]"
                  >
                    <Download className="size-3.5" />
                    Download Resume
                  </a>
                )}
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex size-11 items-center justify-center rounded-full border border-white/15 text-[#f3f0e8] transition-all hover:border-[#ece9e2] hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
                    >
                      <Icon className="size-4" />
                    </a>
                  );
                })}
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="site-label text-[#b88a3e]">My story</p>
                <h2 className="site-display mt-5 text-[clamp(2.2rem,4.8vw,4.2rem)]">
                  Design-minded engineer,
                  <br />
                  detail-obsessed{" "}
                  <span className="site-serif text-[#b88a3e]">builder.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-[#a7a296] md:text-lg">
                  {ABOUT_PARAGRAPHS.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-12 border-t border-white/15 pt-8">
                  <p className="site-label text-[#a7a296]/80">What I bring</p>
                  <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                    {CAPABILITIES.map((capability, index) => (
                      <div
                        key={capability}
                        className="flex items-center justify-between border-b border-white/10 pb-3"
                      >
                        <span className="text-sm font-medium text-[#f3f0e8] md:text-base">
                          {capability}
                        </span>
                        <span className="site-label text-[#b88a3e]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <Link
                  href="/contact"
                  className="site-link group mt-10 inline-flex pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#f3f0e8]"
                >
                  Work with me
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <StatsBand
        stats={[
          { value: Math.max(projects.length, 1), suffix: "+", label: "Projects shipped" },
          { value: Math.max(skills.length, 8), suffix: "+", label: "Technologies used" },
          { value: SERVICES.length, suffix: "", label: "Core services" },
          { value: 24, suffix: "h", label: "Reply window" },
        ]}
      />

      <ProcessSteps
        eyebrow="How I work"
        title={
          <>
            A process built on{" "}
            <span className="site-serif text-[#b88a3e]">clarity.</span>
          </>
        }
        description="Every project starts with understanding the goal, then moves through a clear, collaborative path from first sketch to launch."
      />

      <section className="border-b border-white/10 bg-[#111110]">
        <div className="site-container py-20 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="site-label flex items-center gap-3 text-[#a7a296]">
                  <span className="h-px w-8 bg-[#b88a3e]" />
                  <span>Tech Stack</span>
                </div>
                <h2 className="site-display mt-7 text-[clamp(2.6rem,6.5vw,5.6rem)]">
                  Tools I build{" "}
                  <span className="site-serif text-[#b88a3e]">with.</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-[#a7a296] md:text-lg">
                The tools and technologies I use every day to build scalable
                products across web, mobile, and backend.
              </p>
            </div>
          </Reveal>

          <div className="mt-12">
            <TechStack skills={skills} />
          </div>
        </div>
      </section>

      <SiteCta />
    </>
  );
}
