import type { MetadataRoute } from "next";

import { languages } from "@/lib/meta";
import { absoluteUrl as absolute, PAGES } from "@/lib/pages";

/** Every page in both languages, each pointing at its translation. The Markdown copies are left out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const { path, changeFrequency, priority } = page;
    const { en, ar } = languages(path);
    // The same three as the pages' own hreflang links, x-default included.
    const alternates = { languages: { en: absolute(en), ar: absolute(ar), "x-default": absolute(en) } };
    const lastModified = "modified" in page ? page.modified : undefined;
    return [en, ar].map((url) => ({
      url: absolute(url),
      ...(lastModified && { lastModified }),
      changeFrequency,
      priority,
      alternates,
    }));
  });
}
