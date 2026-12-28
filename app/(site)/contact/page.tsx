import { PageHero } from "@/components/site/page-hero";
import { ContactSection } from "@/components/site/contact-section";
import { SITE } from "@/lib/site-data";
import { getHeroData } from "@/lib/site-queries";

export const revalidate = 60;

export const metadata = {
  title: "Contact — Gaurav Dadhich",
  description:
    "Get in touch with Gaurav Dadhich for freelance full-stack and mobile app development projects.",
};

export default async function ContactPage() {
  const heroData = await getHeroData();

  return (
    <>
      <PageHero
        index="05"
        label="Contact"
        title={
          <>
            Let&apos;s <span className="site-serif text-[#b88a3e]">talk</span>
          </>
        }
        description={SITE.availability + " — share your idea, timeline, and goals. I reply within 24 hours with clear next steps."}
      />

      <ContactSection
        hero={heroData}
        compact
        eyebrow="Start a conversation"
        title={
          <>
            Tell me about
            <br />
            <span className="site-serif text-[#c9a15a]">your project.</span>
          </>
        }
        description="A new build, a redesign, or a product that needs a second pair of eyes — send the details and let's find the right path forward."
      />
    </>
  );
}
