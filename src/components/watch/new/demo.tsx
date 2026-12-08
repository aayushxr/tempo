import { PhoneIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type Locale, localePath, translator } from "@/lib/i18n";
import { PHONE, PHONE_HREF } from "@/lib/site";

import { WhatsAppGlyph, WhatsAppLink } from "../contact";
import { DemoForm } from "../demo-form";
import { SECTIONS, wide } from "./ui";

/** The phone and WhatsApp links in the line under the form. Tall enough to tap. */
const REACH =
  "inline-flex min-h-11 items-center gap-1.5 rounded px-1 font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
/** Footer links sit in rows; each is tall enough to tap (44px on the main row, 40px in the small print). */
const FOOT_LINK =
  "inline-flex min-h-11 items-center rounded px-2 font-medium text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const FOOT_SMALL =
  "inline-flex min-h-10 items-center rounded px-2 text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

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
  return (
    <div className="bg-violet-950 bg-[radial-gradient(60%_45%_at_50%_30%,rgb(102_52_238/0.32),transparent_70%)] text-white">
      {/* Centred and form-first: the headline on one line across the top (on a laptop), the form under it, and
          the phone and WhatsApp as one quiet line for those who would rather talk. */}
      <section id="demo" aria-labelledby="demo-title" className="scroll-mt-16">
        {/* Less room at the foot than the top: the footer brings its own, and the two stacked looked empty. */}
        <div className={`${wide.wrap} pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-28 lg:pb-16`}>
          <h2 id="demo-title" className={`${wide.title} text-center`}>
            <span className="block lg:whitespace-nowrap">
              {t("Save your team 15 hours a month.")}
            </span>{" "}
            <span className="block text-mint-400">{t("Book a demo now.")}</span>
          </h2>
          <div className="mx-auto mt-10 max-w-[45rem] rounded-3xl bg-paper p-5 text-ink shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] sm:mt-12 sm:p-8">
            <DemoForm locale={locale} submit={t("Request my demo")} />
          </div>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[15px] text-violet-200 sm:mt-9">
            <span className="w-full sm:w-auto">{t("Prefer to talk?")}</span>
            <a href={PHONE_HREF} className={`${REACH} tabular`}>
              <PhoneIcon aria-hidden className="size-4" strokeWidth={2.25} />
              <bdi dir="ltr">{PHONE}</bdi>
            </a>
            <span aria-hidden className="text-white/30">
              ·
            </span>
            <WhatsAppLink locale={locale} className={REACH}>
              <WhatsAppGlyph className="size-4" />
              {t("WhatsApp")}
            </WhatsAppLink>
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10">
        {/* One band, read left to right: the mark and the page links on top, the small print under them.
            Room at the foot on a phone, so the round WhatsApp button never covers the last line. */}
        <div className={`${wide.wrap} pt-8 pb-24 text-[15px] sm:pb-8`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src="/brand/natour-logo-reverse.svg"
                alt="natour"
                width={104}
                height={24}
                className="h-6 w-[104px]"
              />
              <p className="border-s border-white/15 ps-4 text-violet-200">
                {t("Always on watch.")}
              </p>
            </div>
            <nav
              aria-label={t("Product")}
              className="-mx-2 grid grid-cols-2 gap-x-3 sm:flex sm:flex-wrap sm:gap-x-5"
            >
              {SECTIONS.map((section) => (
                <a key={section.href} href={section.href} className={FOOT_LINK}>
                  {t(section.label)}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-white/10 pt-4 text-[13.5px] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-white/55">
              <bdi dir="ltr">© 2026 natour</bdi>
            </p>
            <nav
              aria-label={t("Reference")}
              className="-mx-2 flex flex-wrap gap-x-3 sm:gap-x-4"
            >
              <Link
                href={localePath(locale, "/food-temperature-rules")}
                className={FOOT_SMALL}
              >
                {t("Temperature rules")}
              </Link>
              <Link href={localePath(locale, "/privacy")} className={FOOT_SMALL}>
                {t("Privacy policy")}
              </Link>
              {/* A plain link: the other language has its own root layout, so the switch is a normal page load. */}
              <a
                href={localePath(other, home)}
                lang={other}
                className={`${FOOT_SMALL} ${other === "ar" ? "font-arabic" : ""}`}
              >
                {other === "ar" ? "العربية" : "English"}
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
