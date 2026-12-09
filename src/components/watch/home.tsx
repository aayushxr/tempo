import { type Locale, localePath, tr } from "@/lib/i18n";
import { PHONE, SITE_URL } from "@/lib/site";

import { WhatsAppButton } from "./contact";
import { Demo } from "./demo";
import { DemoDialog } from "./demo-dialog";
import { LogSection } from "./log-section";
import { NoMoreLogs } from "./no-more-logs";
import { Package } from "./package";
import { QUESTIONS, Questions } from "./questions";
import { Reports } from "./reports";
import { TopBar } from "./top-bar";
import { VideoHero } from "./video-hero";
import { WhatsAppAlerts } from "./whatsapp-alerts";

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

/** The home page, in English or Arabic. */
export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <TopBar locale={locale} />
      <main className="flex-1">
        <VideoHero locale={locale} />
        <NoMoreLogs locale={locale} />
        <WhatsAppAlerts locale={locale} />
        <Reports locale={locale} />
        <LogSection locale={locale} />
        <Package locale={locale} />
        <Questions locale={locale} />
        <Demo locale={locale} />
      </main>
      <DemoDialog locale={locale} />
      <WhatsAppButton locale={locale} />
    </>
  );
}
