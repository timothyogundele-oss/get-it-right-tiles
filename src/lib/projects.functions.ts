import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { canSignProjectPhoto } from "@/lib/project-photo-access";
import { PROJECT_IMAGE_BUCKET } from "@/lib/projects-admin";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

export type PublishedProject = Pick<
  ProjectRow,
  "id" | "title" | "sector" | "location" | "summary" | "specification" | "image_url" | "image_alt"
> & { imagePreviewUrl: string | null };

function createServerFetch(apiKey: string): typeof fetch {
  return (input, init) => {
    const requestHeaders =
      typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined;
    const headers = new Headers(requestHeaders);

    if (init?.headers) {
      new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    }

    if (apiKey.startsWith("sb_") && headers.get("Authorization") === `Bearer ${apiKey}`) {
      headers.delete("Authorization");
    }

    headers.set("apikey", apiKey);
    return fetch(input, { ...init, headers });
  };
}

export const getPublishedProjects = createServerFn({ method: "GET" }).handler(async () => {
  const supabaseUrl = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

  if (!supabaseUrl || !publishableKey) {
    console.error("Project portfolio data is unavailable because its connection is not configured.");
    return [] satisfies PublishedProject[];
  }

  const client = createClient<Database>(supabaseUrl, publishableKey, {
    global: { fetch: createServerFetch(publishableKey) },
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { data, error } = await client
    .from("projects")
    .select("id, title, sector, location, summary, specification, image_url, image_alt, published")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Could not load published CDK projects.");
    return [] satisfies PublishedProject[];
  }

  const projects = data ?? [];
  let signPublishedImage: ((path: string) => Promise<string | null>) | undefined;

  if (projects.some(canSignProjectPhoto)) {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      signPublishedImage = async (path) => {
        try {
          const { data: signedImage, error: imageError } = await supabaseAdmin.storage
            .from(PROJECT_IMAGE_BUCKET)
            .createSignedUrl(path, 60 * 60 * 24);

          if (imageError) {
            console.error("A published project photo could not be prepared.");
            return null;
          }

          return signedImage.signedUrl;
        } catch {
          console.error("A published project photo could not be prepared.");
          return null;
        }
      };
    } catch {
      console.error("Published CDK project photos could not be prepared.");
    }
  }

  return Promise.all(
    projects.map(async (project): Promise<PublishedProject> => {
      const projectDetails = {
        id: project.id,
        title: project.title,
        sector: project.sector,
        location: project.location,
        summary: project.summary,
        specification: project.specification,
        image_url: project.image_url,
        image_alt: project.image_alt,
      };

      if (!canSignProjectPhoto(project)) {
        return { ...projectDetails, imagePreviewUrl: null };
      }

      const imagePreviewUrl = signPublishedImage
        ? await signPublishedImage(project.image_url)
        : null;

      return { ...projectDetails, imagePreviewUrl };
    }),
  );
});