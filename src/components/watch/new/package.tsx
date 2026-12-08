import { CheckIcon } from "lucide-react";
import Image from "next/image";

import { type Locale, translator } from "@/lib/i18n";

import { DemoLink } from "./demo-link";
import { wide } from "./ui";

const INCLUDED = [
  "1 base station + 15 wireless sensors",
  "Free installation",
  "24/7 customer support",
];

/**
 * A callout for each part of the kit: a tag above the picture (`tag`, its centre) and a thin line down to a marker
 * on the part (`point`), both in % of the picture, so they stay on their parts at every width. The sensors' marker
 * sits on the upright sensor's face, beside its n; the base station's on its top, clear of the cable and antenna.
 */
const PARTS = [
  { count: "15×", name: "Wireless sensors", tag: [20, -34], point: [30.8, 41.6] },
  { count: "1×", name: "Base station", tag: [77, -34], point: [67.4, 37.4] },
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
        className={`${wide.wrap} ${wide.section} grid gap-x-5 gap-y-10 lg:grid-cols-12`}
      >
        <div className="flex flex-col justify-center lg:col-span-5">
          <h2 id="pricing-title" className={wide.title}>
            {t("Our package")}
          </h2>
          <p className="mt-4 text-[clamp(3.25rem,6.4vw,6rem)] leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap text-violet-600 sm:mt-5">
            {t("QAR 399")}
            <span className="ms-1.5 text-[0.32em] font-bold tracking-normal text-ink-muted">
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
            {t("Additional sensors are QAR 25 per month each")}
          </p>
          <div className="mt-7">
            <DemoLink>{t("Book a demo")}</DemoLink>
          </div>
        </div>

        {/* The hardware, cut out, each part named by a callout. The picture is not mirrored for Arabic. */}
        <figure
          dir="ltr"
          className="relative grid min-h-[20rem] place-items-center overflow-hidden rounded-[1.75rem] bg-linear-to-b from-violet-50 to-violet-100 ring-1 ring-line ring-inset sm:min-h-[26rem] lg:col-span-6 lg:col-start-7 lg:min-h-[32.5rem]"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_62%,white,transparent_75%)]"
          />
          <div className="relative mt-[14%] w-[86%] max-w-[45rem]">
            <Image
              src="/photos/kit.png"
              alt={t(
                "The natour kit: round white sensors marked with the natour n, beside a white base station with a short antenna.",
              )}
              width={1090}
              height={483}
              sizes="(min-width: 1024px) 45vw, 86vw"
              className="w-full"
            />
            {/* The picture's description already names the parts, so screen readers skip the callouts. */}
            <div aria-hidden>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full overflow-visible"
              >
                {PARTS.map((part) => (
                  <line
                    key={part.name}
                    x1={part.tag[0]}
                    y1={part.tag[1]}
                    x2={part.point[0]}
                    y2={part.point[1]}
                    className="stroke-violet-600"
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
              {PARTS.map((part) => (
                <span key={part.name}>
                  <span
                    className="absolute size-3 -translate-1/2 rounded-full bg-white shadow-[0_2px_6px_rgb(34_16_79/0.4)] ring-[2.5px] ring-violet-600"
                    style={{
                      left: `${part.point[0]}%`,
                      top: `${part.point[1]}%`,
                    }}
                  />
                  <span
                    dir={locale === "ar" ? "rtl" : undefined}
                    className="absolute flex -translate-1/2 items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs leading-none font-semibold whitespace-nowrap text-ink shadow-[0_10px_20px_-10px_rgb(34_16_79/0.4)] ring-1 ring-line sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm"
                    style={{ left: `${part.tag[0]}%`, top: `${part.tag[1]}%` }}
                  >
                    <bdi dir="ltr" className="tabular text-violet-600">
                      {part.count}
                    </bdi>
                    {t(part.name)}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
