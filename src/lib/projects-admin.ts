export const CDK_PROJECT_ADMIN_EMAIL = "timothy.ogundele@cdkindustries.com";
export const PROJECT_IMAGE_BUCKET = "cdk-project-images";
export const PROJECT_IMAGE_MAX_BYTES = 10 * 1024 * 1024;
export const PROJECT_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export function canCreateProjectSuperAdminAccount(email: string): boolean {
  return email.trim().toLowerCase() === CDK_PROJECT_ADMIN_EMAIL;
}

export function isValidProjectImage(file: Pick<File, "size" | "type">): boolean {
  return file.size > 0 && file.size <= PROJECT_IMAGE_MAX_BYTES && PROJECT_IMAGE_TYPES.includes(file.type as (typeof PROJECT_IMAGE_TYPES)[number]);
}