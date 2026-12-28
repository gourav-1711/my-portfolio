import { PageHero } from "@/components/site/page-hero";
import { ProjectsExplorer } from "@/components/site/projects-explorer";
import { SiteCta } from "@/components/site/site-cta";
import { getCategories, getProjects } from "@/lib/site-queries";

export const revalidate = 60;

export const metadata = {
  title: "Work — Gaurav Dadhich",
  description:
    "Selected work by Gaurav Dadhich — full-stack web platforms, mobile apps, and digital products.",
};

export default async function WorkPage() {
  const [projects, categories] = await Promise.all([
    getProjects(),
    getCategories(),
  ]);

  return (
    <>
      <PageHero
        index="02"
        label="Portfolio"
        title={
          <>
            Selected{" "}
            <span className="site-serif text-[#b88a3e]">Work</span>
          </>
        }
        description="A collection of products, platforms, and experiments. Each project is built with clean logic, considered design, and attention to the details users feel."
      >
        <div className="flex shrink-0 items-center gap-3 rounded-full border border-white/15 px-5 py-3">
          <span className="size-1.5 rounded-full bg-[#b88a3e]" />
          <span className="site-label text-[#a7a296]">
            {String(projects.length).padStart(2, "0")} Projects
          </span>
        </div>
      </PageHero>

      <section className="site-container py-14 md:py-20">
        <ProjectsExplorer projects={projects} categories={categories} />
      </section>

      <SiteCta
        eyebrow="Have an idea?"
        title={
          <>
            Your project could
            <br />
            be <span className="site-serif text-[#b88a3e]">next.</span>
          </>
        }
        description="Bring the idea, the rough sketch, or the existing product. I will help shape it into something fast, clear, and ready to launch."
        label="Start a project"
      />
    </>
  );
}
