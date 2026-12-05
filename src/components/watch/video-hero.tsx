"use client";

import { SignalVideo } from "./signal-video";
import { useTick } from "./video";
import { type Locale, translator } from "@/lib/i18n";

/** The headline names one appliance at a time. */
const WORDS = [
  "walk-in chiller",
  "hot-hold",
  "main fridge",
  "freezer",
  "prep fridge",
];

export function VideoHero({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  const tick = useTick(2800);
  const word = WORDS[tick % WORDS.length];

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[max(38rem,100svh)] flex-col overflow-hidden bg-violet-950 text-white"
    >
      <SignalVideo
        name="kitchen-hero"
        eager
        // Phones get a portrait cut centred where the tall framing looks (`focus.tall`).
        phone
        focus={{ wide: 0.45, tall: 0.38 }}
        className="absolute inset-0 -z-10"
        // The kitchen on its own: no sensor rings or labels over it.
        signals={[]}
      >
        {/* Shade along the top, for the bar and the headline, and on the right, where the headline sits. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(23_10_59/0.85),rgb(23_10_59/0.35)_45%,rgb(23_10_59/0.1)_70%,rgb(23_10_59/0.6))]"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(to_left,rgb(23_10_59/0.75),transparent_55%)] md:block"
        />
      </SignalVideo>

      {/* The headline near the top, in the right half (not against the edge); the kitchen fills the rest. */}
      <div className="mx-auto w-full max-w-6xl px-4 pt-28 sm:px-6 md:pt-36">
        <div className="md:ml-auto md:w-[min(34rem,54%)]">
          <h1 className="text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
            <span className="sr-only">
              {t(
                "Watching every fridge, freezer and hot-hold in your kitchen, at 3am.",
              )}
            </span>
            <span aria-hidden className="block">
              {t("Watching your")}
            </span>
            <span aria-hidden className="block whitespace-nowrap text-mint-400">
              <span
                key={word}
                className="inline-block animate-in fade-in slide-in-from-bottom-2 duration-500"
              >
                {t(word)}
              </span>
              {t(",")}
            </span>
            <span aria-hidden className="block">
              {t("at 3am.")}
            </span>
          </h1>
        </div>
      </div>

      {/* Scroll cue: a long thin arrow at the bottom centre, drifting down a little. */}
      <a
        href="#automatic"
        aria-label={t("Scroll to the next section")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 overflow-hidden rounded-full bg-violet-600 px-4 py-4 text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.5)] transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-8"
      >
        <svg
          viewBox="0 0 16 80"
          className="h-20 w-5 animate-[scroll-cue_4s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:animate-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M8 2v74" />
          <path d="M2 70 8 76l6-6" />
        </svg>
      </a>
    </section>
  );
}
