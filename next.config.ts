import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: let the Tailscale preview (and local tooling on 127.0.0.1) load dev resources.
  allowedDevOrigins: ["100.106.212.41", "127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // One 404 page for the whole site: the English and Arabic pages have separate root layouts.
  experimental: { globalNotFound: true },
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
