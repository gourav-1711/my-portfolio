import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

interface SiteCtaProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: string;
  href?: string;
  label?: string;
}

export function SiteCta({
  eyebrow = "Next step",
  title,
  description = "Have a product idea or a problem worth solving? Let's turn it into something fast, reliable, and memorable.",
  href = "/contact",
  label = "Start a project",
}: SiteCtaProps) {
  return (
    <section className="border-b border-white/10">
      <div className="site-container py-20 md:py-28">
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="site-label text-[#b88a3e]">{eyebrow}</p>
              <h2 className="site-display mt-6 max-w-4xl text-[clamp(2.6rem,7vw,6rem)]">
                {title || (
                  <>
                    Have a project
                    <br />
                    in <span className="site-serif text-[#b88a3e]">mind?</span>
                  </>
                )}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a7a296] md:text-lg">
                {description}
              </p>
            </div>
            <Link
              href={href}
              className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#ece9e2] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0d0d0c] transition-all hover:bg-[#b88a3e] hover:text-[#0d0d0c] lg:self-end"
            >
              {label}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
