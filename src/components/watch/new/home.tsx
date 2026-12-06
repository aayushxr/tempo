import type { Locale } from "@/lib/i18n";

import { WhatsAppButton } from "../contact";
import { DemoDialog } from "../demo-dialog";
import { Demo } from "./demo";
import { Features } from "./features";
import { Hero } from "./hero";
import { Kitchen } from "./kitchen";
import { Nav } from "./nav";
import { Package } from "./package";
import { Questions } from "./questions";

/** Where this page lives while it sits beside the current home page for comparison. */
const HOME = "/new";

/**
 * The wide home page, in English or Arabic: the same sections and words as the current one, on a 12-column
 * grid up to 1560px, with the three features as tiles.
 */
export function HomeNew({ locale }: { locale: Locale }) {
  return (
    <>
      <Nav locale={locale} home={HOME} />
      <main className="flex-1">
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
