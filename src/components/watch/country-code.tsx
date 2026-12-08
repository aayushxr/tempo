"use client";

import { ChevronDownIcon, SearchIcon } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { type Locale, translator } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { COUNTRIES, type Country } from "./countries";

const QATAR = COUNTRIES.find((c) => c.iso === "qa")!;

function Flag({ iso, className }: { iso: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny local SVGs; next/image adds nothing here
    <img
      src={`/flags/${iso}.svg?v=2` /* v2: Qatar recentred on its serrated edge, 9 Dec 2026 */}
      alt=""
      loading="lazy"
      className={cn("shrink-0 rounded-full object-cover ring-1 ring-black/10", className)}
    />
  );
}

/**
 * The dialling-code picker beside the mobile number: a round flag and the code, opening a searchable
 * list of every country. Qatar is the default. The form gets the code (without the plus) as `name`.
 */
export function CountryCode({
  name,
  defaultValue,
  label,
  bare,
  locale = "en",
}: {
  name: string;
  defaultValue?: string;
  label: string;
  /** Country names and the search box follow the page's language; the box itself stays left to right. */
  locale?: Locale;
  /** No border of its own: it sits inside a box shared with the number. */
  bare?: boolean;
}) {
  const uid = useId();
  const t = translator(locale);
  // Arabic country names come from the browser's own list (Intl), so every country has its proper name.
  const regions = useMemo(
    () => (locale === "ar" ? new Intl.DisplayNames(["ar"], { type: "region" }) : null),
    [locale],
  );
  const nameOf = (c: Country) => {
    try {
      return regions?.of(c.iso.toUpperCase()) ?? c.name;
    } catch {
      return c.name;
    }
  };
  const [country, setCountry] = useState<Country>(
    () => (defaultValue && defaultValue !== QATAR.code && COUNTRIES.find((c) => c.code === defaultValue)) || QATAR,
  );
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || nameOf(c).includes(q) || c.code.startsWith(q),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, regions]);

  function show() {
    setQuery("");
    setActive(Math.max(0, COUNTRIES.indexOf(country)));
    setOpen(true);
  }
  function hide(refocus = true) {
    setOpen(false);
    if (refocus) button.current?.focus();
  }
  function pick(c: Country) {
    setCountry(c);
    hide();
  }

  // On opening: focus the search box and bring the chosen country into view.
  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    list.current?.querySelector<HTMLElement>("[aria-selected=true]")?.scrollIntoView({ block: "center" });
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) hide(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  // Keep the keyboard-highlighted row in view.
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      // Close the list, not the pop-up it sits in.
      event.preventDefault();
      event.stopPropagation();
      hide();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, matches.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (matches[active]) pick(matches[active]);
    } else if (event.key === "Tab") {
      hide(false);
    }
  }

  return (
    <div ref={root} className="relative shrink-0">
      <input type="hidden" name={name} value={country.code} />
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${nameOf(country)} +${country.code}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? hide() : show())}
        onKeyDown={(event) => {
          if (!open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
            event.preventDefault();
            show();
          }
        }}
        className={cn(
          "tabular flex items-center gap-2 pr-2.5 pl-3 text-base text-ink transition-colors",
          bare
            ? "h-[3rem] rounded-l-lg focus-visible:bg-violet-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-600"
            : "h-12 rounded-lg border border-line bg-paper hover:border-ink/25 focus-visible:border-violet-600 focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-violet-600/20",
          open && (bare ? "bg-violet-50" : "border-violet-600"),
        )}
      >
        <Flag iso={country.iso} className="size-5" />+{country.code}
        <ChevronDownIcon
          aria-hidden
          className={cn("size-4 text-ink-muted transition-transform", open && "rotate-180")}
          strokeWidth={2.25}
        />
      </button>

      {open && (
        <div
          onKeyDown={onKeyDown}
          className="absolute top-full left-0 z-20 mt-1.5 w-[min(20rem,calc(100vw-4rem))] overflow-hidden rounded-xl border border-line bg-paper shadow-[0_20px_50px_-20px_rgb(20_10_40/0.35)]"
        >
          <div className="border-b border-line bg-surface p-2.5">
            <div className="relative">
              <SearchIcon
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-subtle"
                strokeWidth={2.25}
              />
              <input
                ref={search}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                placeholder={t("Search countries…")}
                aria-label={t("Search countries")}
                dir="auto"
                role="combobox"
                aria-expanded
                aria-controls={`${uid}-list`}
                aria-activedescendant={matches[active] ? `${uid}-${matches[active].iso}` : undefined}
                autoComplete="off"
                className="h-10 w-full rounded-lg border-2 border-violet-500 bg-paper pr-3 pl-9 text-[15px] text-ink outline-none placeholder:text-ink-subtle"
              />
            </div>
          </div>
          <ul ref={list} id={`${uid}-list`} role="listbox" aria-label={label} className="max-h-64 overflow-y-auto overscroll-contain py-1">
            {matches.map((c, i) => (
              <li
                key={c.iso}
                id={`${uid}-${c.iso}`}
                role="option"
                aria-selected={c.iso === country.iso}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(c)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 px-3.5 py-2.5",
                  i === active && "bg-surface",
                  c.iso === country.iso && "bg-violet-50",
                )}
              >
                <Flag iso={c.iso} className="size-7" />
                <span className="min-w-0 leading-tight">
                  <span dir="auto" className="block truncate text-[15px] font-semibold text-ink">{nameOf(c)}</span>
                  <span className="tabular text-sm text-ink-muted">+{c.code}</span>
                </span>
              </li>
            ))}
            {matches.length === 0 && (
              <li dir="auto" className="px-3.5 py-4 text-sm text-ink-muted">
                {t("No country matches")} {locale === "ar" ? "«" : "“"}
                <bdi>{query}</bdi>
                {locale === "ar" ? "»" : "”"}.
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
