import { CheckIcon } from "lucide-react";

import { type Locale, translator } from "@/lib/i18n";

import { FilmPlayer } from "../film-player";
import { DemoLink } from "./demo-link";
import { KitCallouts, type KitPart } from "./kit-callouts";
import { wide } from "./ui";

const INCLUDED = [
  "1 base station + 15 wireless sensors",
  "Same-day installation",
  "24/7 customer support",
];

/**
 * A callout for each part of the kit: a tag above the picture (`tag`, its centre) and a thin line down to a marker
 * on the part (`point`), both in % of the picture, so they stay on their parts at every width. The sensors' marker
 * sits on the upright sensor's face, beside its n; the base station's on its top, clear of the cable and antenna.
 * `shape` traces each part closely, for the hover.
 */
const PARTS: KitPart[] = [
  {
    id: "sensors",
    count: "15×",
    name: "Wireless sensors",
    tag: [20, -34],
    point: [30.8, 41.6],
    shape: "20% 30%, 39% 30%, 39% 70%, 42% 70%, 42% 100%, 20% 100%, 20% 90%, 0% 90%, 0% 52%, 20% 52%",
  },
  {
    id: "base",
    count: "1×",
    name: "Base station",
    tag: [77, -34],
    point: [67.4, 37.4],
    shape: "78% 0%, 86% 0%, 86% 27%, 93% 30%, 93% 92%, 44% 92%, 44% 70%, 40.5% 70%, 40.5% 32%, 70% 27%, 78% 27%",
  },
];

/** The package, kept short: the price, three lines on what's in it, and the hardware itself. */
export function Package({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="scroll-mt-16 bg-surface"
    >
      <div
        className={`${wide.wrap} ${wide.section} grid gap-x-5 gap-y-10 sm:pt-16 sm:pb-16 lg:grid-cols-12 lg:pt-20 lg:pb-20`}
      >
        <div className="flex flex-col justify-center lg:col-span-5">
          <h2 id="pricing-title" className={wide.title}>
            {t("Our package")}
          </h2>
          <p className="mt-4 text-[clamp(3.25rem,6.4vw,6rem)] leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap text-violet-600 sm:mt-5">
            {t("QAR 399")}
            <span className="ms-0.5 text-[0.32em] font-bold tracking-normal text-ink-muted">
              {" "}
              {t("/month")}
            </span>
          </p>
          <p className="mt-3.5 text-[1.0625rem] font-semibold text-mint-600">
            {t("Zero commitment. Zero setup fees.")}
          </p>
          <ul className="mt-7 space-y-3.5">
            {INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3.5 text-lg leading-snug font-semibold"
              >
                <span className="grid size-6.5 shrink-0 place-items-center rounded-full bg-mint-400 text-white">
                  <CheckIcon aria-hidden className="size-3.5" strokeWidth={3.5} />
                </span>
                {t(item)}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[14.5px] text-ink-muted">
            {t("Additional sensors are QAR 25 per month each")}
          </p>
          <div className="mt-7">
            <DemoLink>{t("Book a demo")}</DemoLink>
          </div>
        </div>

        {/* The hardware, cut out, each part named by a callout that lights up under the pointer. The picture is not mirrored for Arabic. */}
        <figure
          dir="ltr"
          className="relative grid min-h-[15rem] place-items-center overflow-hidden rounded-[1.75rem] bg-linear-to-b from-violet-50 to-violet-100 ring-1 ring-line ring-inset sm:min-h-[26rem] lg:col-span-6 lg:col-start-7 lg:min-h-[32.5rem]"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_62%,white,transparent_75%)]"
          />
          <KitCallouts
            parts={PARTS.map((part) => ({ ...part, name: t(part.name) }))}
            alt={t(
              "The natour kit: round white sensors marked with the natour n, beside a white base station with a short antenna.",
            )}
            rtl={locale === "ar"}
          />
        </figure>

        {/* The film, as one tile under the package: the words beside it, or above it on a phone. */}
        <article
          className={`${wide.tile} ${wide.dark} grid items-center gap-x-10 gap-y-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8 lg:col-span-12 lg:px-14`}
        >
          <div>
            <h3 className="text-[2rem] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-4xl xl:text-[2.75rem]">
              {t("See it in 42 seconds.")}
            </h3>
            <p className="mt-4 text-xl leading-snug font-bold text-balance xl:text-[1.375rem]">
              {t("Watch the temperature log")}{" "}
              <span className="inline-block text-mint-400">
                {t("fill itself in.")}
              </span>
            </p>
          </div>
          <FilmPlayer
            label={t("natour, how it works: a 42-second film with captions in English.")}
            play={t("Play the film")}
            className="w-full max-w-[19rem] justify-self-center sm:w-[15rem] lg:w-[17rem]"
          />
        </article>
      </div>
    </section>
  );
}
