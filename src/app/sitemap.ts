import type { MetadataRoute } from "next";

import { languages } from "@/lib/meta";
import { absoluteUrl as absolute, PAGES } from "@/lib/pages";

/** Every page in both languages, each pointing at its translation. The Markdown copies are left out on purpose. */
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
