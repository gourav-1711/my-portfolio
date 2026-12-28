import { MaskReveal, Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  index?: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Inner-page header, adapted from the awwwards AnimatedHeaderSection:
 * small label row, giant display title, full-width rule, then a
 * right-aligned statement.
 */
export function PageHero({
  index,
  label,
  title,
  description,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10 pt-32 md:pt-44",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(201,161,90,0.10),transparent_55%)]" />

      <div className="site-container relative">
        <Reveal y={12}>
          <div className="site-label flex items-center gap-3 text-[#a7a296]">
            {index && <span className="text-[#b88a3e]">{index}</span>}
            <span className="h-px w-8 bg-white/25" />
            <span>{label}</span>
          </div>
        </Reveal>

        <h1 className="site-display mt-7 text-[clamp(3.3rem,11vw,10.5rem)]">
          <MaskReveal>{title}</MaskReveal>
        </h1>
      </div>

      <div className="site-container relative mt-8 md:mt-10">
        <div className="h-px w-full bg-white/20" />
      </div>

      <div className="site-container relative flex flex-col gap-7 pb-12 pt-8 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-16 md:pt-10">
        {children ? (
          <Reveal delay={0.08} className="shrink-0">
            {children}
          </Reveal>
        ) : (
          <span aria-hidden="true" />
        )}

        {description && (
          <Reveal delay={0.12} className="md:ml-auto md:max-w-3xl md:text-right">
            <p className="text-base font-medium uppercase leading-relaxed tracking-[0.08em] text-[#a7a296] md:text-lg lg:text-xl">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
