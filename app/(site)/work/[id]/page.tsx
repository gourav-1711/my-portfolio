import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { MaskReveal, Reveal } from "@/components/site/reveal";
import { ProjectMedia } from "@/components/site/project-media";
import { ProjectGallery } from "@/components/site/project-gallery";
import { SiteCta } from "@/components/site/site-cta";
import { isGif } from "@/lib/site-data";
import {
  getProjectById,
  getProjects,
} from "@/lib/site-queries";
import {
  getProjectCategories,
  getProjectFeatures,
  getProjectGallery,
  getProjectResults,
} from "@/lib/site-data";

export const revalidate = 60;

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    return { title: "Project not found — Gaurav Dadhich" };
  }

  return {
    title: `${project.title} — Gaurav Dadhich`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Gaurav Dadhich`,
      description: project.description,
      images: project.img ? [{ url: project.img }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectById(id),
    getProjects(),
  ]);

  if (!project) notFound();

  const categories = getProjectCategories(project);
  const gallery = getProjectGallery(project);
  const cover = project.img || gallery[0] || "";
  const galleryImages = gallery.filter((url) => url !== cover);
  const features = getProjectFeatures(project);
  const results = getProjectResults(project);
  const tags = Array.isArray(project.tags)
    ? project.tags.filter(Boolean)
    : [];

  const paragraphs = (project.longDescription || project.description || "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const year =
    project.year ||
    (project.createdAt
      ? String(new Date(project.createdAt).getFullYear())
      : "");

  const facts: { label: string; value: string }[] = [
    { label: "Role", value: project.role || "" },
    { label: "Client", value: project.client || "" },
    { label: "Year", value: year },
    { label: "Timeline", value: project.duration || "" },
    { label: "Status", value: project.status || "" },
    { label: "Category", value: categories.join(", ") },
  ].filter((fact) => fact.value);

  const currentIndex = allProjects.findIndex((item) => item.id === project.id);
  const nextProject =
    allProjects.length > 1 && currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 pt-28 md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(201,161,90,0.10),transparent_55%)]"
        />

        <div className="site-container relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Reveal y={12}>
              <Link
                href="/work"
                className="site-label group inline-flex items-center gap-2 text-[#a7a296] transition-colors hover:text-[#f3f0e8]"
              >
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
                All work
              </Link>
            </Reveal>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a7a296]"
                >
                  {category}
                </span>
              ))}
              {project.status && (
                <span className="rounded-full bg-[#ece9e2] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c]">
                  {project.status}
                </span>
              )}
              {year && (
                <span className="site-label text-[#a7a296]/80">{year}</span>
              )}
            </div>
          </div>

          <h1 className="site-display mt-8 text-[clamp(2.8rem,8.5vw,8rem)]">
            <MaskReveal>{project.title}</MaskReveal>
          </h1>

          <div className="mt-8 h-px w-full bg-white/20 md:mt-10" />

          <div className="flex flex-col gap-8 pb-10 pt-8 md:flex-row md:items-end md:justify-between md:pb-14 md:pt-10">
            {(project.liveUrl || project.githubUrl) && (
              <Reveal delay={0.08} className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#ece9e2] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0d0d0c] transition-all hover:bg-[#b88a3e] hover:text-[#0d0d0c]"
                  >
                    <ExternalLink className="size-3.5" />
                    Live Demo
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#f3f0e8] transition-all hover:border-[#ece9e2] hover:bg-[#ece9e2] hover:text-[#0d0d0c]"
                  >
                    <Code2 className="size-3.5" />
                    Source Code
                  </a>
                )}
              </Reveal>
            )}

            <Reveal
              delay={0.12}
              className="md:ml-auto md:max-w-2xl md:text-right"
            >
              <p className="text-base font-medium uppercase leading-relaxed tracking-[0.06em] text-[#a7a296] md:text-lg">
                {project.description}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="site-container py-8 md:py-12">
          <Reveal y={18}>
            <ProjectMedia
              src={cover}
              alt={project.title}
              loading="eager"
              className="aspect-[16/10] rounded-[1.75rem] border border-white/10 md:rounded-[2.5rem]"
            />
          </Reveal>
        </div>
      </section>

      {facts.length > 0 && (
        <section className="border-b border-white/10">
          <div className="site-container grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-6 md:py-10">
            {facts.map((fact) => (
              <div key={fact.label}>
                <p className="site-label text-[#a7a296]/80">{fact.label}</p>
                <p className="mt-2 text-sm font-medium text-[#f3f0e8] md:text-base">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="border-b border-white/10">
        <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="site-label text-[#b88a3e]">Overview</p>
            <h2 className="site-display mt-5 text-[clamp(2.2rem,4.4vw,3.8rem)]">
              About the
              <br />
              <span className="site-serif text-[#b88a3e]">project.</span>
            </h2>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <div className="flex flex-col gap-6 text-base leading-relaxed text-[#a7a296] md:text-lg">
                {paragraphs.length > 0 ? (
                  paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                ) : (
                  <p>More details about this project will be added soon.</p>
                )}
              </div>
            </Reveal>

            {tags.length > 0 && (
              <Reveal delay={0.16}>
                <div className="mt-10 border-t border-white/15 pt-6">
                  <p className="site-label text-[#a7a296]/80">Tech Stack</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-[#151513] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#f3f0e8]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {features.length > 0 && (
        <section className="border-b border-white/10">
          <div className="site-container py-16 md:py-24">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="site-label text-[#b88a3e]">Highlights</p>
                  <h2 className="site-display mt-5 text-[clamp(2.2rem,5vw,4.4rem)]">
                    Key{" "}
                    <span className="site-serif text-[#b88a3e]">
                      features.
                    </span>
                  </h2>
                </div>
                <span className="site-label text-[#a7a296]/80">
                  {String(features.length).padStart(2, "0")} Features
                </span>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Reveal
                  key={`${feature}-${index}`}
                  delay={(index % 3) * 0.07}
                  className="group rounded-[1.5rem] border border-white/12 bg-[#151513] p-6 transition-colors duration-300 hover:border-[#b88a3e] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="site-display text-3xl text-[#b88a3e]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Sparkles className="size-4 text-white/25 transition-colors group-hover:text-[#b88a3e]" />
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#f3f0e8] md:text-lg">
                    {feature}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {results.length > 0 && (
        <section className="site site-dark border-b border-white/10">
          <div className="site-container py-16 md:py-24">
            <Reveal>
              <p className="site-label text-[#c9a15a]">Outcome</p>
              <h2 className="site-display mt-5 text-[clamp(2.2rem,5vw,4.4rem)] text-[#f3f0e8]">
                Results that{" "}
                <span className="site-serif text-[#c9a15a]">matter.</span>
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((result, index) => (
                <Reveal
                  key={`${result.label}-${index}`}
                  delay={(index % 3) * 0.08}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-7 md:p-9"
                >
                  {result.value && (
                    <p className="site-display text-[clamp(2rem,4vw,3.4rem)] text-[#c9a15a]">
                      {result.value}
                    </p>
                  )}
                  <p
                    className={
                      result.value
                        ? "mt-3 text-base text-[#f3f0e8]/70"
                        : "text-lg text-[#f3f0e8]"
                    }
                  >
                    {result.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {galleryImages.length > 0 && (
        <section className="border-b border-white/10">
          <div className="site-container py-16 md:py-24">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="site-label text-[#b88a3e]">Gallery</p>
                  <h2 className="site-display mt-5 text-[clamp(2.2rem,5vw,4.4rem)]">
                    Inside the{" "}
                    <span className="site-serif text-[#b88a3e]">build.</span>
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  {galleryImages.some((url) => isGif(url)) && (
                    <span className="rounded-full bg-[#b88a3e] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0d0c]">
                      Includes GIFs
                    </span>
                  )}
                  <span className="site-label text-[#a7a296]/80">
                    {String(galleryImages.length).padStart(2, "0")} Media
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="mt-10">
              <ProjectGallery images={galleryImages} title={project.title} />
            </div>
          </div>
        </section>
      )}

      {nextProject && (
        <section className="border-b border-white/10">
          <div className="site-container py-16 md:py-20">
            <Link href={`/work/${nextProject.id}`} className="group block">
              <p className="site-label text-[#b88a3e]">Next project</p>
              <div className="mt-5 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <h2 className="site-display text-[clamp(2.2rem,6vw,5rem)] transition-colors duration-300 group-hover:text-[#b88a3e]">
                  {nextProject.title}
                </h2>
                <div className="flex items-center gap-6">
                  {nextProject.img && (
                    <div className="hidden h-24 w-36 overflow-hidden rounded-2xl border border-white/10 sm:block">
                      <img
                        src={nextProject.img}
                        alt={nextProject.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#b88a3e] group-hover:bg-[#b88a3e] group-hover:text-[#0d0d0c]">
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <SiteCta />
    </>
  );
}
