import { type Locale, localePath } from "@/lib/i18n";
import { pageMarkdown } from "@/lib/markdown";
import { absoluteUrl, PAGES, type PagePath } from "@/lib/pages";

/**
 * The Markdown copy of each public page. Nobody links here directly: `src/proxy.ts` sends `/privacy.md`,
 * `/ar/index.md` and the like here, and so are page requests that ask for `Accept: text/markdown`.
 * `path` is the page's address without the `.md`, with `index` for a home page: `privacy`, `ar/index`.
 */
const LOCALES: Locale[] = ["en", "ar"];

const slug = (path: PagePath) => (path === "/" ? ["index"] : [path.slice(1)]);

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PAGES.map(({ path }) => ({
      path: [...(locale === "ar" ? ["ar"] : []), ...slug(path)],
    })),
  );
}

export async function GET(_request: Request, { params }: RouteContext<"/md/[...path]">) {
  const parts = [...(await params).path];
  const locale: Locale = parts[0] === "ar" ? "ar" : "en";
  if (locale === "ar") parts.shift();
  const name = parts.join("/");
  const page = PAGES.find(({ path }) => (path === "/" ? "index" : path.slice(1)) === name);
  // Only reachable by going to /md/... directly: the proxy sends nothing else here.
  if (!page) return new Response("Not found\n", { status: 404 });

  return new Response(pageMarkdown(locale, page.path), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // The HTML page is the one to index and cite.
      Link: `<${absoluteUrl(localePath(locale, page.path))}>; rel="canonical"`,
      Vary: "Accept",
    },
  });
}
