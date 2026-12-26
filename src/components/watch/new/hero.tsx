"use client";

import {
  ActivityIcon,
  HeadsetIcon,
  ShieldCheckIcon,
  WrenchIcon,
} from "lucide-react";

import { preload } from "react-dom";

import { type Locale, translator } from "@/lib/i18n";

import { FilmLink } from "../film-dialog";
import { SignalVideo } from "../signal-video";
import { useTick } from "../video";
import { DemoLink } from "./demo-link";
import { buttons, wide } from "./ui";

/** The headline names one appliance at a time. */
const WORDS = ["walk-in chiller", "main fridge", "freezer", "prep fridge"];

/** Four things an owner wants settled before reading on. Each is said again, in full, further down the page. */
const FACTS = [
  {
    icon: ShieldCheckIcon,
    title: "Food Safety Authority compliant",
    note: "audited logs ready for inspection",
  },
  {
    icon: ActivityIcon,
    title: "Real-time monitoring",
    note: "from every unit, day and night",
  },
  {
    icon: WrenchIcon,
    title: "Easy installation",
    note: "nothing wired into your equipment",
  },
  {
    icon: HeadsetIcon,
    title: "24/7 support",
    note: "included in every package",
  },
];

/**
 * The kitchen at night, edge to edge. The clip is not mirrored for Arabic (the chef stays on the left), so the
 * words sit in the right half in both languages; on a phone they sit at the top, over the shaded part of the clip.
 * Along the bottom, on glass, the four facts. It fills the screen at any size, so the next section never shows
 * on arrival (only very short screens, under 40rem, scroll to reach the facts).
 */
export function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  // The clip's still frame is the first large picture on the page: ask for it straight away, not when the video
  // element gets round to it.
  preload("/video/kitchen-hero.webp", { as: "image", fetchPriority: "high" });
  const tick = useTick(2800);
  const word = WORDS[tick % WORDS.length];

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[max(40rem,100svh)] flex-col overflow-hidden bg-violet-950 text-white"
    >
      <div
        className={`${wide.wrap} flex flex-1 flex-col gap-8 pt-24 pb-5 sm:pt-28 sm:pb-8 lg:gap-10 lg:pt-28 lg:pb-9`}
      >
        <div className="flex items-start lg:flex-1 lg:items-center">
          {/* Physical margin, not logical: the picture is the same in both languages. */}
          <div className="w-full lg:ml-auto lg:w-[47%] lg:max-w-[43.75rem]">
            <h1 className="text-[clamp(2.5rem,4.85vw,4.9rem)] leading-none font-extrabold tracking-[-0.04em]">
              <span className="sr-only">
                {t(
                  "Watching every fridge and freezer in your kitchen, at 3am.",
                )}
              </span>
              <span aria-hidden className="block">
                {t("Watching your")}
              </span>
              <span
                aria-hidden
                className="block whitespace-nowrap text-mint-400"
              >
                <span
                  key={word}
                  className="inline-block animate-in duration-500 fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
                >
                  {t(word)}
                </span>
                {t(",")}
              </span>
              <span aria-hidden className="block">
                {t("at 3am.")}
              </span>
            </h1>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              <DemoLink>{t("Book a demo")}</DemoLink>
              {/* The product film, in a pop-up over the page. */}
              <FilmLink
                label={t("natour, how it works: a 42-second film with captions in English.")}
                close={t("Close")}
                className={buttons.glass}
              >
                {t("Watch how it works")}
              </FilmLink>
            </div>
          </div>
        </div>

        {/* Below desktop width this box holds the clip (see above); from desktop the clip fills the hero. */}
        <div className="flex flex-col justify-end max-lg:relative max-lg:flex-1">
          <SignalVideo
            name="kitchen-hero"
            // Phones get a portrait cut centred where the tall framing looks (`focus.tall`).
            phone
            focus={{ wide: 0.45, tall: 0.38 }}
            // From desktop width it fills the hero behind the words. Below that it starts under the buttons (this
            // box begins there) and runs to the hero's foot, so the chef's face is never behind the headline.
            className="absolute -z-10 max-lg:-top-8 max-lg:-bottom-5 max-lg:left-1/2 max-lg:w-screen max-lg:-translate-x-1/2 sm:max-lg:-bottom-8 lg:inset-0"
            // The kitchen on its own: no sensor rings or labels over it.
            signals={[]}
          >
            {/* Below desktop: a fade from the plain violet above into the clip, and shade at the foot for the facts.
                From desktop: shade along the top for the bar, and along the bottom for the facts. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(34_16_79),rgb(34_16_79/0.3)_20%,rgb(23_10_59/0.1)_50%,rgb(23_10_59/0.9))] lg:bg-[linear-gradient(to_bottom,rgb(23_10_59/0.82),rgb(23_10_59/0.3)_30%,rgb(23_10_59/0.12)_55%,rgb(23_10_59/0.86))]"
            />
            {/* Shade on the right, where the words sit from desktop width up. */}
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-[linear-gradient(to_left,rgb(23_10_59/0.94),rgb(23_10_59/0.88)_30%,rgb(23_10_59/0.55)_46%,transparent_64%)] lg:block"
            />
          </SignalVideo>
          {/* The facts, on dark glass with a light top edge. Two by two below desktop width. Where a cell is narrow
            (a phone, or four across on a small laptop) only the headlines show. */}
          <ul
            // The round WhatsApp button would sit on the last fact, so it waits until this strip has scrolled away.
            data-whatsapp-clear
            className="grid grid-cols-2 overflow-hidden rounded-[1.375rem] bg-[rgb(23_10_59/0.5)] shadow-[inset_0_1px_0_rgb(255_255_255/0.2),inset_0_0_0_1px_rgb(255_255_255/0.1),0_30px_60px_-30px_rgb(0_0_0/0.7)] backdrop-blur-xl backdrop-saturate-150 lg:grid-cols-4 [@media(prefers-reduced-transparency:reduce)]:bg-[rgb(23_10_59)]"
          >
            {FACTS.map((fact, i) => (
              <li
                key={fact.title}
                className={`flex items-center gap-2.5 px-3 py-3.5 sm:gap-3.5 sm:px-6 sm:py-5 ${
                  // Hairlines between the cells: across the middle on a phone, between columns on desktop.
                  i > 1 ? "max-lg:border-t max-lg:border-white/10" : ""
                } ${i % 2 ? "max-lg:border-s max-lg:border-white/10" : ""} ${i ? "lg:border-s lg:border-white/10" : ""}`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-violet-200 sm:size-10">
                  <fact.icon
                    aria-hidden
                    className="size-[1.125rem] sm:size-5"
                    strokeWidth={2}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] leading-tight font-bold text-balance sm:text-[15px]">
                    {t(fact.title)}
                  </span>
                  <span className="mt-0.5 hidden text-[13.5px] leading-snug text-white/70 sm:max-lg:block xl:block">
                    {t(fact.note)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
