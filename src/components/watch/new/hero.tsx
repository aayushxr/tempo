import Image from "next/image";

import { type Locale, translator } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { FilmLink } from "../film-dialog";
import { DemoLink } from "./demo-link";
import { HeroFilm } from "./hero-film";
import { buttons, wide } from "./ui";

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
              src="/photos/hero-film-still-2.jpg"
              alt={t("A chef cooking in a restaurant kitchen.")}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 240vw, (max-width: 1024px) 165vw, 110vw"
            />
            <HeroFilm>
              <Image
                src="/photos/hero-film-chef-2.webp"
                alt=""
                width={860}
                height={446}
                loading="eager"
                sizes="(max-width: 640px) 120vw, (max-width: 1024px) 82vw, 55vw"
                className="hero-chef hero-part"
              />
            </HeroFilm>
          </div>
        </div>
      </div>

      {/* The room under it on phones keeps the WhatsApp button off the two links. */}
      <div className={`${wide.wrap} pt-6 pb-19 sm:pt-8 sm:pb-9`}>
        {/* Across the whole width: from laptops up, one line for each sentence. */}
        <h1 className="text-[1.625rem] leading-[1.18] font-extrabold tracking-[-0.025em] text-balance sm:text-[1.875rem] lg:text-[clamp(1.5rem,2.42vw,2.375rem)]">
          <span className="sm:block">
            {t("Fridge and freezer temperatures checked every 5\u00a0minutes, even at\u00a03am.")}
          </span>{" "}
          <span className="sm:block">
            {t("The inspection log fills itself in.")}
          </span>
        </h1>
        {/* Side by side on every phone from 360px up, so both are a little smaller there. */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-6 sm:gap-x-6">
          <DemoLink className={cn(buttons.primary, "max-sm:px-4 max-sm:text-[15px]")}>
            {t("Book a demo")}
          </DemoLink>
          {/* The product film, in a pop-up over the page: a plain link, so there is one button to press. */}
          <FilmLink
            label={t("natour, how it works: a short film with captions in English.")}
            close={t("Close")}
            className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-semibold whitespace-nowrap text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-2 sm:text-[15px]"
          >
            {t("Watch how it works")}
          </FilmLink>
        </div>
      </div>
    </section>
  );
}
