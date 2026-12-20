import { PRIVACY } from "@/components/watch/privacy-page";
import { RULES } from "@/components/watch/rules-page";
import { type Locale, localePath } from "@/lib/i18n";
import { siteDescription } from "@/lib/meta";
import { absoluteUrl, markdownPath, PAGES, type PagePath } from "@/lib/pages";

/**
 * The index for AI tools (https://llmstxt.org): what natour is, and a link to the Markdown copy of every public
 * page in both languages. Titles and descriptions are the pages' own.
 */
const HOME_TITLE = { en: "Home page", ar: "الصفحة الرئيسية" };

function about(locale: Locale, path: PagePath) {
  if (path === "/") return { title: HOME_TITLE[locale], description: siteDescription(locale) };
  const copy = path === "/privacy" ? PRIVACY[locale] : RULES[locale];
  return { title: copy.title, description: copy.description };
}

const markdownLinks = (locale: Locale) =>
  PAGES.map(({ path }) => {
    const { title, description } = about(locale, path);
    return `- [${title}](${absoluteUrl(markdownPath(locale, path))}): ${description}`;
  }).join("\n");

const htmlLinks = () =>
  (["en", "ar"] as const)
    .flatMap((locale) =>
      PAGES.map(({ path }) => `- [${about(locale, path).title} (HTML)](${absoluteUrl(localePath(locale, path))})`),
    )
    .join("\n");

export function GET() {
  const body = [
    "# natour",
    `> Temperature monitoring for kitchens in Qatar. ${siteDescription("en")}`,
    "The site is in English (/) and Arabic (/ar). Every page has a plain Markdown copy: add `.md` to its address (`/index.md` for a home page), or request the page with `Accept: text/markdown`.",
    "## English",
    markdownLinks("en"),
    "## العربية",
    markdownLinks("ar"),
    "## Optional",
    htmlLinks(),
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
