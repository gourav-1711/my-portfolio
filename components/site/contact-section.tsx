import { ContactForm } from "@/components/site/contact-form";
import { Reveal } from "@/components/site/reveal";
import { SITE, getHero } from "@/lib/site-data";
import type { HeroData } from "@/lib/types";

interface ContactSectionProps {
  hero?: HeroData | null;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  compact?: boolean;
}

export function ContactSection({
  hero,
  eyebrow = "06 — Contact",
  title,
  description = "Whether it is a new build or improving an existing product, I am open to meaningful conversations. Tell me what you are working on.",
  compact = false,
}: ContactSectionProps) {
  const activeHero = getHero(hero);
  const socials = activeHero.socials || {};
  const email = socials.email || SITE.email;

  const socialItems = [
    {
      label: "GitHub",
      href: socials.github || "https://github.com/gourav-1711",
    },
    {
      label: "LinkedIn",
      href:
        socials.linkedin ||
        "https://www.linkedin.com/in/gaurav-dadhich-92a571353/",
    },
    {
      label: "Instagram",
      href: socials.instagram || "https://www.instagram.com/gaurav.dadhich",
    },
  ];

  return (
    <section
      id="contact"
      className="site site-dark relative scroll-mt-24 overflow-hidden rounded-t-[2.5rem] md:rounded-t-[3.5rem]"
    >
      <div className={`site-container ${compact ? "py-16 md:py-20" : "py-20 md:py-28"}`}>
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div className="site-label flex items-center gap-3 text-[#f3f0e8]/50">
              <span className="h-px w-8 bg-[#c9a15a]" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="site-display mt-7 text-[clamp(2.8rem,6.8vw,5.8rem)] text-[#f3f0e8]">
              {title || (
                <>
                  Let&apos;s work
                  <br />
                  <span className="site-serif text-[#c9a15a]">together.</span>
                </>
              )}
            </h2>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#f3f0e8]/60 md:text-lg">
              {description}
            </p>

            <div className="mt-12 border-t border-white/10">
              <div className="border-b border-white/10 py-5 md:py-6">
                <p className="site-label text-[#f3f0e8]/40">E-mail</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block break-all font-display text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-tight tracking-tight text-[#f3f0e8] transition-colors hover:text-[#c9a15a]"
                >
                  {email}
                </a>
              </div>
              <div className="border-b border-white/10 py-5 md:py-6">
                <p className="site-label text-[#f3f0e8]/40">Location</p>
                <p className="mt-2 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-tight tracking-tight text-[#f3f0e8]">
                  {SITE.location}
                </p>
              </div>
              <div className="py-5 md:py-6">
                <p className="site-label text-[#f3f0e8]/40">Social media</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {socialItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3f0e8]/75 transition-colors hover:text-[#c9a15a]"
                    >
                      <span className="text-[#c9a15a]/60 transition-colors group-hover:text-[#c9a15a]">
                        [
                      </span>
                      {item.label}
                      <span className="text-[#c9a15a]/60 transition-colors group-hover:text-[#c9a15a]">
                        ]
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:p-9">
              <div className="mb-8 flex items-center gap-3">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-emerald-400" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                <span className="site-label text-[#f3f0e8]/60">
                  {SITE.availability}
                </span>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
