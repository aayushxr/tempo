import type { Locale } from "@/lib/i18n";

import { WhatsAppButton } from "../contact";
import { DemoDialog } from "../demo-dialog";
import { structured } from "../home";
import { Demo } from "./demo";
import { Features } from "./features";
import { Hero } from "./hero";
import { Kitchen } from "./kitchen";
import { Nav } from "./nav";
import { Package } from "./package";
import { Questions } from "./questions";

const HOME = "/";

/**
 * The home page, in English or Arabic: a 12-column grid up to 1560px, with the three features as tiles.
 * It replaced the first home page (`../home.tsx`) on 9 Dec 2026; that one's search data is reused here.
 */
export function HomeNew({ locale }: { locale: Locale }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structured(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <Nav locale={locale} home={HOME} />
      <main id="main" className="flex-1">
        <Hero locale={locale} />
        <Kitchen locale={locale} />
        <Features locale={locale} />
        <Package locale={locale} />
        <Questions locale={locale} />
        <Demo locale={locale} home={HOME} />
      </main>
      <DemoDialog locale={locale} />
      <WhatsAppButton locale={locale} />
    </>
  );
}
