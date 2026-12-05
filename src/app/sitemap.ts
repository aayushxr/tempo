import type { MetadataRoute } from "next";

import { languages } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";

/** Every page in both languages, each pointing at its translation. */
const PAGES = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  {
    path: "/food-temperature-rules",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
] as const;

const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
    const { en, ar } = languages(path);
    const alternates = { languages: { en: absolute(en), ar: absolute(ar) } };
    return [en, ar].map((url) => ({
      url: absolute(url),
      changeFrequency,
      priority,
      alternates,
    }));
  });
}
