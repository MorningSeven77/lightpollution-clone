import type { ColorStyleId } from "@/lib/colorStyles";

// Pre-rendered VIIRS pyramids for this site are 1024×1024 PNGs and stop at
// z6. Above that, MapLibre scales the z6 tile instead of requesting a higher
// zoom that was never cut. Earth Engine /api/tile-layer tiles stay 256px, so
// this size applies only when staticTileBaseUrl() is set.
export const VIIRS_STATIC_TILE_MAX_ZOOM = 6;
export const VIIRS_STATIC_TILE_SIZE = 1024;

// Public CDN origin only. Read straight off process.env so Next can inline
// NEXT_PUBLIC_* into the client bundle. Empty or unset keeps the Earth
// Engine /api/tile-layer fallback. No bucket name or credential belongs here.
export function staticTileBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_STATIC_TILE_BASE_URL;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  return trimmed === "" ? null : trimmed;
}

export function staticTileTemplate(style: ColorStyleId): string | null {
  const base = staticTileBaseUrl();
  if (!base) return null;
  return `${base}/${style}/{z}/{x}/{y}.png`;
}
