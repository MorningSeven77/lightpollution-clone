import assert from "node:assert/strict";
import { describe, test } from "node:test";
import ee from "@google/earthengine";
import {
  createTokenRefresher,
  isAuthRelatedEarthEngineError,
  isRetryableEarthEngineError,
  tokenFreshUntilMs,
  TOKEN_REFRESH_MARGIN_MS,
  EE_SDK_TOKEN_LIFETIME_FACTOR,
} from "./earthEngineAuth.ts";
import { fetchJsonWithRetry, HttpStatusError, isAbortError } from "./fetchRetry.ts";

describe("earth engine token lifetime", () => {
  test("refreshes ahead of the SDK's 90% expiry", () => {
    const now = 1_000_000;
    const expiresInSeconds = 3600;
    const sdkExpiry = now + expiresInSeconds * 1000 * EE_SDK_TOKEN_LIFETIME_FACTOR;
    const freshUntil = tokenFreshUntilMs(now, expiresInSeconds);
    assert.equal(freshUntil, sdkExpiry - TOKEN_REFRESH_MARGIN_MS);
    assert.ok(freshUntil < sdkExpiry);
    assert.equal(tokenFreshUntilMs(now, 1), now);
  });

  test("classifies Earth Engine auth and transient failures", () => {
    const unauthorized = new Error(
      "Server returned HTTP code: 401 for POST https://earthengine.googleapis.com/v1/value:compute",
    );
    assert.equal(isAuthRelatedEarthEngineError(unauthorized), true);
    assert.equal(isRetryableEarthEngineError(unauthorized), true);
    assert.equal(
      isAuthRelatedEarthEngineError(new Error("Request had invalid authentication credentials.")),
      true,
    );
    const badRequest = new Error("Server returned HTTP code: 400 for POST https://earthengine.googleapis.com");
    assert.equal(isRetryableEarthEngineError(badRequest), false);
    assert.equal(isRetryableEarthEngineError(new Error("Earth Engine query timed out after 12000ms")), true);
    assert.equal(
      isRetryableEarthEngineError(new Error("Server returned HTTP code: 503 for POST https://earthengine.googleapis.com")),
      true,
    );
    assert.equal(isAuthRelatedEarthEngineError(new Error("Server returned HTTP code: 503 for POST")), false);
    assert.equal(
      isRetryableEarthEngineError(new Error("EARTH_ENGINE_SERVICE_ACCOUNT_KEY_B64 is not set")),
      false,
    );
  });

  // One test, in order: the SDK keeps process-wide auth state.
  test("expired token stays dead without a refresher, and a refresher restores it", async () => {
    ee.data.setAuthTokenRefresher(null);
    ee.data.setAuthToken("sa@example.com", "Bearer", "stale-token", 1, [], () => {}, false);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    // 1s * 0.9 = 900ms. Past that, getAuthToken() clears the token. The
    // timer calls refreshAuthToken, which returns immediately when no
    // refresher is installed, so the success callback never runs either.
    assert.equal(ee.data.getAuthToken(), null);
    let refreshCalled = false;
    ee.data.refreshAuthToken(
      () => {
        refreshCalled = true;
      },
      () => {
        refreshCalled = true;
      },
    );
    await new Promise((resolve) => setTimeout(resolve, 30));
    assert.equal(refreshCalled, false);
    assert.equal(ee.data.getAuthToken(), null);

    let issued = 0;
    ee.data.setAuthTokenRefresher(
      createTokenRefresher(async () => {
        issued += 1;
        return { access_token: `fresh-${issued}`, token_type: "Bearer", expires_in: 3600 };
      }),
    );
    await new Promise<void>((resolve, reject) => {
      ee.data.refreshAuthToken(
        () => resolve(),
        (message: string) => reject(new Error(String(message))),
      );
    });
    assert.equal(ee.data.getAuthToken(), "Bearer fresh-1");

    // The SDK's own timer (expires_in * 0.9 * 0.9) must invoke that refresher.
    ee.data.setAuthToken("sa@example.com", "Bearer", "about-to-expire", 1, [], () => {}, false);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    assert.equal(ee.data.getAuthToken(), "Bearer fresh-2");
  });
});

describe("point-value fetch", () => {
  test("retries a 502 and then returns the JSON body", async () => {
    let calls = 0;
    const body = await fetchJsonWithRetry<{ bortleClass: number; sqm: number }>(
      "/api/point-value?lat=31.5545&lng=110.0491",
      new AbortController().signal,
      {
        attempts: 2,
        retryDelayMs: () => 0,
        fetchImpl: async () => {
          calls += 1;
          if (calls === 1) {
            return new Response(JSON.stringify({ error: "Failed to query the light-pollution value" }), { status: 502 });
          }
          return new Response(JSON.stringify({ radiance: 0.29, bortleClass: 1, sqm: 21.78 }), { status: 200 });
        },
      },
    );
    assert.equal(calls, 2);
    assert.equal(body.bortleClass, 1);
    assert.equal(body.sqm, 21.78);
  });

  test("does not retry a 400", async () => {
    let calls = 0;
    await assert.rejects(
      () =>
        fetchJsonWithRetry("/api/point-value", new AbortController().signal, {
          attempts: 3,
          retryDelayMs: () => 0,
          fetchImpl: async () => {
            calls += 1;
            return new Response("{}", { status: 400 });
          },
        }),
      (error: unknown) => error instanceof HttpStatusError && error.status === 400,
    );
    assert.equal(calls, 1);
  });

  test("treats a plain AbortError and an aborted signal as cancellation", async () => {
    assert.equal(isAbortError(new Error("The operation was aborted.")), false);
    const plain = new Error("The operation was aborted.");
    plain.name = "AbortError";
    assert.equal(isAbortError(plain), true);
    assert.equal(isAbortError(new DOMException("The operation was aborted.", "AbortError")), true);
    const controller = new AbortController();
    controller.abort();
    assert.equal(isAbortError(new TypeError("Failed to fetch"), controller.signal), true);

    let calls = 0;
    const signal = controller.signal;
    await assert.rejects(
      () =>
        fetchJsonWithRetry("/api/point-value", signal, {
          attempts: 3,
          retryDelayMs: () => 0,
          fetchImpl: async () => {
            calls += 1;
            return new Response("{}", { status: 200 });
          },
        }),
      (error: unknown) => isAbortError(error, signal),
    );
    assert.equal(calls, 0);
  });

  test("a fetch that aborts mid-attempt does not retry", async () => {
    const controller = new AbortController();
    let calls = 0;
    await assert.rejects(
      () =>
        fetchJsonWithRetry("/api/point-value", controller.signal, {
          attempts: 3,
          retryDelayMs: () => 5_000,
          fetchImpl: async () => {
            calls += 1;
            controller.abort();
            throw new TypeError("Failed to fetch");
          },
        }),
      (error: unknown) => isAbortError(error, controller.signal),
    );
    assert.equal(calls, 1);
  });
});
