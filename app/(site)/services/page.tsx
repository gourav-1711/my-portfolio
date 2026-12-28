import { PageHero } from "@/components/site/page-hero";
import { ServicesShowcase } from "@/components/site/services-showcase";
import { ProcessSteps } from "@/components/site/process-steps";
import { Marquee } from "@/components/site/marquee";
import { SiteCta } from "@/components/site/site-cta";
import { MARQUEE_SECONDARY } from "@/lib/site-data";

export const metadata = {
  title: "Services — Gaurav Dadhich",
  description:
    "Full-stack web development, mobile apps, backend engineering, and UI/UX design services by Gaurav Dadhich.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="04"
        label="Services"
        title={
          <>
            What I <span className="site-serif text-[#b88a3e]">do</span>
          </>
        }
        description="End-to-end development that transforms ideas into products. From architecture to deployment, every service is designed to ship reliable, polished software."
      >
        <div className="flex shrink-0 items-center gap-3 rounded-full border border-white/15 px-5 py-3">
          <span className="size-1.5 rounded-full bg-[#b88a3e]" />
          <span className="site-label text-[#a7a296]">04 Core Services</span>
        </div>
      </PageHero>

      <ServicesShowcase showHeader={false} />

      <ProcessSteps
        eyebrow="How we work together"
        title={
          <>
            From idea to{" "}
            <span className="site-serif text-[#b88a3e]">launch.</span>
          </>
        }
        description="A simple, transparent process that keeps you involved at every step, from the first conversation to the final handover."
      />

      <Marquee items={MARQUEE_SECONDARY} variant="gold" reverse />

      <SiteCta
        eyebrow="Ready when you are"
        title={
          <>
            Let&apos;s make it
            <br />
            <span className="site-serif text-[#b88a3e]">real.</span>
          </>
        }
        description="Tell me about your product, timeline, and goals. I will reply within 24 hours with clear next steps."
        label="Start a project"
      />
    </>
  );
}
