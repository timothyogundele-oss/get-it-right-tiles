import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/site/Footer";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { ImageSlot } from "@/components/site/ImageSlot";
import { Nav } from "@/components/site/Nav";
import { projectContexts } from "@/data/project-contexts";
import { publishedProjectsQuery } from "@/data/projects";
import { useSuspenseQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Projects — CDK Integrated Industries" },
      {
        name: "description",
        content:
          "Explore CDK Integrated Industries projects and the residential, hospitality and commercial spaces finished with porcelain tile.",
      },
      { property: "og:title", content: "Our Projects — CDK Integrated Industries" },
      {
        property: "og:description",
        content: "Project references from CDK Integrated Industries, Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedProjectsQuery),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { data: projects } = useSuspenseQuery(publishedProjectsQuery);
  const [activeSector, setActiveSector] = useState("All");
  const sectors = ["All", ...new Set(projects.map((project) => project.sector))];
  const visibleProjects =
    activeSector === "All"
      ? projects
      : projects.filter((project) => project.sector === activeSector);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <PageHero page="projects">
        <div className="max-frame container-edge">
          <p className="eyebrow !text-ink-foreground/60">CDK Integrated Industries</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,6.4vw,6rem)] leading-[0.98]">
            Our Projects.
            <br />
            <span className="italic text-ink-foreground/80">Built to belong.</span>
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="max-w-xl text-[15px] leading-relaxed text-ink-foreground/75 md:col-span-6">
              A considered surface can change how a room feels and how it performs. Explore
              CDK project references across homes, hospitality and commercial spaces.
            </p>
            <p className="eyebrow md:col-span-3 md:col-start-10 md:text-right !text-ink-foreground/60">
              Nigeria · Porcelain surfaces
            </p>
          </div>
        </div>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="max-frame container-edge">
          <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">01 — Project archive</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)]">
                Work, in context.
              </h2>
            </div>
            {projects.length > 0 && (
              <div className="flex flex-wrap gap-2" aria-label="Filter projects by sector">
                {sectors.map((sector) => (
                  <Button
                    key={sector}
                    type="button"
                    size="sm"
                    variant={activeSector === sector ? "default" : "outline"}
                    onClick={() => setActiveSector(sector)}
                  >
                    {sector}
                  </Button>
                ))}
              </div>
            )}
          </div>
          <ImageSlot slot="projects.intro" className="mt-10" />

          {projects.length > 0 ? (
            <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <article key={project.id} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    {project.imagePreviewUrl ? (
                      <img
                        src={project.imagePreviewUrl}
                        alt={project.image_alt || `${project.title}, ${project.location}`}
                        loading={index < 3 ? "eager" : "lazy"}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <ImagePlaceholder
                        label={`${project.title} — ${project.location}`}
                        ratio="4 / 3"
                        className="h-full w-full border-0"
                      />
                    )}
                    <span className="absolute left-4 top-4 bg-background/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground">
                      {project.sector}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-2xl">{project.title}</h3>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {project.location}
                    </span>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  {project.specification && (
                    <p className="mt-3 border-t border-border pt-3 text-[11px] uppercase tracking-[0.12em] text-foreground/70">
                      {project.specification}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <>
              <p className="mt-8 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                Project photography and verified project details are being prepared. These
                spaces mark the kinds of settings CDK serves; they are not project credits.
              </p>
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {projectContexts.map((context) => (
                  <article key={context.id}>
                    <ImageSlot
                      slot={`projects.${context.id}`}
                      ratio="4 / 3"
                      className="w-full"
                    />
                    <p className="eyebrow mt-5">{context.sector}</p>
                    <h3 className="mt-2 font-display text-2xl">{context.title}</h3>
                    <p className="mt-2 text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                      Project photography to be added
                    </p>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="bg-surface py-16 text-surface-foreground md:py-20">
        <div className="max-frame container-edge flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)]">
              Tell us what you are building.
            </h2>
          </div>
          <Button asChild>
            <Link to="/contact-us">
              Request a quote <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
