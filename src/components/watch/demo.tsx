import Image from "next/image";
import Link from "next/link";

import { PHONE, PHONE_HREF } from "@/lib/site";

import { WhatsAppGlyph, WhatsAppLink } from "./contact";
import { DemoForm } from "./demo-form";
import { layout } from "./ui";
import { type Locale, translator, localePath } from "@/lib/i18n";

export function Demo({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="scroll-mt-20 bg-paper"
    >
      <div className={layout.wrap}>
        <div
          className={`${layout.panel} ${layout.pad} bg-violet-950 text-white`}
        >
          <h2
            id="demo-title"
            // Two lines from tablet width up: the size follows the screen so the first sentence always fits on one.
            className={`${layout.heading} text-center max-sm:text-[2rem] sm:text-[min(3.6rem,4.5vw)]!`}
          >
            <span className="block sm:whitespace-nowrap">
              {t("Save your team 15 hours a month.")}
            </span>{" "}
            <span className="block text-mint-400">
              {t("Book a demo now.")}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-balance text-violet-200">
            {t("We’ll call you within 24 hours.")}
          </p>
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-paper p-5 text-ink shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] sm:p-8">
            <DemoForm locale={locale} submit={t("Request my demo")} />
          </div>
        </div>
      </div>

      <footer>
        {/* On a phone: the logo, then how to reach us, then a ruled line of links with the year at the far end.
            From 640px it all sits on one row. */}
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pt-8 pb-24 text-sm text-ink-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:gap-y-4 sm:px-6 sm:pb-8 lg:pe-24">
          <Image
            src="/brand/natour-logo.svg"
            alt="natour"
            width={88}
            height={20}
            className="h-5 w-[88px]"
          />
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
            <span className="flex items-center gap-5">
              <a
                href={PHONE_HREF}
                dir="ltr"
                className="-my-3 py-3 font-semibold whitespace-nowrap text-ink hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600"
              >
                {PHONE}
              </a>
              <WhatsAppLink locale={locale} className="-my-3 inline-flex items-center gap-1.5 py-3 whitespace-nowrap hover:text-ink focus-visible:outline-2 focus-visible:outline-violet-600">
                <WhatsAppGlyph className="size-4 text-[#1da851]" />
                {t("WhatsApp")}
              </WhatsAppLink>
            </span>
            <span className="flex items-center gap-5 border-t border-line pt-4 sm:contents">
              <Link
                href={localePath(locale, "/food-temperature-rules")}
                className="-my-3 py-3 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-violet-600"
              >
                {t("Temperature rules")}
              </Link>
              <Link
                href={localePath(locale, "/privacy")}
                className="-my-3 py-3 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-violet-600"
              >
                {t("Privacy policy")}
              </Link>
              {/* The margin follows the page's direction; only the text inside is set left to right. */}
              <span className="ms-auto whitespace-nowrap sm:ms-0">
                <bdi dir="ltr">© 2026</bdi>
              </span>
            </span>
          </div>
        </div>
      </footer>
    </section>
  );
}
