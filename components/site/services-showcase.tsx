import { SERVICES } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";

interface ServicesShowcaseProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  showHeader?: boolean;
}

export function ServicesShowcase({
  eyebrow = "02 — Services",
  title,
  description = "End-to-end development that turns ideas into products. From architecture to deployment, delivered with care.",
  showHeader = true,
}: ServicesShowcaseProps) {
  return (
    <section
      id="services"
      className="site site-dark relative scroll-mt-24 rounded-t-[2.5rem] md:rounded-t-[3.5rem]"
    >
      {showHeader && (
        <div className="site-container pb-12 pt-20 md:pb-16 md:pt-28">
          <Reveal>
            <div className="site-label flex items-center gap-3 text-[#f3f0e8]/50">
              <span className="h-px w-8 bg-[#c9a15a]" />
              <span>{eyebrow}</span>
            </div>
            <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="site-display text-[clamp(2.8rem,7.5vw,6.5rem)] text-[#f3f0e8]">
                {title || (
                  <>
                    What I <span className="site-serif text-[#c9a15a]">do.</span>
                  </>
                )}
              </h2>
              <p className="max-w-md text-base leading-relaxed text-[#f3f0e8]/60 md:text-lg">
                {description}
              </p>
            </div>
          </Reveal>
        </div>
      )}

      <div
        className={`site-container pb-20 md:pb-28 ${
          showHeader ? "" : "pt-16 md:pt-20"
        }`}
      >
        {SERVICES.map((service, index) => (
          <article
            key={service.id}
            style={{
              top: `calc(6.5rem + ${index * 1.75}rem)`,
            }}
            className="group relative mb-5 flex min-h-[58vh] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[#111110] p-7 transition-colors duration-500 hover:border-white/20 md:sticky md:min-h-[64vh] md:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#c9a15a]/10 blur-3xl transition-opacity duration-700 group-hover:bg-[#c9a15a]/20"
            />

            <div className="relative flex items-start justify-between gap-6">
              <div className="flex items-start gap-5 md:gap-8">
                <span className="site-display text-5xl text-white/15 md:text-7xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="max-w-xl">
                  <p className="site-serif text-xl text-[#c9a15a] md:text-2xl">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#f3f0e8]/60 md:text-lg">
                    {service.description}
                  </p>
                </div>
              </div>
              <span className="site-label hidden text-[#f3f0e8]/35 md:block">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(SERVICES.length).padStart(2, "0")}
              </span>
            </div>

            <div className="relative mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <h3 className="site-display text-[clamp(2rem,4.6vw,4rem)] text-[#f3f0e8]">
                {service.title}
              </h3>

              <div className="grid w-full max-w-xl gap-0 border-t border-white/10">
                {service.deliverables.map((item, itemIndex) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-4 border-b border-white/10 py-3"
                  >
                    <span className="text-sm text-[#f3f0e8]/75 md:text-base">
                      {item}
                    </span>
                    <span className="site-label text-[#c9a15a]/70">
                      0{itemIndex + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
