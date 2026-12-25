import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

/**
 * What the pages may load and where they may send data: only this site. Next's own inline scripts and styles need
 * 'unsafe-inline' (there is no per-request nonce on prerendered pages); development also needs eval and a socket.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // In development the analytics script comes from Vercel's own address; on the live site it is served from this one.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // No other site may show these pages inside a frame.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site uses none of these, so no script on it may ask for them.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

/** Pictures and clips keep for a month in the browser. A changed file gets a new name, so nobody sees a stale one. */
const longLived = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  // Dev only: let the Tailscale preview (and local tooling on 127.0.0.1) load dev resources.
  allowedDevOrigins: ["100.106.212.41", "127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // One 404 page for the whole site: the English and Arabic pages have separate root layouts.
  experimental: { globalNotFound: true },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // A page's address also serves its Markdown copy to AI tools that ask for it (see src/proxy.ts), so caches
      // must keep the two apart.
      ...["/", "/privacy", "/food-temperature-rules", "/ar", "/ar/privacy", "/ar/food-temperature-rules"].map(
        (source) => ({ source, headers: [{ key: "Vary", value: "Accept" }] }),
      ),
      ...["video", "photos", "flags", "brand", "signature"].map((folder) => ({
        source: `/${folder}/:file*`,
        headers: longLived,
      })),
    ];
  },
  // The wide page was previewed at /new before it became the home page; old links land on the home page.
  async redirects() {
    return [
      { source: "/new", destination: "/", permanent: true },
      { source: "/ar/new", destination: "/ar", permanent: true },
      // Short link in the Instagram bio; keeps the visit tagged as coming from Instagram.
      { source: "/ig", destination: "/?utm_source=instagram&utm_medium=bio", permanent: false },
    ];
  },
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
