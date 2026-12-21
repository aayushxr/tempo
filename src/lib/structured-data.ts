import { QUESTIONS } from "@/components/watch/questions";
import { type Locale, localePath, tr } from "@/lib/i18n";
import { PHONE, SITE_URL } from "@/lib/site";

/** What search engines read about natour: the company, the package and its price, and the questions. */
export const structured = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "natour",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/natour-logo.svg`,
      telephone: PHONE,
      areaServed: "Qatar",
    },
    {
      "@type": "Product",
      name:
        locale === "ar"
          ? "natour لمراقبة درجات الحرارة"
          : "natour temperature monitoring",
      description:
        locale === "ar"
          ? "حساس لاسلكي في كل ثلاجة وفريزر، وتنبيه على واتساب عند خروج أي منها عن نطاقه، وسجل حرارة شهري جاهز لوزارة الصحة العامة."
          : "Wireless sensors in every fridge and freezer, WhatsApp alerts when one goes out of range, and a monthly temperature log ready for MOPH.",
      brand: { "@type": "Brand", name: "natour" },
      image: `${SITE_URL}/opengraph-image.png`,
      offers: {
        "@type": "Offer",
        price: "399",
        priceCurrency: "QAR",
        availability: "https://schema.org/InStock",
        areaServed: "Qatar",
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
      url: `${SITE_URL}${localePath(locale, "/")}`,
      mainEntity: QUESTIONS.map(({ q, a }) => ({
        "@type": "Question",
        name: tr(locale, q),
        acceptedAnswer: { "@type": "Answer", text: tr(locale, a) },
      })),
    },
  ],
});
