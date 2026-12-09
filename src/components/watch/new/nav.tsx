"use client";

import { PhoneIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { type Locale, localePath, translator } from "@/lib/i18n";
import { PHONE, PHONE_HREF } from "@/lib/site";

import { DemoLink } from "./demo-link";
import { SECTIONS, wide } from "./ui";

/** Where the bar is: at the very top of the page, over the hero while it scrolls, or past it. */
type State = "top" | "over" | "past";

const link =
  "rounded-lg px-3.5 py-2 text-[15px] font-semibold opacity-90 transition-[background-color,opacity] hover:bg-white/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 group-data-[state=past]:hover:bg-violet-50";

/**
 * The bar fixed to the top of the window. At the top of the page it sits on nothing; while the hero scrolls
 * under it, it is dark glass; past the hero it is light glass with dark text, so the page shows through it.
 * `home` is the address of this page in English, so the language link leads to the same page.
 */
export function Nav({
  locale = "en",
  home = "/",
}: {
  locale?: Locale;
  home?: string;
}) {
  const t = translator(locale);
  const [state, setState] = useState<State>("top");

  useEffect(() => {
    // Where the hero ends, measured only when its size changes, so scrolling reads no layout.
    const hero = document.getElementById("hero");
    let end = 0;
    const update = () => {
      setState(
        window.scrollY > end ? "past" : window.scrollY > 24 ? "over" : "top",
      );
    };
    const measure = () => {
      end = hero ? hero.offsetHeight - 96 : 0;
      update();
    };
    measure();
    const sized = new ResizeObserver(measure);
    if (hero) sized.observe(hero);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      sized.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  const other = locale === "ar" ? "en" : "ar";

  return (
    <header
      data-state={state}
      className="group fixed inset-x-0 top-0 z-40 text-white transition-[background-color,color,box-shadow] duration-300 data-[state=over]:bg-violet-950/60 data-[state=over]:shadow-[0_1px_0_rgb(255_255_255/0.08)] data-[state=over]:backdrop-blur-xl data-[state=over]:backdrop-saturate-150 data-[state=past]:bg-white/80 data-[state=past]:text-ink data-[state=past]:shadow-[0_1px_0_rgb(22_17_43/0.08)] data-[state=past]:backdrop-blur-xl data-[state=past]:backdrop-saturate-150 [@media(prefers-reduced-transparency:reduce)]:data-[state=over]:bg-violet-950 [@media(prefers-reduced-transparency:reduce)]:data-[state=past]:bg-paper"
    >
      <div
        className={`${wide.wrap} flex h-[4.75rem] items-center gap-4 transition-[height] duration-300 group-data-[state=over]:h-16 group-data-[state=past]:h-16 lg:gap-8`}
      >
        <a
          href="#"
          aria-label={t("natour, back to top")}
          className="-my-2.5 shrink-0 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
        >
          <Image
            src="/brand/natour-logo-reverse.svg"
            alt="natour"
            width={104}
            height={24}
            priority
            className="h-6 w-[104px] group-data-[state=past]:hidden"
          />
          <Image
            src="/brand/natour-logo.svg"
            alt="natour"
            width={104}
            height={24}
            className="hidden h-6 w-[104px] group-data-[state=past]:block"
          />
        </a>

        <nav aria-label={t("Sections")} className="hidden gap-1 lg:flex">
          {SECTIONS.map((section) => (
            <a key={section.href} href={section.href} className={link}>
              {t(section.label)}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1 sm:gap-2">
          <a
            href={PHONE_HREF}
            className={`${link} tabular hidden items-center gap-2 xl:inline-flex`}
          >
            <PhoneIcon aria-hidden className="size-4" strokeWidth={2.25} />
            <bdi dir="ltr">{PHONE}</bdi>
          </a>
          {/* A plain link: each language has its own page, so the switch is a normal page load. On a phone the
              Arabic page says "EN": the longer Arabic demo button leaves no room for the full word. */}
          <a
            href={localePath(other, home)}
            lang={other}
            aria-label={other === "ar" ? undefined : "English"}
            className={`${link} inline-flex min-h-11 items-center ${other === "ar" ? "font-arabic" : ""}`}
          >
            {other === "ar" ? (
              "العربية"
            ) : (
              <>
                <span className="sm:hidden">EN</span>
                <span className="max-sm:hidden">English</span>
              </>
            )}
          </a>
          <DemoLink className="ms-1 inline-flex h-11 items-center rounded-[var(--radius-button)] bg-violet-600 px-3.5 text-[14.5px] font-semibold whitespace-nowrap text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_20px_-8px_rgb(102_52_238/0.7)] transition-[background-color,scale] duration-200 hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 active:scale-[0.97] sm:h-10.5 sm:px-4 sm:text-[15px]">
            {t("Book a demo")}
          </DemoLink>
        </div>
      </div>
    </header>
  );
}
