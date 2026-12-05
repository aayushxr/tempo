import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: let the Tailscale preview (and local tooling on 127.0.0.1) load dev resources.
  allowedDevOrigins: ["100.106.212.41", "127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // One 404 page for the whole site: the English and Arabic pages have separate root layouts.
  experimental: { globalNotFound: true },
  // The old address shows a plain black page: every path on natour.jix.es is answered with public/black.html.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/:path*", has: [{ type: "host", value: "natour.jix.es" }], destination: "/black.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
