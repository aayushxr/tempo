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
const FOOT_HEAD =
  "mb-3 text-xs font-bold tracking-[0.12em] text-white/50 uppercase";
const FOOT_LINK =
  "flex items-center gap-2 py-1.5 font-medium text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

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
        <div className={`${wide.wrap} py-16 sm:py-20 lg:py-28`}>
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
        {/* Room at the foot on a phone, so the round WhatsApp button never covers the last line. */}
        <div
          className={`${wide.wrap} grid gap-x-5 gap-y-9 pt-11 pb-24 text-[15px] sm:grid-cols-3 sm:pb-10 lg:grid-cols-12`}
        >
          <div className="sm:col-span-3 lg:col-span-5">
            <Image
              src="/brand/natour-logo-reverse.svg"
              alt="natour"
              width={104}
              height={24}
              className="h-6 w-[104px]"
            />
            <p className="mt-3 text-violet-200">{t("Always on watch.")}</p>
          </div>
          <nav aria-label={t("Product")} className="lg:col-span-2">
            <h3 className={FOOT_HEAD}>{t("Product")}</h3>
            {SECTIONS.map((section) => (
              <a key={section.href} href={section.href} className={FOOT_LINK}>
                {t(section.label)}
              </a>
            ))}
          </nav>
          <nav aria-label={t("Reference")} className="lg:col-span-2">
            <h3 className={FOOT_HEAD}>{t("Reference")}</h3>
            <Link
              href={localePath(locale, "/food-temperature-rules")}
              className={FOOT_LINK}
            >
              {t("Temperature rules")}
            </Link>
            <Link href={localePath(locale, "/privacy")} className={FOOT_LINK}>
              {t("Privacy policy")}
            </Link>
            {/* A plain link: the other language has its own root layout, so the switch is a normal page load. */}
            <a
              href={localePath(other, home)}
              lang={other}
              className={`${FOOT_LINK} ${other === "ar" ? "font-arabic" : ""}`}
            >
              {other === "ar" ? "العربية" : "English"}
            </a>
          </nav>
          <div className="lg:col-span-3">
            <h3 className={FOOT_HEAD}>{t("Talk to us")}</h3>
            <a href={PHONE_HREF} className={`${FOOT_LINK} tabular`}>
              <PhoneIcon aria-hidden className="size-4" strokeWidth={2.25} />
              <bdi dir="ltr">{PHONE}</bdi>
            </a>
            <WhatsAppLink locale={locale} className={FOOT_LINK}>
              <WhatsAppGlyph className="size-4" />
              {t("WhatsApp")}
            </WhatsAppLink>
          </div>
          <p className="border-t border-white/10 pt-5 text-[13.5px] text-white/55 sm:col-span-3 lg:col-span-12">
            <bdi dir="ltr">© 2026 natour</bdi>
          </p>
        </div>
      </footer>
    </div>
  );
}
