import { queryOptions } from "@tanstack/react-query";
import { getPublishedProjects } from "@/lib/projects.functions";

export const publishedProjectsQuery = queryOptions({
  queryKey: ["projects", "published"],
  queryFn: () => getPublishedProjects(),
});