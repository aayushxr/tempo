"use client";

import {
  ArrowDownIcon,
  HeadsetIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  WrenchIcon,
} from "lucide-react";

import { type Locale, translator } from "@/lib/i18n";

import { SignalVideo } from "../signal-video";
import { useTick } from "../video";
import { DemoLink } from "./demo-link";
import { buttons, wide } from "./ui";

/** The headline names one appliance at a time. */
const WORDS = [
  "walk-in chiller",
  "hot-hold",
  "main fridge",
  "freezer",
  "prep fridge",
];

/** Four things an owner wants settled before reading on. Each is said again, in full, further down the page. */
const FACTS = [
  {
    icon: ShieldCheckIcon,
    title: "Recognised by MOPH",
    note: "as a valid temperature record",
  },
  {
    icon: WrenchIcon,
    title: "Free installation",
    note: "nothing wired into your equipment",
  },
  {
    icon: RefreshCwIcon,
    title: "A reading every 5 minutes",
    note: "from every unit, day and night",
  },
  {
    icon: HeadsetIcon,
    title: "24/7 customer support",
    note: "included in every package",
  },
];

/**
 * The kitchen at night, edge to edge. The clip is not mirrored for Arabic (the chef stays on the left), so the
 * words sit in the right half in both languages; on a phone they sit at the top, over the shaded part of the clip.
 * Along the bottom, on glass, the four facts.
 */
export function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  const tick = useTick(2800);
  const word = WORDS[tick % WORDS.length];

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[clamp(40rem,100svh,68rem)] flex-col overflow-hidden bg-violet-950 text-white"
    >
      <SignalVideo
        name="kitchen-hero"
        // Phones get a portrait cut centred where the tall framing looks (`focus.tall`).
        phone
        focus={{ wide: 0.45, tall: 0.38 }}
        className="absolute inset-0 -z-10"
        // The kitchen on its own: no sensor rings or labels over it.
        signals={[]}
      >
        {/* Shade along the top, for the bar and (on a phone) the words, and along the bottom, for the facts. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(23_10_59/0.92),rgb(23_10_59/0.74)_38%,rgb(23_10_59/0.15)_60%,rgb(23_10_59/0.9))] lg:bg-[linear-gradient(to_bottom,rgb(23_10_59/0.82),rgb(23_10_59/0.3)_30%,rgb(23_10_59/0.12)_55%,rgb(23_10_59/0.86))]"
        />
        {/* Shade on the right, where the words sit from desktop width up. */}
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(to_left,rgb(23_10_59/0.94),rgb(23_10_59/0.88)_30%,rgb(23_10_59/0.55)_46%,transparent_64%)] lg:block"
        />
      </SignalVideo>

      <div
        className={`${wide.wrap} flex flex-1 flex-col gap-8 pt-24 pb-5 sm:pt-28 sm:pb-8 lg:gap-10 lg:pt-28 lg:pb-9`}
      >
        <div className="flex flex-1 items-start lg:items-center">
          {/* Physical margin, not logical: the picture is the same in both languages. */}
          <div className="w-full lg:ml-auto lg:w-[47%] lg:max-w-[43.75rem]">
            <h1 className="text-[clamp(2.5rem,4.85vw,4.9rem)] leading-none font-extrabold tracking-[-0.04em]">
              <span className="sr-only">
                {t(
                  "Watching every fridge, freezer and hot-hold in your kitchen, at 3am.",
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
                  className="inline-block animate-in duration-500 fade-in slide-in-from-bottom-2"
                >
                  {t(word)}
                </span>
                {t(",")}
              </span>
              <span aria-hidden className="block">
                {t("at 3am.")}
              </span>
            </h1>
            <p className="mt-5 max-w-[34em] text-[1.0625rem] leading-relaxed font-medium text-pretty text-white/85 sm:mt-6 sm:text-lg xl:text-xl">
              {t(
                "Wireless sensors in every fridge, freezer and hot-hold. An alert the minute one goes out of range, and a signed temperature log ready for MOPH.",
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              <DemoLink>{t("Book a demo")}</DemoLink>
              <a href="#how" className={buttons.glass}>
                {t("See how it works")}
                <ArrowDownIcon aria-hidden className="size-4" strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>

        {/* The facts, on dark glass with a light top edge. Two by two below desktop width. Where a cell is narrow
            (a phone, or four across on a small laptop) only the headlines show. */}
        <ul
          // The round WhatsApp button would sit on the last fact, so it waits until this strip has scrolled away.
          data-whatsapp-clear
          className="grid grid-cols-2 overflow-hidden rounded-[1.375rem] bg-[rgb(23_10_59/0.5)] shadow-[inset_0_1px_0_rgb(255_255_255/0.2),inset_0_0_0_1px_rgb(255_255_255/0.1),0_30px_60px_-30px_rgb(0_0_0/0.7)] backdrop-blur-xl backdrop-saturate-150 lg:grid-cols-4 [@media(prefers-reduced-transparency:reduce)]:bg-[rgb(23_10_59)]">
          {FACTS.map((fact, i) => (
            <li
              key={fact.title}
              className={`flex items-center gap-3 px-4 py-3.5 sm:gap-3.5 sm:px-6 sm:py-5 ${
                // Hairlines between the cells: across the middle on a phone, between columns on desktop.
                i > 1 ? "max-lg:border-t max-lg:border-white/10" : ""
              } ${i % 2 ? "max-lg:border-s max-lg:border-white/10" : ""} ${i ? "lg:border-s lg:border-white/10" : ""}`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-violet-200 sm:size-10">
                <fact.icon aria-hidden className="size-[1.125rem] sm:size-5" strokeWidth={2} />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] leading-tight font-bold sm:text-[15px]">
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
    </section>
  );
}
