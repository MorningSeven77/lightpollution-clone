import type { ColorStyleId } from "@/lib/colorStyles";

// Pre-rendered VIIRS pyramids for this site are 1024×1024 PNGs and stop at
// z6. Above that, MapLibre scales the z6 tile instead of requesting a higher
// zoom that was never cut. Earth Engine /api/tile-layer tiles stay 256px, so
// this size applies only when staticTileBaseUrl() is set.
export const VIIRS_STATIC_TILE_MAX_ZOOM = 6;
export const VIIRS_STATIC_TILE_SIZE = 1024;

// Public CDN origin only. Read straight off process.env so Next can inline
// NEXT_PUBLIC_* into the client bundle. No bucket name or credential belongs
// here. Empty or unset keeps the next fallback (see skyglowTileBaseUrl).
function normalizePublicBase(raw: string | undefined): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  return trimmed === "" ? null : trimmed;
}

export function staticTileBaseUrl(): string | null {
  return normalizePublicBase(process.env.NEXT_PUBLIC_STATIC_TILE_BASE_URL);
}

// Newer pyramid, separate from the static base above (that one stays the
// v1/v2 path). When set, the light-pollution sheet is this URL instead, still
// 1024px XYZ through z6, drawn in its own canvas with mix-blend-mode
// plus-lighter. Unset leaves staticTileBaseUrl(), then /api/tile-layer.
export function skyglowTileBaseUrl(): string | null {
  return normalizePublicBase(process.env.NEXT_PUBLIC_SKYGLOW_TILE_BASE_URL);
}

export function tileTemplate(base: string, style: ColorStyleId): string {
  return `${base}/${style}/{z}/{x}/{y}.png`;
}

export function staticTileTemplate(style: ColorStyleId): string | null {
  const base = staticTileBaseUrl();
  if (!base) return null;
  return tileTemplate(base, style);
}

export function skyglowTileTemplate(style: ColorStyleId): string | null {
  const base = skyglowTileBaseUrl();
  if (!base) return null;
  return tileTemplate(base, style);
}
