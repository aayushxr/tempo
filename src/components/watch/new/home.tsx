import { Suspense } from "react";

import type { Locale } from "@/lib/i18n";

import { WhatsAppButton } from "../contact";
import { DemoDialog } from "../demo-dialog";
import { structured } from "@/lib/structured-data";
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
 * It replaced the first home page on 9 Dec 2026; the search data is in `src/lib/structured-data.ts`.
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
        {/*
         * Nothing below waits for data, so these never show a fallback. Each boundary lets the browser bring one
         * part of the page to life at a time, and take a tap in between, instead of the whole page in one long task.
         */}
        <Suspense>
          <Kitchen locale={locale} />
        </Suspense>
        <Suspense>
          <Features locale={locale} />
        </Suspense>
        <Suspense>
          <Package locale={locale} />
          <Questions locale={locale} />
        </Suspense>
        <Suspense>
          <Demo locale={locale} home={HOME} />
        </Suspense>
      </main>
      {/* Outside the boundaries above, so the pop-up is ready as soon as the first link can be tapped. */}
      <DemoDialog locale={locale} />
      <WhatsAppButton locale={locale} />
    </>
  );
}
