import { QUESTIONS } from "@/components/watch/questions";
import { type Locale, localePath, tr } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/pages";
import { EMAIL, PHONE, SITE_URL } from "@/lib/site";

/** One id per thing, so every page's data points at the same company and site. */
const ORG = `${SITE_URL}/#org`;
const WEBSITE = `${SITE_URL}/#website`;

/** Where natour works. A service area, not an address: none is published. */
const AREA = [
  { "@type": "City", name: "Doha" },
  { "@type": "Country", name: "Qatar" },
];

/** The company and the site, on every page. */
const organization = {
  "@type": "Organization",
  "@id": ORG,
  name: "natour",
  alternateName: "ناطور",
  url: SITE_URL,
  // A square PNG: Google's logo guidelines ask for a raster image of at least 112×112, not an SVG.
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/brand/natour-logo-512.png`,
    width: 512,
    height: 512,
  },
  telephone: PHONE,
  email: EMAIL,
  areaServed: AREA,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: PHONE,
    email: EMAIL,
    areaServed: "QA",
    availableLanguage: ["English", "Arabic"],
  },
};

const website = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": WEBSITE,
  name: "natour",
  alternateName: ["ناطور", "natour.tech"],
  url: SITE_URL,
  inLanguage: locale,
  publisher: { "@id": ORG },
});

/** What search engines read about natour on the home page: the company, the package and its price, and the questions. */
export const structured = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    organization,
    website(locale),
    {
      "@type": "Product",
      name:
        locale === "ar"
          ? "natour لمراقبة درجات الحرارة"
          : "natour temperature monitoring",
      description:
        locale === "ar"
          ? "حساس لاسلكي في كل ثلاجة وفريزر، وتنبيه على واتساب عند خروج أي منها عن نطاقه، وسجل حرارة شهري جاهز للهيئة العامة لسلامة الغذاء."
          : "Wireless sensors in every fridge and freezer, WhatsApp alerts when one goes out of range, and a monthly temperature log ready for the General Authority for Food Safety.",
      url: absoluteUrl(localePath(locale, "/")),
      brand: { "@id": ORG },
      image: `${SITE_URL}/photos/kit.png`,
      offers: {
        "@type": "Offer",
        url: `${absoluteUrl(localePath(locale, "/"))}#pricing`,
        price: "399",
        priceCurrency: "QAR",
        availability: "https://schema.org/InStock",
        areaServed: AREA,
        seller: { "@id": ORG },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "399",
          priceCurrency: "QAR",
          unitText: locale === "ar" ? "شهريًا" : "per month",
          billingDuration: "P1M",
        },
      },
    },
    {
      "@type": "FAQPage",
      inLanguage: locale,
      url: absoluteUrl(localePath(locale, "/")),
      mainEntity: QUESTIONS.map(({ q, a }) => ({
        "@type": "Question",
        name: tr(locale, q),
        acceptedAnswer: { "@type": "Answer", text: tr(locale, a) },
      })),
    },
  ],
});

/**
 * A reading page (temperature rules, privacy): the page itself, dated, published by natour, and its place under
 * the home page. `article` marks the rules, which are written to be read and cited; privacy is a plain web page.
 */
export const pageData = ({
  locale,
  path,
  title,
  description,
  modified,
  article,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  /** The date the page shows, as YYYY-MM-DD. */
  modified: string;
  article?: boolean;
}) => {
  const url = absoluteUrl(localePath(locale, path));
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website(locale),
      {
        "@type": article ? "Article" : "WebPage",
        "@id": `${url}#page`,
        ...(article ? { headline: title } : { name: title }),
        description,
        url,
        inLanguage: locale,
        dateModified: modified,
        ...(article && { datePublished: modified, author: { "@id": ORG } }),
        publisher: { "@id": ORG },
        isPartOf: { "@id": WEBSITE },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "natour",
            item: absoluteUrl(localePath(locale, "/")),
          },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
};
