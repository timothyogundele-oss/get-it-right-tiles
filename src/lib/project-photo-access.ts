export type ProjectPhotoAccess = {
  published: boolean;
  image_url: string | null;
};

export function canSignProjectPhoto(
  project: ProjectPhotoAccess,
): project is ProjectPhotoAccess & { image_url: string } {
  return project.published && typeof project.image_url === "string" && project.image_url.length > 0;
}