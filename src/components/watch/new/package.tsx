import { CheckIcon } from "lucide-react";

import { type Locale, translator } from "@/lib/i18n";

import { DemoLink } from "./demo-link";
import { KitCallouts, type KitPart } from "./kit-callouts";
import { wide } from "./ui";

const INCLUDED = [
  "1 base station + 15 wireless sensors",
  "Same-day installation",
  "24/7 customer support",
];

/**
 * A callout for each part of the kit: a tag (`tag`, its centre) and a thin line to a marker on the part (`point`),
 * both in % of the film's last frame, so they stay on their parts at every width. The sensors' tag sits above them,
 * the base station's below it, clear of the antenna and of each other on a phone. `shape` traces each part closely,
 * for the hover.
 */
const PARTS: KitPart[] = [
  {
    id: "sensors",
    count: "15×",
    name: "Wireless sensors",
    tag: [36, 34.5],
    point: [36, 48],
    shape:
      "27% 45%, 44.5% 45%, 44.5% 62%, 47.5% 62%, 47.5% 71%, 27% 71%, 27% 66%, 9% 66%, 9% 54%, 27% 54%",
  },
  {
    id: "base",
    count: "1×",
    name: "Base station",
    tag: [68, 71],
    point: [68, 57],
    shape:
      "68.5% 28%, 72% 28%, 72% 48%, 84% 51%, 84% 60%, 50% 64%, 44.5% 62%, 44.5% 49%, 68.5% 48%",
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

        {/* The hardware as a short film, then each part named by a callout. Not mirrored for Arabic. The panel's colour is the film's own background. */}
        <figure
          dir="ltr"
          className="relative min-h-[15rem] overflow-hidden [container-type:size] rounded-[1.75rem] bg-violet-50 ring-1 ring-line ring-inset sm:min-h-[26rem] lg:col-span-6 lg:col-start-7 lg:min-h-[32.5rem]"
        >
          <KitCallouts
            parts={PARTS.map((part) => ({ ...part, name: t(part.name) }))}
            alt={t(
              "The natour kit: round white sensors marked with the natour n, beside a white base station with a short antenna.",
            )}
            rtl={locale === "ar"}
          />
        </figure>
      </div>
    </section>
  );
}
