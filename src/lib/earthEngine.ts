import "server-only";
// Must be imported before "@google/earthengine" — it patches the transport
// the SDK uses for every network call. See earthEngineTransport.ts for why.
import { getUndiciClient } from "./earthEngineTransport";
import ee from "@google/earthengine";
import { createSign } from "crypto";
import {
  TOKEN_REFRESH_MARGIN_MS,
  createTokenRefresher,
  tokenFreshUntilMs,
  type GoogleAccessToken,
} from "./earthEngineAuth";

const EE_AUTH_SCOPES = [
  "https://www.googleapis.com/auth/earthengine",
  "https://www.googleapis.com/auth/cloud-platform",
  "https://www.googleapis.com/auth/drive",
];

type ServiceAccountKey = { client_email: string; private_key: string };

// @google/earthengine normally authenticates via googleapis's
// `google.auth.JWT`, which sends its token request through gaxios. gaxios
// only knows how to attach a proxy as a Node `https.Agent` — when it ends up
// calling Node's native fetch (as this SDK version does), fetch has no
// `agent` option, silently drops it, and the token request goes out
// unproxied. That's unreachable on a network that needs a proxy to reach
// googleapis.com at all, so instead of going through google.auth.JWT this
// does the same RFC 7523 JWT-bearer token exchange by hand with undici's own
// fetch + ProxyAgent via getUndiciClient() (see earthEngineTransport.ts for
// why it has to be undici's fetch specifically, not Node's native one), and
// hands the resulting token to EE directly via ee.data.setAuthToken.
async function getGoogleAccessToken(key: ServiceAccountKey): Promise<GoogleAccessToken> {
  const nowSeconds = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claimSet = {
    iss: key.client_email,
    scope: EE_AUTH_SCOPES.join(" "),
    aud: "https://oauth2.googleapis.com/token",
    iat: nowSeconds,
    exp: nowSeconds + 3600,
  };
  const base64url = (obj: object) => Buffer.from(JSON.stringify(obj)).toString("base64url");
  const unsignedToken = `${base64url(header)}.${base64url(claimSet)}`;
  const signature = createSign("RSA-SHA256").update(unsignedToken).sign(key.private_key).toString("base64url");
  const jwt = `${unsignedToken}.${signature}`;

  const { fetch: undiciFetch, dispatcher } = await getUndiciClient();
  const res = await undiciFetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
    ...(dispatcher ? { dispatcher } : {}),
  });
  if (!res.ok) {
    throw new Error(`Google token exchange failed: ${res.status} ${await res.text()}`);
  }
  return (await res.json()) as GoogleAccessToken;
}

// NOAA/VIIRS/DNB/ANNUAL_V22: annual VIIRS nighttime-lights composite.
// "average" is the average radiance band, in nW/sr/cm^2.
const VIIRS_COLLECTION = "NOAA/VIIRS/DNB/ANNUAL_V22";
const VIIRS_BAND = "average";
const LATEST_YEAR_START = "2025-01-01";
const LATEST_YEAR_END = "2026-01-01";

let initPromise: Promise<typeof ee> | null = null;
let serviceAccountKey: ServiceAccountKey | null = null;
let refreshPromise: Promise<void> | null = null;
// 0 means "no token yet". Compared with Date.now() before every EE call.
let tokenFreshUntil = 0;

function readServiceAccountKey(): ServiceAccountKey {
  // Stored base64-encoded (see .env.local) so the JSON's quotes/newlines
  // never have to survive .env-file parsing or a hosting provider's env
  // var UI intact.
  const encodedKey = process.env.EARTH_ENGINE_SERVICE_ACCOUNT_KEY_B64;
  if (!encodedKey) {
    throw new Error("EARTH_ENGINE_SERVICE_ACCOUNT_KEY_B64 is not set");
  }
  try {
    return JSON.parse(Buffer.from(encodedKey, "base64").toString("utf8")) as ServiceAccountKey;
  } catch {
    throw new Error("EARTH_ENGINE_SERVICE_ACCOUNT_KEY_B64 did not decode to valid JSON");
  }
}

