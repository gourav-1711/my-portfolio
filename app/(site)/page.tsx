import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { ServiceSummary } from "@/components/site/service-summary";
import { FeaturedWorks } from "@/components/site/featured-works";
import { QuoteSection } from "@/components/site/quote-section";
import { FramesBento } from "@/components/site/frames-bento";
import { ServicesShowcase } from "@/components/site/services-showcase";
import { TechStack } from "@/components/site/tech-stack";
import { ContactSection } from "@/components/site/contact-section";
import { Reveal } from "@/components/site/reveal";
import {
  ABOUT_PARAGRAPHS,
  CAPABILITIES,
  MARQUEE_QUOTES,
  MARQUEE_SECONDARY,
} from "@/lib/site-data";
import {
  getHeroData,
  getProjects,
  getSkills,
} from "@/lib/site-queries";

export const revalidate = 60;

export default async function HomePage() {
  const [heroData, projects, skills] = await Promise.all([
    getHeroData(),
    getProjects(),
    getSkills(),
  ]);

  const sorted = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
  const featured = sorted.slice(0, 5);
  const frames = sorted.filter((project) => Boolean(project.img)).slice(0, 8);

  return (
    <>
      <Hero
        hero={heroData}
        projectCount={projects.length}
        skillCount={skills.length}
      />

      <ServiceSummary />

      <section id="work" className="border-b border-white/10">
        <div className="site-container py-20 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="site-label flex items-center gap-3 text-[#a7a296]">
                  <span className="h-px w-8 bg-[#b88a3e]" />
                  <span>01 — Selected Work</span>
                </div>
                <h2 className="site-display mt-7 text-[clamp(2.8rem,8vw,7rem)]">
                  Selected{" "}
                  <span className="site-serif text-[#b88a3e]">work.</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-[#a7a296] md:text-lg">
                Featured projects that show how I solve real problems with
                clean logic, considered design, and performance in mind.
              </p>
            </div>
          </Reveal>

          {featured.length > 0 ? (
            <FeaturedWorks projects={featured} />
          ) : (
            <div className="rounded-3xl border border-dashed border-white/20 py-24 text-center">
              <p className="site-display text-3xl">Work in progress</p>
              <p className="mt-3 text-sm text-[#a7a296]">
                New projects are on the way. Add projects from the dashboard.
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-end">
            <Link
              href="/work"
              className="site-link group w-fit pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#f3f0e8]"
            >
              View all {projects.length} projects
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <Marquee items={MARQUEE_QUOTES} variant="bone" />
      <QuoteSection />
      <Marquee items={MARQUEE_SECONDARY} variant="gold" reverse />

      <ServicesShowcase />

      <section id="about" className="scroll-mt-24 border-b border-white/10">
        <div className="site-container py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="site-label flex items-center gap-3 text-[#a7a296]">
                <span className="h-px w-8 bg-[#b88a3e]" />
                <span>03 — About</span>
              </div>
              <h2 className="site-display mt-7 text-[clamp(2.6rem,5.6vw,4.8rem)]">
                Craft in details,
                <br />
                strength in{" "}
                <span className="site-serif text-[#b88a3e]">structure.</span>
              </h2>
              <p className="mt-7 max-w-md text-base leading-relaxed text-[#a7a296] md:text-lg">
                {ABOUT_PARAGRAPHS[0]}
              </p>
              <Link
                href="/about"
                className="site-link group mt-8 w-fit pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#f3f0e8]"
              >
                More about me
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="border-l-2 border-[#b88a3e] pl-6 md:pl-8">
                <p className="site-serif text-2xl leading-snug text-[#f3f0e8] md:text-4xl">
                  &ldquo;Precision in every pixel, intent in every
                  interaction.&rdquo;
                </p>
              </div>
              <div className="mt-10 grid gap-7 text-base leading-relaxed text-[#a7a296] md:grid-cols-2 md:gap-10 md:text-lg">
                <p>{ABOUT_PARAGRAPHS[1]}</p>
                <p>{ABOUT_PARAGRAPHS[2]}</p>
              </div>

              <div className="mt-12 border-t border-white/15 pt-8">
                <p className="site-label text-[#a7a296]/80">Capabilities</p>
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
          </div>
        </div>
      </section>

      <section id="frames" className="scroll-mt-24 border-b border-white/10">
        <div className="site-container py-20 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="site-label flex items-center gap-3 text-[#a7a296]">
                  <span className="h-px w-8 bg-[#b88a3e]" />
                  <span>04 — Frames</span>
                </div>
                <h2 className="site-display mt-7 text-[clamp(2.8rem,7.5vw,6.5rem)]">
                  In the{" "}
                  <span className="site-serif text-[#b88a3e]">frame.</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-[#a7a296] md:text-lg">
                A closer look at the products, platforms, and interfaces I have
                shipped across web and mobile.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <FramesBento projects={frames} />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#111110]">
        <div className="site-container py-20 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="site-label flex items-center gap-3 text-[#a7a296]">
                  <span className="h-px w-8 bg-[#b88a3e]" />
                  <span>05 — Tech Stack</span>
                </div>
                <h2 className="site-display mt-7 text-[clamp(2.6rem,6.5vw,5.6rem)]">
                  Tools I build{" "}
                  <span className="site-serif text-[#b88a3e]">with.</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-[#a7a296] md:text-lg">
                A focused stack I use to ship scalable, production-ready
                products across web and mobile.
              </p>
            </div>
          </Reveal>

          <div className="mt-12">
            <TechStack skills={skills} />
          </div>
        </div>
      </section>

      <ContactSection hero={heroData} eyebrow="06 — Contact" />
    </>
  );
}
