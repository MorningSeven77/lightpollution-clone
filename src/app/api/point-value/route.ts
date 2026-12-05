import { NextRequest, NextResponse } from "next/server";
import ee from "@google/earthengine";
import { getEarthEngine, getViirsImage, refreshEarthEngineAccessToken } from "@/lib/earthEngine";
import { isAuthRelatedEarthEngineError, isRetryableEarthEngineError } from "@/lib/earthEngineAuth";
import { radianceToBortleEstimate, type BortleEstimate } from "@/lib/bortle";

// Two attempts plus the token exchange stay well under this. Hobby Fluid
// already defaults to 300s; the cap is here so a stuck Earth Engine call
// cannot occupy the function until the platform kills it with a 504.
export const maxDuration = 60;

const ATTEMPT_TIMEOUT_MS = 12_000;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CACHE_MAX_ENTRIES = 500;
// The annual VIIRS composite for a point does not change between publishes.
const POINT_VALUE_CACHE_CONTROL = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

type CacheEntry = { body: BortleEstimate; expiresAt: number };
const pointCache = new Map<string, CacheEntry>();

function cacheKey(lat: number, lng: number): string {
  return `${lat},${lng}`;
}

function readCache(key: string): BortleEstimate | null {
  const hit = pointCache.get(key);
  if (!hit) return null;
  if (hit.expiresAt <= Date.now()) {
    pointCache.delete(key);
    return null;
  }
  pointCache.delete(key);
  pointCache.set(key, hit);
  return hit.body;
}

function writeCache(key: string, body: BortleEstimate) {
  if (pointCache.size >= CACHE_MAX_ENTRIES) {
    const oldest = pointCache.keys().next().value;
    if (oldest !== undefined) pointCache.delete(oldest);
  }
  pointCache.set(key, { body, expiresAt: Date.now() + CACHE_TTL_MS });
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Earth Engine query timed out after ${ms}ms`));
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

async function queryEarthEngine(lat: number, lng: number): Promise<BortleEstimate> {
  await getEarthEngine();
  const image = getViirsImage();
  const point = ee.Geometry.Point([lng, lat]);
  const region = image.reduceRegion({
    reducer: ee.Reducer.first(),
    geometry: point,
    scale: 500,
  });

  const info = await withTimeout(
    new Promise<{ average?: number | null }>((resolve, reject) => {
      region.getInfo((result: { average?: number | null } | null, err: unknown) => {
        if (err) {
          reject(err instanceof Error ? err : new Error(String(err)));
          return;
        }
        resolve(result ?? {});
      });
    }),
    ATTEMPT_TIMEOUT_MS,
  );

  // No VIIRS coverage at this point (e.g. open ocean far from any lights).
  if (info.average == null) {
    return { radiance: 0, bortleClass: 1, sqm: 22.0 };
  }
  return radianceToBortleEstimate(info.average);
}

async function readPointValue(lat: number, lng: number): Promise<BortleEstimate> {
  const key = cacheKey(lat, lng);
  const cached = readCache(key);
  if (cached) return cached;

  let body: BortleEstimate;
  try {
    body = await queryEarthEngine(lat, lng);
  } catch (error) {
    if (!isRetryableEarthEngineError(error)) throw error;
    console.warn("[point-value] retrying after Earth Engine error:", error);
    if (isAuthRelatedEarthEngineError(error)) {
      await refreshEarthEngineAccessToken();
    }
    body = await queryEarthEngine(lat, lng);
  }

  writeCache(key, body);
  return body;
}

function jsonPoint(body: BortleEstimate) {
  return NextResponse.json(body, {
    headers: { "Cache-Control": POINT_VALUE_CACHE_CONTROL },
  });
}

export async function GET(request: NextRequest) {
  const lat = parseFloat(request.nextUrl.searchParams.get("lat") ?? "");
  const lng = parseFloat(request.nextUrl.searchParams.get("lng") ?? "");

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json({ error: "lat and lng query params are required" }, { status: 400 });
  }

  try {
    return jsonPoint(await readPointValue(lat, lng));
  } catch (error) {
    console.error("[point-value] Earth Engine error:", error);
    return NextResponse.json({ error: "Failed to query the light-pollution value" }, { status: 502 });
  }
}
