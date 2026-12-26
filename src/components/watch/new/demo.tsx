import { MailIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type Locale, localePath, translator } from "@/lib/i18n";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/site";

import { WhatsAppGlyph, WhatsAppLink } from "../contact";
import { DemoForm } from "../demo-form";
import { SERVES } from "../feature-copy";
import { FilmLink } from "../film-dialog";
import { buttons, SECTIONS, wide } from "./ui";

/** The phone and WhatsApp links in the line under the form. Tall enough to tap. */
const REACH =
  "inline-flex min-h-11 items-center gap-1.5 rounded px-1 font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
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
          {/* The product film, in a pop-up, for anyone who wants to see it before filling in the form. */}
          <div className="mt-7 flex justify-center sm:mt-8">
            <FilmLink
              label={t("natour, how it works: a 42-second film with captions in English.")}
              close={t("Close")}
              className={buttons.glass}
            >
              {t("Watch how it works")}
            </FilmLink>
          </div>
          <div className="mx-auto mt-8 max-w-[45rem] rounded-3xl bg-paper p-5 text-ink shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] sm:mt-10 sm:p-8">
            <DemoForm locale={locale} submit={t("Request my demo")} />
          </div>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-x-2 text-center text-[15px] text-violet-200 sm:mt-9">
            <span className="w-full sm:w-auto">{t("Prefer to talk?")}</span>
            <a href={PHONE_HREF} className={`${REACH} tabular`}>
              <PhoneIcon aria-hidden className="size-4" strokeWidth={2.25} />
              <bdi dir="ltr">{PHONE}</bdi>
            </a>
            <span aria-hidden className="text-white/30 max-sm:hidden">
              ·
            </span>
            <WhatsAppLink locale={locale} className={REACH}>
              <WhatsAppGlyph className="size-4" />
              {t("WhatsApp")}
            </WhatsAppLink>
            <span aria-hidden className="text-white/30 max-sm:hidden">
              ·
            </span>
            <a href={`mailto:${EMAIL}`} className={REACH}>
              <MailIcon aria-hidden className="size-4" strokeWidth={2.25} />
              <bdi dir="ltr">{EMAIL}</bdi>
            </a>
          </p>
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
          {/* Where natour works, said in plain words: search engines and AI tools read it as the page's location. */}
          <div className="mt-5 flex items-start justify-between gap-4">
            <p className="text-[13.5px] leading-relaxed text-white/55">
              <bdi dir="ltr">© 2026 natour</bdi>
              <span aria-hidden className="max-sm:hidden"> · </span>
              <span className="max-sm:block">{t(SERVES)}</span>
            </p>
            {languageLink("-me-2 sm:hidden")}
          </div>
        </div>
      </footer>
    </div>
  );
}
