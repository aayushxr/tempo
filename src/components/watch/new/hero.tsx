import Image from "next/image";

import { type Locale, translator } from "@/lib/i18n";

import { FilmLink } from "../film-dialog";
import { DemoLink } from "./demo-link";
import { DohaTime } from "./doha-time";
import { wide } from "./ui";

/** The offer in numbers. The same figures as the package further down the page. */
export const NUMBERS = [
  ["Price per kitchen", "QAR 399 a month"],
  ["Sensors included", "15"],
  ["Temperature check", "Every 5 minutes"],
  ["Setup fee", "None"],
] as const;

/**
 * One real photo with the name standing behind the chef, then a dark band in the colour of the photo's own counter
 * with what natour does, one button, and the offer in numbers.
 *
 * The photo, the name and the cut-out chef are three layers on one stage (`.hero-stage` in globals.css), placed in
 * the photo's own coordinates, so they stay lined up at any size. As the page scrolls the name sinks behind him.
 * The photo is not mirrored for Arabic, so the stage is always left to right.
 */
export function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[max(40rem,100svh)] flex-col bg-counter text-white"
    >
      <div
        dir="ltr"
        className="relative min-h-[19rem] flex-1 overflow-hidden"
      >
        <div className="hero-photo">
          <div className="hero-stage">
            <Image
              src="/photos/hero-kitchen.jpg"
              alt={t("A chef cooking in a restaurant kitchen.")}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 240vw, (max-width: 1024px) 165vw, 110vw"
            />
            {/* Decorative here: the bar above already says the name. */}
            <Image
              src="/brand/natour-logo-reverse.svg"
              alt=""
              width={221}
              height={51}
              loading="eager"
              className="hero-word"
            />
            <Image
              src="/photos/hero-chef.webp"
              alt=""
              width={420}
              height={330}
              loading="eager"
              sizes="(max-width: 640px) 60vw, 28vw"
              className="hero-chef"
            />
          </div>
        </div>
        {/* Two small facts in the photo's lower corners, on the dark counter. */}
        <div
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="absolute inset-x-0 bottom-0"
        >
          <p
            className={`${wide.wrap} flex justify-between pb-3 text-[13px] font-semibold text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.7)] sm:pb-4 sm:text-sm`}
          >
            <span>{t("Doha, Qatar")}</span>
            <DohaTime label={t("On watch")} />
          </p>
        </div>
      </div>

      <div
        className={`${wide.wrap} grid gap-x-16 gap-y-7 pt-6 pb-7 sm:pt-8 sm:pb-9 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center xl:grid-cols-[minmax(0,1fr)_27rem]`}
      >
        <div>
          <h1 className="max-w-[46rem] text-[1.5rem] leading-[1.18] font-extrabold tracking-[-0.025em] text-balance sm:text-[1.875rem] xl:text-[2.25rem] xl:leading-[1.14]">
            <span className="sm:block">
              {t("Fridge and freezer temperatures checked every 5\u00a0minutes, even at\u00a03am.")}
            </span>{" "}
            <span className="sm:block">
              {t("The inspection log fills itself in.")}
            </span>
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-6">
            <DemoLink>{t("Book a demo")}</DemoLink>
            {/* The product film, in a pop-up over the page: a plain link, so there is one button to press. */}
            <FilmLink
              label={t("natour, how it works: a short film with captions in English.")}
              close={t("Close")}
              className="inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t("Watch how it works")}
            </FilmLink>
          </div>
        </div>
        {/* The round WhatsApp button would sit on the last figure, so it waits until these have scrolled away. */}
        <dl data-whatsapp-clear className="text-[14px] sm:text-[15px]">
          {NUMBERS.map(([name, value]) => (
            <div
              key={name}
              className="flex items-baseline justify-between gap-4 border-white/15 py-2 not-first:border-t sm:py-2.5"
            >
              <dt className="text-white/70">{t(name)}</dt>
              <dd className="tabular font-bold">{t(value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
