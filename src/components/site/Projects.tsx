import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { ImageSlot } from "@/components/site/ImageSlot";
import { projectContexts } from "@/data/project-contexts";
import type { PublishedProject } from "@/lib/projects.functions";

export function Projects({ projects }: { projects: PublishedProject[] }) {
  const cards =
    projects.length > 0
      ? projects.slice(0, 3).map((project) => ({
          id: project.id,
          sector: project.sector,
          title: project.title,
          caption: project.location,
          imageUrl: project.imagePreviewUrl,
          imageAlt: project.image_alt || `${project.title}, ${project.location}`,
          imageSlot: null,
        }))
      : projectContexts.map((context) => ({
          id: context.id,
          sector: context.sector,
          title: context.title,
          caption: "Project photography to be added",
          imageUrl: null,
          imageAlt: context.imageLabel,
          imageSlot: `home.projects.${context.id}` as const,
        }));

  return (
    <section id="projects" className="bg-surface py-28 text-surface-foreground">
      <div className="max-frame container-edge">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">02 — Our Projects</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.75rem)]">
              Spaces made to last.
            </h2>
          </div>
          <Button asChild variant="link" className="self-start p-0 text-foreground md:self-end">
            <Link to="/projects">Explore our projects <span aria-hidden>→</span></Link>
          </Button>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {cards.map((project) => (
            <article key={project.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  />
                ) : project.imageSlot ? (
                  <ImageSlot
                    slot={project.imageSlot}
                    ratio="4 / 5"
                    className="h-full w-full border-0"
                  />
                ) : (
                  <ImagePlaceholder
                    label={project.imageAlt}
                    ratio="4 / 5"
                    className="h-full w-full border-0"
                  />
                )}
                <span className="absolute left-4 top-4 bg-background/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground">
                  {project.sector}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl">{project.title}</h3>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {project.caption}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
