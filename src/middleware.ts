import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

export default function middleware(request: Parameters<typeof handleI18n>[0]) {
  const response = handleI18n(request);
  if (!response.headers.has("x-middleware-rewrite")) return response;

  // next-intl rewrites an unprefixed English URL to /en/... internally.
  // Next.js 16.2 then rewrites that header through NextURL, which forces the
  // host to "localhost". The router compares the rewrite with the bind host
  // (127.0.0.1 when the server is started that way). The hosts differ, so
  // the rewrite is proxied as an external request, middleware runs again,
  // and the client receives 307 Location pointing at the same path.
  //
  // Drop only that rewrite. The locale request headers next-intl already
  // attached stay. next.config beforeFiles does the same /en prefixing with
  // a relative destination, which the router applies in-process.
  const headers = new Headers(response.headers);
  headers.delete("x-middleware-rewrite");
  headers.set("x-middleware-next", "1");
  return new NextResponse(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export const config = {
  // Skip API routes, static assets, and files with an extension (favicon,
  // maplibre worker files under /maplibre/, etc.) — only page routes need
  // locale negotiation/prefixing.
  matcher: ["/((?!api|_next|_vercel|maplibre|.*\\..*).*)"],
};
