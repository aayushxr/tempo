import { PhoneIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type Locale, localePath, translator } from "@/lib/i18n";
import { PHONE, PHONE_HREF } from "@/lib/site";

import { WhatsAppGlyph, WhatsAppLink } from "../contact";
import { DemoForm } from "../demo-form";
import { DEMO_STEPS } from "../feature-copy";
import { SECTIONS, wide } from "./ui";

/** The phone and WhatsApp links under the steps. Tall enough to tap. */
const REACH =
  "inline-flex min-h-11 items-center gap-2 rounded font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
/** Footer links: each is tall enough to tap (44px). */
const FOOT_LINK =
  "inline-flex min-h-11 items-center rounded px-2 font-medium text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * The details form and the footer, on one dark ground: the page ends at night, as it began.
 * `home` is the address of this page in English, so the language link leads to the same page.
 */
export function Demo({
  locale = "en",
  home = "/",
}: {
  locale?: Locale;
  home?: string;
}) {
  const t = translator(locale);
  const other = locale === "ar" ? "en" : "ar";
  // A plain link: the other language has its own root layout, so the switch is a normal page load.
  const languageLink = (className: string) => (
    <a
      href={localePath(other, home)}
      lang={other}
      className={`${FOOT_LINK} ${other === "ar" ? "font-arabic" : ""} ${className}`}
    >
      {other === "ar" ? "العربية" : "English"}
    </a>
  );
  return (
    <div className="bg-violet-950 bg-[radial-gradient(70%_50%_at_20%_0%,rgb(102_52_238/0.28),transparent_70%)] text-white rtl:bg-[radial-gradient(70%_50%_at_80%_0%,rgb(102_52_238/0.28),transparent_70%)]">
      {/* No card: the words and the three steps on one side, the form straight on the dark ground on the other.
          On a phone the steps come first, then the form. */}
      <section id="demo" aria-labelledby="demo-title" className="scroll-mt-16">
        {/* Less room at the foot than the top: the footer brings its own, and the two stacked looked empty. */}
        <div
          className={`${wide.wrap} pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24`}
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <h2 id="demo-title" className={`${wide.title} xl:text-[3.25rem]`}>
                {t("Save your team 15 hours a month.")}{" "}
                <span className="block text-mint-400">
                  {t("Book a demo now.")}
                </span>
              </h2>
              <ol className="mt-10 border-t border-white/10">
                {DEMO_STEPS.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-baseline gap-5 border-b border-white/10 py-5"
                  >
                    <span
                      dir="ltr"
                      className="tabular font-mono text-sm text-mint-400"
                    >
                      0{i + 1}
                    </span>
                    <span className="text-lg font-semibold">{t(step)}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-violet-200">
                <span className="w-full">{t("Prefer to talk?")}</span>
                <a href={PHONE_HREF} className={`${REACH} tabular`}>
                  <PhoneIcon
                    aria-hidden
                    className="size-4"
                    strokeWidth={2.25}
                  />
                  <bdi dir="ltr">{PHONE}</bdi>
                </a>
                <WhatsAppLink locale={locale} className={REACH}>
                  <WhatsAppGlyph className="size-4" />
                  {t("WhatsApp")}
                </WhatsAppLink>
              </p>
            </div>
            <div className="lg:col-span-7 lg:pt-3">
              <DemoForm
                locale={locale}
                look="dark"
                submit={t("Request my demo")}
              />
            </div>
          </div>
        </div>
      </section>

      <footer data-dark-foot className="border-t border-white/10">
        {/* One band: the mark and every link together, the copyright under them.
            No extra room at the foot: the round WhatsApp button is hidden while the form above is on screen. */}
        <div className={`${wide.wrap} pt-8 pb-8 text-[15px]`}>
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src="/brand/natour-logo-reverse.svg"
                alt="natour"
                width={104}
                height={24}
                className="h-6 w-[104px]"
              />
              <p className="border-s border-white/15 ps-4 whitespace-nowrap text-violet-200">
                {t("Always on watch.")}
              </p>
            </div>
            {/* Every link in one group: the page's sections, then the reference pages and the other language. */}
            <nav
              aria-label={t("Site links")}
              className="-mx-2 grid grid-cols-2 gap-x-3 sm:flex sm:flex-wrap sm:gap-x-5"
            >
              {SECTIONS.map((section) => (
                <a key={section.href} href={section.href} className={FOOT_LINK}>
                  {t(section.label)}
                </a>
              ))}
              <Link
                href={localePath(locale, "/food-temperature-rules")}
                className={FOOT_LINK}
              >
                {t("Temperature rules")}
              </Link>
              <Link href={localePath(locale, "/privacy")} className={FOOT_LINK}>
                {t("Privacy policy")}
              </Link>
              {/* On a phone it would sit alone on a last row, so there it moves to the copyright line. */}
              {languageLink("max-sm:hidden")}
            </nav>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <p className="text-[13.5px] text-white/55">
              <bdi dir="ltr">© 2026 natour</bdi>
            </p>
            {languageLink("-me-2 sm:hidden")}
          </div>
        </div>
      </footer>
    </div>
  );
}
