import type { Metadata } from "next";

import { type Locale, localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const TITLE = {
  en: "natour | Temperature monitoring for kitchens in Qatar",
  ar: "natour | مراقبة درجات الحرارة لمطابخ قطر",
};
const DESCRIPTION = {
  en: "A wireless sensor in every fridge, freezer and hot-hold. A WhatsApp alert the moment one goes out of range, and a temperature log ready for MOPH.",
  ar: "حسّاس لاسلكي في كل ثلاجة وفريزر وحافظة تسخين. تنبيه واتساب فور خروج أي جهاز عن الحد، وسجل درجات حرارة جاهز لوزارة الصحة العامة.",
};

/** The picture a shared link shows, in WhatsApp, LinkedIn, iMessage and the rest. */
const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "natour: watching your walk-in chiller at 3am. Temperature monitoring for kitchens in Qatar, with the natour sensors and base station.",
};

/** The same page in each language, so search engines show the right one. */
export const languages = (path: string) => ({
  en: localePath("en", path),
  ar: localePath("ar", path),
  "x-default": localePath("en", path),
});

/** What every page of one language shares: the site name, the share card, the home page's own title. */
export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: TITLE[locale],
    description: DESCRIPTION[locale],
    alternates: {
      canonical: localePath(locale, "/"),
      languages: languages("/"),
    },
    openGraph: {
      type: "website",
      siteName: "natour",
      title: TITLE[locale],
      description: DESCRIPTION[locale],
      url: localePath(locale, "/"),
      locale: locale === "ar" ? "ar_QA" : "en_QA",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE[locale],
      description: DESCRIPTION[locale],
      images: [SHARE_IMAGE],
    },
  };
}

/** A page under the home page: its own title and address, in both languages. */
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title: `${title} | natour`,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: languages(path),
    },
    openGraph: {
      type: "article",
      siteName: "natour",
      title: `${title} | natour`,
      description,
      url: localePath(locale, path),
      locale: locale === "ar" ? "ar_QA" : "en_QA",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | natour`,
      description,
      images: [SHARE_IMAGE],
    },
  };
}
