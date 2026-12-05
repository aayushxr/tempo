"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { LanguageMenu } from "./contact";
import { openDemo } from "./demo-dialog";
import { type Locale, translator } from "@/lib/i18n";

/**
 * The logo and "Book a demo", fixed to the top of the window. Over the hero it sits on nothing;
 * once the hero has scrolled away it gets a dark bar behind it, so it stays
 * readable over the light sections.
 */
export function TopBar({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero");
      // Solid a little before the hero's end, so the arrow button at its foot passes under the bar, not through it.
      setSolid(window.scrollY > (hero ? hero.offsetHeight - 240 : 0));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      data-solid={solid}
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-300 data-[solid=true]:bg-violet-950"
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 transition-[height] duration-300 in-data-[solid=true]:h-14 sm:px-6">
        <a
          href="#"
          aria-label={t("natour, back to top")}
          className="-my-2.5 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src="/brand/natour-logo-reverse.svg"
            alt="natour"
            width={104}
            height={24}
            priority
            className="h-6 w-[104px]"
          />
        </a>
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="#demo"
            onClick={openDemo}
            className="inline-flex h-11 items-center rounded-[var(--radius-button)] bg-violet-600 px-4 text-[15px] sm:h-10 font-semibold whitespace-nowrap text-white shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] ring-1 ring-white/15 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("Book a demo")}
          </a>
          <LanguageMenu locale={locale} />
        </div>
      </div>
    </header>
  );
}
