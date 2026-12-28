import { PROCESS } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";

interface ProcessStepsProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
}

export function ProcessSteps({
  eyebrow = "Process",
  title,
  description = "A clear, collaborative process that keeps projects moving and removes surprises.",
}: ProcessStepsProps) {
  return (
    <section className="border-b border-white/10">
      <div className="site-container py-20 md:py-28">
        <Reveal>
          <div className="site-label flex items-center gap-3 text-[#a7a296]">
            <span className="h-px w-8 bg-[#b88a3e]" />
            <span>{eyebrow}</span>
          </div>
          <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="site-display text-[clamp(2.4rem,6vw,5rem)]">
              {title || (
                <>
                  How we get{" "}
                  <span className="site-serif text-[#b88a3e]">there.</span>
                </>
              )}
            </h2>
            <p className="max-w-md text-base leading-relaxed text-[#a7a296] md:text-lg">
              {description}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, index) => (
            <Reveal
              key={step.step}
              delay={index * 0.08}
              className="group border-t border-white/15 py-8 sm:pr-8"
            >
              <div className="flex items-center justify-between">
                <span className="site-display text-4xl text-[#b88a3e]">
                  {step.step}
                </span>
                <span className="h-px w-10 bg-white/20 transition-all duration-500 group-hover:w-16 group-hover:bg-[#b88a3e]" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a7a296]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
