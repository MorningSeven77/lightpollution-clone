// Helpers for the Earth Engine service-account token, kept free of the SDK
// and of `server-only` so the expiry rules can be tested without booting EE.

export type GoogleAccessToken = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

// @google/earthengine 1.7.37 (apiclient.handleAuthResult_) does not keep a
// token for the full expires_in. It stores
// authTokenExpiration_ = now + expires_in * 1000 * 0.9
// and, once that time has passed, getAuthToken() clears the token.
// 0.9 * 3600s = 54 minutes.
export const EE_SDK_TOKEN_LIFETIME_FACTOR = 0.9;

// Refresh this long before the SDK's own expiry so getInfo never runs in
// the window where the SDK has already dropped the Authorization header.
export const TOKEN_REFRESH_MARGIN_MS = 5 * 60 * 1000;

export type EarthEngineAuthCallbackResult = {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  error?: string;
};

// Wall-clock time after which we must exchange a new access token.
// A very short expires_in (shorter than the margin) is already due.
export function tokenFreshUntilMs(nowMs: number, expiresInSeconds: number): number {
  const sdkLifetimeMs = expiresInSeconds * 1000 * EE_SDK_TOKEN_LIFETIME_FACTOR;
  return nowMs + Math.max(0, sdkLifetimeMs - TOKEN_REFRESH_MARGIN_MS);
}

export function createTokenRefresher(
  fetchToken: () => Promise<GoogleAccessToken>,
  onFresh?: (token: GoogleAccessToken) => void,
): (authArgs: unknown, callback: (result: EarthEngineAuthCallbackResult) => void) => void {
  let inFlight: Promise<GoogleAccessToken> | null = null;

  return (_authArgs, callback) => {
    let request = inFlight;
    if (!request) {
      request = fetchToken();
      inFlight = request;
      // `.finally()` returns its own promise. Swallow that one so a failed
      // exchange is reported only through the callback below, not as an
      // unhandled rejection.
      request
        .finally(() => {
          if (inFlight === request) inFlight = null;
        })
        .catch(() => {});
    }

    request.then(
      (token) => {
        onFresh?.(token);
        callback({
          access_token: token.access_token,
          token_type: token.token_type,
          expires_in: token.expires_in,
        });
      },
      (error: unknown) => {
        callback({ error: error instanceof Error ? error.message : String(error) });
      },
    );
  };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

// EE's XHR layer reports failures as text, typically
// "Server returned HTTP code: 401 for POST https://earthengine.googleapis.com/..."
// or the JSON error message ("Request had invalid authentication credentials").
export function isAuthRelatedEarthEngineError(error: unknown): boolean {
  const message = errorMessage(error);
  return /HTTP code: 401\b|HTTP code: 403\b|UNAUTHENTICATED|invalid authentication|authentication credentials|unauthorized/i.test(
    message,
  );
}

export function isRetryableEarthEngineError(error: unknown): boolean {
  const message = errorMessage(error);
  // Missing credentials will fail the same way on every attempt.
  if (/EARTH_ENGINE_SERVICE_ACCOUNT_KEY_B64/.test(message)) return false;
  if (isAuthRelatedEarthEngineError(error)) return true;
  if (/HTTP code: 429\b/.test(message)) return true;
  if (/HTTP code: 4\d\d/.test(message)) return false;
  return true;
}
