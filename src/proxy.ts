import { type NextRequest, NextResponse } from "next/server";

/**
 * Markdown copies of the public pages, for AI tools. Two ways in, both answered by `src/app/md/[...path]`:
 * - the page's address with `.md` on the end: `/privacy.md`, `/ar/privacy.md`, and `/index.md` or `/ar/index.md`
 *   for a home page;
 * - the page's own address, asked for with `Accept: text/markdown` (when Markdown is preferred to HTML).
 *
 * The matcher below lets only those requests through, so ordinary page views never run this code. Keep it in step
 * with `PAGES` in `src/lib/pages.ts`: the matcher has to be written out in full.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let page: string;
  if (pathname.endsWith(".md")) page = pathname.slice(0, -3);
  else if (prefersMarkdown(request.headers.get("accept") ?? "")) {
    page = pathname === "/" ? "/index" : pathname === "/ar" ? "/ar/index" : pathname;
  } else return NextResponse.next();
  return NextResponse.rewrite(new URL(`/md${page}`, request.url));
}

/** The quality an Accept header gives one type, or 0 when it doesn't name it. */
function quality(accept: string, type: string) {
  for (const part of accept.toLowerCase().split(",")) {
    const [name, ...params] = part.trim().split(";");
    if (name.trim() !== type) continue;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return q ? Number(q.slice(2)) || 0 : 1;
  }
  return 0;
}

const prefersMarkdown = (accept: string) => {
  const markdown = quality(accept, "text/markdown");
  return markdown > 0 && markdown >= quality(accept, "text/html");
};

export const config = {
  matcher: [
    "/index.md",
    "/privacy.md",
    "/food-temperature-rules.md",
    "/ar/index.md",
    "/ar/privacy.md",
    "/ar/food-temperature-rules.md",
    { source: "/", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    { source: "/privacy", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    { source: "/food-temperature-rules", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    { source: "/ar", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    { source: "/ar/privacy", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
    { source: "/ar/food-temperature-rules", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
  ],
};