function applyAuthToken(key: ServiceAccountKey, token: GoogleAccessToken): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      // updateAuthLibrary=false: there is no browser GIS client in this
      // process. The Node refresher installed below is what rotates tokens.
      ee.data.setAuthToken(
        key.client_email,
        token.token_type,
        token.access_token,
        token.expires_in,
        [],
        () => {
          tokenFreshUntil = tokenFreshUntilMs(Date.now(), token.expires_in);
          resolve();
        },
        false,
      );
    } catch (error) {
      reject(error instanceof Error ? error : new Error(String(error)));
    }
  });
}

// ee.initialize() is one-time, process-wide state, but the access token is
// not. The SDK drops it at 90% of expires_in (~54 min for a 1h Google token)
// and the timer it schedules only works when setAuthTokenRefresher is
// installed. Without that, getAuthToken() clears the header and later
// getInfo calls go out unauthenticated, while this cached init promise
// still looks successful — a warm Vercel isolate then 502s until it is
// recycled. authenticateViaPrivateKey would install a refresher, but it
// uses googleapis JWT (gaxios), which cannot honor our proxy. Same token
// exchange as getGoogleAccessToken, hooked into the SDK's own callback.
async function initializeEarthEngine(): Promise<typeof ee> {
  const key = readServiceAccountKey();
  serviceAccountKey = key;
  ee.data.setAuthTokenRefresher(
    createTokenRefresher(
      () => getGoogleAccessToken(key),
      (token) => {
        tokenFreshUntil = tokenFreshUntilMs(Date.now(), token.expires_in);
      },
    ),
  );
  const token = await getGoogleAccessToken(key);
  await applyAuthToken(key, token);
  await new Promise<void>((resolve, reject) => {
    ee.initialize(
      null,
      null,
      () => resolve(),
      (err: unknown) => reject(err instanceof Error ? err : new Error(String(err))),
    );
  });
  return ee;
}

function ensureInitialized(): Promise<typeof ee> {
  if (!initPromise) {
    initPromise = initializeEarthEngine();
    // On failure, forget the cached promise so the next request can retry
    // instead of being stuck with a permanently-rejected singleton.
    initPromise.catch(() => {
      initPromise = null;
    });
  }
  return initPromise;
}

async function refreshAccessToken(): Promise<void> {
  const key = serviceAccountKey;
  if (!key) throw new Error("Earth Engine is not initialized");
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const token = await getGoogleAccessToken(key);
      await applyAuthToken(key, token);
    })().finally(() => {
      refreshPromise = null;
    });
  }
  await refreshPromise;
}

async function ensureTokenFresh(): Promise<void> {
  if (Date.now() < tokenFreshUntil) return;
  // The SDK still accepts the current token for TOKEN_REFRESH_MARGIN_MS
  // after tokenFreshUntil. If Google's token endpoint blips in that
  // window, keep serving with the token we already have.
  const acceptedUntil = tokenFreshUntil + TOKEN_REFRESH_MARGIN_MS;
  try {
    await refreshAccessToken();
  } catch (error) {
    if (tokenFreshUntil > 0 && Date.now() < acceptedUntil) return;
    throw error;
  }
}

export async function getEarthEngine(): Promise<typeof ee> {
  const earthEngine = await ensureInitialized();
  await ensureTokenFresh();
  return earthEngine;
}

// Used when a compute call was rejected as unauthenticated even though our
// clock still said the token was fresh (revoked token, clock skew).
export async function refreshEarthEngineAccessToken(): Promise<void> {
  await ensureInitialized();
  await refreshAccessToken();
}

export function getViirsImage() {
  return ee
    .ImageCollection(VIIRS_COLLECTION)
    .filter(ee.Filter.date(LATEST_YEAR_START, LATEST_YEAR_END))
    .select(VIIRS_BAND)
    .first();
}

// The "V22" annual composite (getViirsImage's source) only covers 2022+ —
// NOAA reprocessed it separately from the earlier years, which still live in
// "V21" (2013-2021). Merging both is what makes a multi-year trend possible.
export function getViirsTrendCollection() {
  const v21 = ee.ImageCollection("NOAA/VIIRS/DNB/ANNUAL_V21").select(VIIRS_BAND);
  const v22 = ee.ImageCollection(VIIRS_COLLECTION).select(VIIRS_BAND);
  return v21.merge(v22);
}
