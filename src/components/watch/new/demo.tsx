import { ArrowUpRightIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { type Locale, localePath, translator } from "@/lib/i18n";
import { PHONE, PHONE_HREF } from "@/lib/site";

import { WhatsAppGlyph, WhatsAppLink } from "../contact";
import { DemoForm } from "../demo-form";
import { SECTIONS, wide } from "./ui";

const REACH =
  "flex items-center gap-3.5 border-b border-white/12 px-0.5 py-4 text-[1.0625rem] font-semibold transition-colors hover:text-violet-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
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
    <div className="bg-violet-950 bg-[radial-gradient(60%_50%_at_78%_18%,rgb(102_52_238/0.32),transparent_70%)] text-white rtl:bg-[radial-gradient(60%_50%_at_22%_18%,rgb(102_52_238/0.32),transparent_70%)]">
      <section id="demo" aria-labelledby="demo-title" className="scroll-mt-16">
        <div
          className={`${wide.wrap} grid gap-x-5 gap-y-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:py-28`}
        >
          <div className="lg:col-span-6 lg:pe-8">
            <h2 id="demo-title" className={wide.title}>
              <span className="block">
                {t("Save your team 15 hours a month.")}
              </span>{" "}
              <span className="block text-mint-400">
                {t("Book a demo now.")}
              </span>
            </h2>
            <p className="mt-4 text-lg text-violet-200 sm:mt-5 sm:text-xl">
              {t("We’ll call you within 24 hours.")}
            </p>
            <div className="mt-8 max-w-[26rem] border-t border-white/12 sm:mt-9">
              <a href={PHONE_HREF} className={`${REACH} tabular`}>
                <PhoneIcon
                  aria-hidden
                  className="size-5 text-violet-200"
                  strokeWidth={2}
                />
                <bdi dir="ltr">{PHONE}</bdi>
                <ArrowUpRightIcon
                  aria-hidden
                  className="ms-auto size-[1.125rem] text-white/50 rtl:-scale-x-100"
                  strokeWidth={2}
                />
              </a>
              <WhatsAppLink locale={locale} className={REACH}>
                <WhatsAppGlyph className="size-5 text-violet-200" />
                {t("Message us on WhatsApp")}
                <ArrowUpRightIcon
                  aria-hidden
                  className="ms-auto size-[1.125rem] text-white/50 rtl:-scale-x-100"
                  strokeWidth={2}
                />
              </WhatsAppLink>
            </div>
          </div>
          <div className="rounded-3xl bg-paper p-5 text-ink shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] sm:p-8 lg:col-span-6 lg:col-start-7">
            <DemoForm locale={locale} submit={t("Request my demo")} />
          </div>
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
