"use client";

import { track } from "@vercel/analytics";
import { CheckIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { whatsappUrl } from "@/lib/site";
import { type Locale, translator, localePath } from "@/lib/i18n";

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/** Opens WhatsApp with a message to the team already typed. Logs the click in analytics. */
export function WhatsAppLink({
  className,
  children,
  label,
  hidden,
  locale = "en",
}: {
  className?: string;
  children: React.ReactNode;
  label?: string;
  /** Out of sight for now: not reachable by keyboard or screen reader either. */
  hidden?: boolean;
  locale?: Locale;
}) {
  return (
    <a
      href={whatsappUrl(locale)}
      target="_blank"
      rel="noopener"
      aria-label={label}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      onClick={() => track("WhatsApp click")}
      className={className}
    >
      {children}
    </a>
  );
}

/** The round WhatsApp button that stays in the bottom corner. */
export function WhatsAppButton({ locale = "en" }: { locale?: Locale }) {
  // It steps aside while the demo panel is on screen, so it never sits on the form, and while anything marked
  // `data-whatsapp-clear` shows (a strip of content that runs into its corner).
  const [away, setAway] = useState(false);
  useEffect(() => {
    const panel = document.getElementById("demo");
    // `data-whatsapp-clear="sm"` only counts from tablet width (640px) up.
    const phone = window.matchMedia("(max-width: 639px)").matches;
    const marked = [
      ...document.querySelectorAll<HTMLElement>("[data-whatsapp-clear]"),
    ].filter((el) => !(phone && el.dataset.whatsappClear === "sm"));
    if (!panel && !marked.length) return;
    const showing = new Set<Element>();
    const update = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) showing.add(entry.target);
        else showing.delete(entry.target);
      }
      setAway(showing.size > 0);
    };
    const forPanel = new IntersectionObserver(update, {
      rootMargin: "0px 0px -20% 0px",
    });
    if (panel) forPanel.observe(panel);
    const forMarked = new IntersectionObserver(update);
    marked.forEach((el) => forMarked.observe(el));
    return () => {
      forPanel.disconnect();
      forMarked.disconnect();
    };
  }, []);
  return (
    <WhatsAppLink
      label={translator(locale)("Message us on WhatsApp")}
      hidden={away}
      locale={locale}
      className={`fixed end-4 bottom-4 z-30 grid size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-[scale,opacity,translate] duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:end-6 sm:bottom-6 sm:size-14 ${away ? "pointer-events-none translate-y-4 opacity-0" : ""}`}
    >
      <WhatsAppGlyph className="size-6 sm:size-7" />
    </WhatsAppLink>
  );
}

const flag = "size-full object-cover";

/**
 * Language picker in the top bar: the Qatari flag, opening a short list.
 * English is the only version for now; Arabic is listed as coming soon.
 */
export function LanguageMenu({ locale = "en" }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={translator(locale)("Language")}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className="grid size-11 place-items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-10"
      >
        <span className="block h-6 w-9 overflow-hidden rounded-[3px] ring-1 ring-white/30 transition-shadow hover:ring-white/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/flags/qa-wide.svg" alt="" className={flag} />
        </span>
      </button>
      {open && (
        <div
          role="menu"
          className="absolute end-0 top-full mt-2 w-48 overflow-hidden rounded-xl bg-paper p-1.5 text-[15px] text-ink shadow-[0_20px_50px_-15px_rgb(0_0_0/0.5)]"
        >
          {(
            [
              { code: "en", name: "English", flag: "/flags/gb-wide.svg" },
              { code: "ar", name: "العربية", flag: "/flags/qa-wide.svg" },
            ] as const
          ).map((language) => (
            // A plain link: each language has its own page, so the switch is a normal page load.
            <a
              key={language.code}
              href={localePath(language.code, "/")}
              role="menuitemradio"
              aria-checked={language.code === locale}
              lang={language.code}
              className="flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 font-semibold hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet-600"
            >
              <span className="h-4 w-6 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={language.flag} alt="" className={flag} />
              </span>
              {language.name}
              {language.code === locale && (
                <CheckIcon
                  className="ms-auto size-4 text-violet-600"
                  strokeWidth={3}
                />
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
