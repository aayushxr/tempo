import { CheckIcon } from "lucide-react";
import Image from "next/image";

import { layout } from "./ui";
import { type Locale, translator } from "@/lib/i18n";

const INCLUDED = [
  "1 base station + 15 wireless sensors",
  "Free installation",
  "24/7 customer support",
];

/** The package, kept short: the price, three lines on what's in it, and the hardware on a prep table. */
/**
 * Where each device's status light sits in the photo, and when it flashes. The photo is a 1560 x 975 crop
 * (from 140,125) of a 1800 x 1125 render with the kit placed at 255,396, scaled 1.22 from the 1090 x 483 cut-out.
 */
const LEDS = [
  { left: "13.15%", top: "66.18%", width: "0.71%", height: "0.37%", animationDelay: "0.9s" }, // stacked sensor
  { left: "31.29%", top: "64.19%", width: "0.86%", height: "1.37%", animationDelay: "0s" }, // upright sensor
  { left: "32.88%", top: "79.21%", width: "0.71%", height: "0.5%", animationDelay: "1.7s" }, // front sensor
  { left: "44.56%", top: "65.48%", width: "0.86%", height: "1.37%", animationDelay: "0.4s" }, // base station
];
/**
 * A callout for each part: a tag in the clear space at the top of the photo (`tag`, its centre) and a thin line
 * down to a marker on the part (`point`), both in % of the photo. The sensors' marker sits on the upright sensor's
 * face, to the right of its n; the base station's on its top, clear of the cable and antenna.
 */
const PARTS = [
  { name: "Wireless sensors", tag: [22, 14], point: [34.6, 55] },
  { name: "Base station", tag: [67, 14], point: [62, 52] },
];

export function Package({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section id="pricing" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
        <div
          className={`${layout.panel} ${layout.pad} grid items-center gap-x-12 gap-y-8 bg-surface md:grid-cols-2`}
        >
          <div>
            <h2 className={layout.heading}>{t("Our package")}</h2>
            {/* The price, as big as the heading above it; on narrow phones it shrinks to stay on one line. */}
            <p
              className={`${layout.heading} mt-4 whitespace-nowrap text-violet-600 max-sm:text-[min(2.25rem,calc((100vw-5rem)/8.4))]`}
            >
              {t("QAR 399")}{" "}
              <span className="text-[0.5em] font-bold tracking-normal text-ink-muted">
                {t("/month")}
              </span>
            </p>
            <p className="mt-3 text-base font-semibold text-mint-600">
              {t("Zero commitment. Zero setup fees.")}
            </p>
            <ul className="mt-7 space-y-3">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-lg font-semibold"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint-400 text-white">
                    <CheckIcon className="size-3.5" strokeWidth={3.5} />
                  </span>
                  {t(item)}
                </li>
              ))}
            </ul>
            {/* Beside the hardware on wider screens; below 768px it moves under the hardware's labels. */}
            <p className="mt-6 text-sm text-balance text-ink-muted max-md:hidden">
              {t("Additional sensors are QAR 25 per month each")}
            </p>
          </div>

          {/* The hardware on a steel prep table, each part named by a callout on the photo. The photo is never
              cropped, so the status lights and callouts stay on their parts at every width. */}
          <figure dir="ltr" className="mx-auto w-full max-w-[34rem]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(22_17_43/0.55)] ring-1 ring-black/5">
              <Image
                src="/photos/kit-table.jpg"
                alt={t(
                  "The natour kit on a steel prep table in a commercial kitchen: round white sensors marked with the natour n, beside a white base station with a short antenna.",
                )}
                fill
                sizes="(min-width: 1152px) 544px, (min-width: 768px) 45vw, 90vw"
                className="object-cover"
              />
              {LEDS.map((led) => (
                <span
                  key={led.left}
                  aria-hidden
                  className="absolute -translate-1/2 animate-led rounded-full bg-[#2ee07a] opacity-0 motion-reduce:animate-none"
                  style={led}
                />
              ))}
              {/* Callouts. The photo's description already names the parts, so screen readers skip them.
                  The lines are drawn in % of the photo and keep a fine stroke at any size. */}
              <div aria-hidden>
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 size-full drop-shadow-[0_1px_2px_rgb(22_17_43/0.45)]"
                >
                  {PARTS.map((part) => (
                    <line
                      key={part.name}
                      x1={part.tag[0]}
                      y1={part.tag[1]}
                      x2={part.point[0]}
                      y2={part.point[1]}
                      stroke="white"
                      strokeWidth={1.5}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </svg>
                {PARTS.map((part) => (
                  <span key={part.name}>
                    <span
                      className="absolute size-2.5 -translate-1/2 rounded-full bg-white shadow-[0_1px_4px_rgb(22_17_43/0.5)] ring-[2.5px] ring-violet-600 sm:size-3"
                      style={{ left: `${part.point[0]}%`, top: `${part.point[1]}%` }}
                    />
                    <span
                      className="absolute -translate-1/2 rounded-full bg-white px-2.5 py-1.5 text-[11px] leading-none font-semibold whitespace-nowrap text-ink shadow-[0_6px_16px_-6px_rgb(22_17_43/0.5)] sm:px-3 sm:text-xs"
                      style={{ left: `${part.tag[0]}%`, top: `${part.tag[1]}%` }}
                    >
                      {t(part.name)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <p
              dir={locale === "ar" ? "rtl" : undefined}
              className="mt-5 text-sm text-balance text-ink-muted md:hidden"
            >
              {t("Additional sensors are QAR 25 per month each")}
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}
