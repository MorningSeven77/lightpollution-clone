import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Node's real require() cache (not webpack's) for these two — earthEngineTransport.ts
  // patches xmlhttprequest's exported class, and that only reaches
  // @google/earthengine reliably when both resolve through the same,
  // single, real module instance instead of being bundled per-route.
  serverExternalPackages: ["@google/earthengine", "xmlhttprequest"],
  async rewrites() {
    return {
      // Relative internal rewrites. Middleware used to do this with
      // NextResponse.rewrite(), which Next.js 16.2 can turn into a
      // self-redirect when the bind host is not "localhost".
      beforeFiles: [
        { source: "/", destination: "/en" },
        {
          source:
            "/:path((?!en$|en/|zh$|zh/|api$|api/|_next$|_next/|_vercel$|_vercel/|maplibre$|maplibre/)(?!.*\\.).*)",
          destination: "/en/:path*",
        },
      ],
    };
  },
};

export default withNextIntl(nextConfig);
