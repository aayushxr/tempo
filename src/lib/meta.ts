import type { Metadata } from "next";

import { type Locale, localePath } from "@/lib/i18n";
import { markdownPath } from "@/lib/pages";
import { SITE_URL } from "@/lib/site";

const TITLE = {
  en: "natour | Temperature monitoring for kitchens in Qatar",
  ar: "natour | مراقبة درجات الحرارة لمطابخ المطاعم في قطر",
};
const DESCRIPTION = {
  en: "A wireless sensor in every fridge and freezer. A WhatsApp alert the moment one goes out of range, and a temperature log ready for the General Authority for Food Safety.",
  ar: "حساس لاسلكي في كل ثلاجة وفريزر. تنبيه على واتساب لحظة خروج أي منها عن نطاقه، وسجل حرارة جاهز للهيئة العامة لسلامة الغذاء.",
};

/** The site's one-line description in each language, as search results show it. */
export const siteDescription = (locale: Locale) => DESCRIPTION[locale];

/** The picture a shared link shows, in WhatsApp, LinkedIn, iMessage and the rest. */
const SHARE_ALT: Record<Locale, string> = {
  en: "natour: always watching your fridge and freezer temperatures. Temperature monitoring for kitchens in Qatar, with the natour sensors and base station.",
  ar: "ناطور: عيننا دائمًا على حرارة ثلاجاتك وفريزراتك. مراقبة درجات الحرارة للمطابخ في قطر، مع حساسات natour والمحطة الأساسية.",
};
/** The share card: the English one, or the Arabic one (same picture, the words in Arabic and on the right). */
const shareImage = (locale: Locale) => ({
  url: locale === "ar" ? "/opengraph-image-ar.png" : "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: SHARE_ALT[locale],
});
/** The share card's language, and the other one the page also comes in. */
const ogLocale = (locale: Locale) => ({
  locale: locale === "ar" ? "ar_QA" : "en_QA",
  alternateLocale: locale === "ar" ? "en_QA" : "ar_QA",
});

/** The same page in each language, so search engines show the right one. */
export const languages = (path: string) => ({
  en: localePath("en", path),
  ar: localePath("ar", path),
  "x-default": localePath("en", path),
});

/** The page's Markdown copy, for AI tools: `<link rel="alternate" type="text/markdown">`. */
const markdown = (locale: Locale, path: string) => ({
  "text/markdown": markdownPath(locale, path),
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
      types: markdown(locale, "/"),
    },
    openGraph: {
      type: "website",
      siteName: "natour",
      title: TITLE[locale],
      description: DESCRIPTION[locale],
      url: localePath(locale, "/"),
      ...ogLocale(locale),
      images: [shareImage(locale)],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE[locale],
      description: DESCRIPTION[locale],
      images: [shareImage(locale)],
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
      types: markdown(locale, path),
    },
    openGraph: {
      type: "article",
      siteName: "natour",
      title: `${title} | natour`,
      description,
      url: localePath(locale, path),
      ...ogLocale(locale),
      images: [shareImage(locale)],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | natour`,
      description,
      images: [shareImage(locale)],
    },
  };
}
