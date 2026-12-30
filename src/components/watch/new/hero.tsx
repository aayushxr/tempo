import Image from "next/image";

import { type Locale, translator } from "@/lib/i18n";

import { FilmLink } from "../film-dialog";
import { DemoLink } from "./demo-link";
import { DohaTime } from "./doha-time";
import { HeroFilm } from "./hero-film";
import { wide } from "./ui";

/**
 * A real kitchen, filmed, with the name standing behind the chef; then a dark band in the colour of the kitchen's own
 * counter with what natour does and one button.
 *
 * The kitchen, the name and the cut-out chef are three layers on one stage (`.hero-stage` in globals.css), placed in
 * the photo's own coordinates, so they stay lined up at any size. As the page scrolls the name sinks behind him.
 * They start as a still photo and its cut-out; `HeroFilm` lays the moving ones over them. The picture is not mirrored
 * for Arabic, so the stage is always left to right.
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
              src="/photos/hero-film-still.jpg"
              alt={t("A chef cooking in a restaurant kitchen.")}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 240vw, (max-width: 1024px) 165vw, 110vw"
            />
            <HeroFilm>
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
                src="/photos/hero-film-chef.webp"
                alt=""
                width={420}
                height={560}
                loading="eager"
                sizes="(max-width: 640px) 60vw, 28vw"
                className="hero-chef"
              />
            </HeroFilm>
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

      <div className={`${wide.wrap} pt-6 pb-7 sm:pt-8 sm:pb-9`}>
        {/* Across the whole width: from laptops up, one line for each sentence. */}
        <h1 className="text-[1.625rem] leading-[1.18] font-extrabold tracking-[-0.025em] text-balance sm:text-[1.875rem] lg:text-[clamp(1.5rem,2.42vw,2.375rem)]">
          <span className="sm:block">
            {t("Fridge and freezer temperatures checked every 5\u00a0minutes, even at\u00a03am.")}
          </span>{" "}
          <span className="sm:block">
            {t("The inspection log fills itself in.")}
          </span>
        </h1>
        <div className="mt-5 flex flex-col items-start gap-x-6 gap-y-2 sm:mt-6 sm:flex-row sm:items-center">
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
    </section>
  );
}
