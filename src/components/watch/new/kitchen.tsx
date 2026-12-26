import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

import { type Locale, translator } from "@/lib/i18n";

import { FilmPlayer } from "../film-player";
import { KitchenSensors } from "../kitchen-sensors";
import { TurningSensor } from "../turning-sensor";
import { Wordmark } from "../ui";
import { wide } from "./ui";

const CARD =
  "group flex gap-4 rounded-[var(--radius-card)] bg-paper p-4 shadow-[0_18px_36px_-24px_rgb(34_16_79/0.35)] ring-1 ring-line xl:flex-col xl:gap-3.5 xl:p-5";
const SHOT =
  "grid size-20 shrink-0 place-items-center overflow-hidden rounded-[0.875rem] bg-linear-to-b from-violet-50 to-violet-100 xl:h-28 xl:w-full";

/**
 * The answer to manual logs: the whole kitchen, a sensor in every unit, each one sending its readings.
 * Beside it from 1280px, and under it below that, the two things that get installed.
 */
export function Kitchen({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="scroll-mt-16 bg-surface"
    >
      <div className={`${wide.wrap} ${wide.section} lg:pb-24`}>
        <div className="grid gap-x-5 gap-y-5 xl:grid-cols-12 xl:items-end">
          <h2 id="how-title" className={`${wide.title} xl:col-span-7`}>
            {t("Most kitchens still log temperatures by hand.")}{" "}
            {/* On its own line, flush with the far edge, so the answer stands apart from the problem. */}
            <span className="mt-2 block text-end text-violet-600 sm:mt-3">
              <Wordmark /> {t("does it for you.")}
            </span>
          </h2>
          <p className={`${wide.lead} max-w-[38em] xl:col-span-4 xl:col-start-9 xl:pb-1.5`}>
            {t(
              "We put a wireless sensor inside each fridge and freezer. Nothing is wired into your equipment.",
            )}
          </p>
        </div>

        <div className="mt-8 grid gap-x-5 gap-y-6 lg:mt-11 xl:grid-cols-12 xl:items-center">
          {/* The kitchen, still; only the sensors and their live labels move. On a phone it runs edge to edge. */}
          <figure className="max-sm:-mx-5 xl:col-span-9 xl:-ms-[2%]">
            <KitchenSensors locale={locale} markers />
          </figure>

          <aside className="grid gap-3.5 sm:grid-cols-2 xl:col-span-3 xl:grid-cols-1">
            <div className={CARD}>
              <span className={SHOT}>
                <span className="grid xl:scale-[1.35]">
                  <TurningSensor
                    label={t("A small round white natour sensor.")}
                  />
                </span>
              </span>
              <div>
                <h3 className="text-[17px] leading-tight font-bold tracking-[-0.01em]">
                  {t("Wireless sensor")}
                </h3>
                <p className="mt-1 text-[14.5px] leading-normal text-ink-muted">
                  {t(
                    "Fits in any fridge or freezer and checks the temperature every 5 minutes.",
                  )}
                </p>
              </div>
            </div>
            <div className={CARD}>
              <span className={SHOT}>
                <Image
                  src="/photos/base-station-unit.webp"
                  alt={t("A white natour base station with a short antenna.")}
                  width={620}
                  height={440}
                  sizes="160px"
                  className="h-16 w-auto object-contain drop-shadow-[0_8px_10px_rgb(34_16_79/0.22)] xl:h-[5.75rem]"
                />
              </span>
              <div>
                <h3 className="text-[17px] leading-tight font-bold tracking-[-0.01em]">
                  {t("Base station")}
                </h3>
                <p className="mt-1 text-[14.5px] leading-normal text-ink-muted">
                  {t(
                    "Sends real-time readings from every sensor to your dashboard.",
                  )}
                </p>
              </div>
            </div>
            <a
              href="#pricing"
              className="mt-1.5 ms-4 inline-flex items-center gap-1.5 justify-self-start rounded px-1 lg:-me-1 lg:ms-0 lg:justify-self-end py-2.5 text-[14.5px] font-semibold text-violet-700 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:col-span-2 xl:col-span-1"
            >
              {t("See what’s in the package")}
              <ArrowRightIcon
                aria-hidden
                className="size-4 rtl:rotate-180"
                strokeWidth={2.5}
              />
            </a>
          </aside>
        </div>

        {/* The film: the words set the tile's height on a desktop, and the film sits in the far column. */}
        <article
          className={`${wide.tile} ${wide.dark} mt-10 grid items-center gap-x-10 gap-y-7 p-6 sm:p-10 lg:mt-14 lg:grid-cols-2 lg:p-12 xl:px-20`}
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
            className="w-full max-w-[21rem] justify-self-center lg:max-w-[23rem] lg:justify-self-end"
          />
        </article>
      </div>
    </section>
  );
}
