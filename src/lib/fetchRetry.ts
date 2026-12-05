export class HttpStatusError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Request failed with HTTP ${status}`);
    this.name = "HttpStatusError";
    this.status = status;
  }
}

// Abort failures are not all DOMExceptions. Browsers use DOMException, but
// some fetch paths reject with a plain Error whose name is "AbortError",
// and a request aborted after headers arrived can surface as a TypeError
// while signal.aborted is already true. Treating any of those as a real
// query failure lets a cancelled request overwrite a good result.
export function isAbortError(error: unknown, signal?: AbortSignal): boolean {
  if (signal?.aborted) return true;
  return typeof error === "object" && error !== null && "name" in error && error.name === "AbortError";
}

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("The operation was aborted.", "AbortError"));
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException("The operation was aborted.", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

export async function fetchJsonWithRetry<T>(
  input: string,
  signal: AbortSignal,
  options?: {
    attempts?: number;
    retryDelayMs?: (attempt: number) => number;
    shouldRetryStatus?: (status: number) => boolean;
    fetchImpl?: typeof fetch;
  },
): Promise<T> {
  const attempts = options?.attempts ?? 2;
  const retryDelayMs = options?.retryDelayMs ?? ((attempt: number) => 400 * attempt);
  const shouldRetryStatus = options?.shouldRetryStatus ?? ((status: number) => status === 429 || status >= 500);
  const fetchImpl = options?.fetchImpl ?? fetch;

  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    if (signal.aborted) {
      throw new DOMException("The operation was aborted.", "AbortError");
    }
    try {
      const response = await fetchImpl(input, { signal });
      if (signal.aborted) {
        throw new DOMException("The operation was aborted.", "AbortError");
      }
      if (!response.ok) {
        const error = new HttpStatusError(response.status);
        if (attempt < attempts && shouldRetryStatus(response.status)) {
          lastError = error;
          await wait(retryDelayMs(attempt), signal);
          continue;
        }
        throw error;
      }
      const body = (await response.json()) as T;
      if (signal.aborted) {
        throw new DOMException("The operation was aborted.", "AbortError");
      }
      return body;
    } catch (error) {
      if (isAbortError(error, signal)) throw error;
      lastError = error;
      if (error instanceof HttpStatusError || attempt >= attempts) {
        throw error;
      }
      await wait(retryDelayMs(attempt), signal);
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}
