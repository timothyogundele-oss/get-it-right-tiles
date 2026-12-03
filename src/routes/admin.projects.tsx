import { createFileRoute } from "@tanstack/react-router";
import { ProjectsAdmin } from "@/components/site/ProjectsAdmin";

export const Route = createFileRoute("/admin/projects")({
  head: () => ({
    meta: [
      { title: "Project Editor — CDK Integrated Industries" },
      {
        name: "description",
        content: "Manage project references for CDK Integrated Industries.",
      },
      { property: "og:title", content: "CDK Project Editor" },
      {
        property: "og:description",
        content: "Private project management for CDK Integrated Industries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProjectsAdmin,
});