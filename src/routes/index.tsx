import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { publishedProjectsQuery } from "@/data/projects";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Positioning } from "@/components/site/Positioning";
import { Projects } from "@/components/site/Projects";
import { Specification } from "@/components/site/Specification";
import { Audience } from "@/components/site/Audience";
import { Collections } from "@/components/site/Collections";
import { CatalogueBand } from "@/components/site/CatalogueBand";
import { Heritage } from "@/components/site/Heritage";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedProjectsQuery),
  head: () => ({
    meta: [
      { title: "CDK — Specification-grade porcelain, made in Nigeria" },
      {
        name: "description",
        content:
          "CDK Integrated Industries. Rectified porcelain tile manufactured to EN 14411 / ISO 13006 in Nigeria. Get it right — you can't afford to do it again.",
      },
      { property: "og:title", content: "CDK — Get it right. You can't afford to do it again." },
      {
        property: "og:description",
        content:
          "Specification-grade porcelain by CDK Integrated Industries, a Chagoury Group company.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: projects } = useSuspenseQuery(publishedProjectsQuery);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Positioning />
      <Projects projects={projects} />
      <Specification />
      <Audience />
      <Collections />
      <CatalogueBand />
      <Heritage />
      <Footer />
    </main>
  );
}
