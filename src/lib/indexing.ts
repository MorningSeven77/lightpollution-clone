/** Vercel sets VERCEL_ENV=preview on preview deployments. Production stays indexable. */
export function isPreviewDeployment(): boolean {
  return process.env.VERCEL_ENV === "preview";
}
