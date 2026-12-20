import { type Locale, localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

/**
 * The public pages, in English form. The sitemap, /llms.txt and the Markdown copies all read this list, so a page
 * added here shows up in all three. Pages kept out of search (/brand, /form-options) are not listed.
 */
export const PAGES = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/food-temperature-rules", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
] as const;

export type PagePath = (typeof PAGES)[number]["path"];

/** A page's full address. */
export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path === "/" ? "" : path}`;

/**
 * The address of a page's Markdown copy: `/privacy.md`, `/ar/privacy.md`. A home page is `index.md` in its folder
 * (`/index.md`, `/ar/index.md`).
 */
export const markdownPath = (locale: Locale, path: string) =>
  path === "/"
    ? `${locale === "ar" ? "/ar" : ""}/index.md`
    : `${localePath(locale, path)}.md`;
