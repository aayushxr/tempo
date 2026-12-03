"use client";

import { BellIcon, CheckIcon, DownloadIcon, FileCheckIcon, FileTextIcon, LayoutDashboardIcon, MessageCircleIcon, ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { layout, StatusMark, temp } from "./ui";
import { useAnimation } from "./use-animation";

/**
 * One example day for three units, drawn at five-minute steps so the line is smooth.
 * The bumps are service (doors opening), a delivery, and the freezer's defrost cycles.
 * Eight times in the day a unit climbs past its limit, one unit at a time: the dashboard raises an alert,
 * a WhatsApp message goes out, and the reading comes back down. The first happens
 * within a second of the day starting, so the screen is never quiet for long.
 */
const STEPS = 288;
const bump = (t: number, centre: number, width: number, height: number) => height * Math.exp(-(((t - centre) / width) ** 2));
const edge = (from: number, to: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
};
const service = (t: number) => edge(134, 140, t) * (1 - edge(172, 178, t)) + edge(218, 224, t) * (1 - edge(266, 272, t));

type Unit = {
  id: string;
  name: string;
  reading: (t: number) => number;
  min: number;
  max: number;
  /** The safe range, bottom to top. */
  band: [number, number];
  limit: string;
};

const UNITS: Unit[] = [
  {
    id: "main",
    name: "Main fridge",
    reading: (t) =>
      3.5 + 0.18 * Math.sin(t / 7) + 0.07 * Math.sin(t / 2.3) + service(t) * (0.45 + 0.3 * Math.sin(t / 1.7) ** 2) + bump(t, 48, 6, 2.3) + bump(t, 150, 6, 1.8) + bump(t, 232, 6, 1.9),
    min: 1,
    max: 7.2,
    band: [1, 5],
    limit: "5°C limit",
  },
  {
    id: "walkin",
    name: "Walk-in chiller",
    reading: (t) => 3.1 + 0.12 * Math.sin(t / 11 + 1) + 0.05 * Math.sin(t / 2.9) + bump(t, 12, 5, 2.6) + bump(t, 118, 5, 2.5) + bump(t, 252, 5, 2.4) + service(t) * 0.25,
    min: 1,
    max: 6.5,
    band: [1, 5],
    limit: "5°C limit",
  },
  {
    id: "freezer",
    name: "Freezer",
    reading: (t) => -18.6 + 0.25 * Math.sin(t / 9) + [30, 102, 190, 262].reduce((sum, c) => sum + bump(t, c, 2.6, 2.2), 0) + bump(t, 84, 5, 4.6) + bump(t, 198, 5, 4.2),
    min: -24,
    max: -12.5,
    band: [-22, -15],
    limit: "−15°C limit",
  },
];

const y = (unit: Unit, value: number) => ((unit.max - value) / (unit.max - unit.min)) * 100;
const PATHS = UNITS.map((unit) =>
  Array.from({ length: STEPS + 1 }, (_, t) => `${t ? "L" : "M"}${t},${y(unit, unit.reading(t)).toFixed(2)}`).join(""),
);
const HOURS = ["00:00", "06:00", "12:00", "18:00", "24:00"];
const SWEEP_SECONDS = 26;
const HOLD_SECONDS = 2;

/** Every stretch of the day in which a unit is above its limit, in the order they happen. */
type Alert = { unit: number; from: number; to: number };
const ALERTS: Alert[] = UNITS.flatMap((unit, index) => {
  const found: Alert[] = [];
  for (let t = 0; t <= STEPS; t += 0.25) {
    if (unit.reading(t) <= unit.band[1]) continue;
    const last = found[found.length - 1];
    // A reading that dips back for a moment is still the same alert.
    if (last && t - last.to < 3) last.to = t;
    else found.push({ unit: index, from: t, to: t });
  }
  return found;
}).sort((a, b) => a.from - b.from);
/** How long the "back in range" message stays up after an alert, in steps. */
const RESOLVED_STEPS = 12;

/**
 * The day sweeps past quickly, but slows down through each alert so it can be read.
 * The speed eases in and out of every alert, so the sweep never jerks: the time each
 * step is reached is added up once, and `stepAt` reads the step back from that table.
 */
const SLOW = 0.2; // speed through an alert, as a share of full speed
const EASE = 7; // steps over which the sweep eases down and back up
const FINE = 4; // table entries per step
const pace = (t: number) => {
  let near = 0;
  for (const alert of ALERTS) near = Math.max(near, edge(alert.from - EASE, alert.from, t) * (1 - edge(alert.to, alert.to + EASE, t)));
  return 1 - (1 - SLOW) * near;
};
const REACHED = (() => {
  const times = [0];
  for (let i = 1; i <= STEPS * FINE; i++) times.push(times[i - 1] + 1 / pace((i - 0.5) / FINE));
  const total = times[times.length - 1];
  return times.map((time) => (time / total) * SWEEP_SECONDS);
})();
function stepAt(seconds: number) {
  let low = 0;
  let high = REACHED.length - 1;
  if (seconds >= REACHED[high]) return STEPS;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (REACHED[mid] <= seconds) low = mid;
    else high = mid;
  }
  return (low + (seconds - REACHED[low]) / (REACHED[high] - REACHED[low])) / FINE;
}

const clock = (t: number) => {
  const minutes = Math.round(t / 2) * 10;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
};

const NAV = [
  { label: "Live", icon: LayoutDashboardIcon },
  { label: "Reports", icon: FileTextIcon, active: true },
  { label: "Alerts", icon: BellIcon },
  { label: "Sign-offs", icon: FileCheckIcon },
];

/** What the signed-off log lists: each unit, and the limit it was held to. */
const LOGGED = [
  { name: "Walk-in chiller", limit: "5°C or below" },
  { name: "Main fridge", limit: "5°C or below" },
  { name: "Freezer", limit: "−15°C or below" },
  { name: "Hot-hold", limit: "63°C or above" },
];

export function Reports() {
  const root = useRef<HTMLElement>(null);
  // `?at=14` opens the page 14 seconds into the day's sweep, to check a later moment without waiting for it.
  const at = useRef(0);
  useEffect(() => {
    at.current = Number(new URLSearchParams(window.location.search).get("at")) || 0;
  }, []);
  const time = useRef<HTMLSpanElement>(null);
  const clips = useRef<(SVGRectElement | null)[]>([]);
  const cursors = useRef<(HTMLSpanElement | null)[]>([]);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const readings = useRef<(HTMLSpanElement | null)[]>([]);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const count = useRef<HTMLSpanElement>(null);
  const toast = useRef<HTMLDivElement>(null);
  const toastLead = useRef<HTMLElement>(null);
  const toastBody = useRef<HTMLSpanElement>(null);

  useAnimation(root, ({ seconds, reduced }) => {
    // The day draws itself left to right, rests a moment, then starts again.
    const t = reduced ? STEPS : stepAt(Math.min(SWEEP_SECONDS, (seconds + at.current) % (SWEEP_SECONDS + HOLD_SECONDS)));
    if (time.current) time.current.textContent = clock(t);
    // The alert in progress, or failing that one that has just ended.
    const raised = ALERTS.find((alert) => t >= alert.from && t <= alert.to);
    const resolved = raised ? undefined : ALERTS.find((alert) => t > alert.to && t < alert.to + RESOLVED_STEPS);
    const shown = raised ?? resolved;
    if (toast.current) {
      const state = raised ? "raised" : resolved ? "resolved" : "none";
      if (toast.current.dataset.state !== state) toast.current.dataset.state = state;
      if (shown && toastLead.current && toastBody.current) {
        const unit = UNITS[shown.unit];
        const lead = raised ? "Alert raised." : "Back in range.";
        const body = ` ${unit.name} is at ${temp(unit.reading(t))}°C${raised ? `, above its ${unit.limit}` : ""}.`;
        if (toastLead.current.textContent !== lead) toastLead.current.textContent = lead;
        if (toastBody.current.textContent !== body) toastBody.current.textContent = body;
      }
    }
    if (count.current) {
      const seen = String(ALERTS.filter((alert) => t >= alert.from).length);
      if (count.current.textContent !== seen) count.current.textContent = seen;
      count.current.hidden = seen === "0";
    }
    rows.current.forEach((row, i) => {
      const on = String(raised?.unit === i);
      if (row && row.dataset.raised !== on) row.dataset.raised = on;
    });
    UNITS.forEach((unit, i) => {
      const value = unit.reading(t);
      clips.current[i]?.setAttribute("width", t.toFixed(2));
      const left = `${(t / STEPS) * 100}%`;
      const cursor = cursors.current[i];
      if (cursor) cursor.style.left = left;
      const dot = dots.current[i];
      if (dot) {
        dot.style.left = left;
        dot.style.top = `${y(unit, value)}%`;
      }
      const reading = readings.current[i];
      if (reading) reading.textContent = temp(value);
    });
  });

  return (
    <section ref={root} id="record" className="scroll-mt-20 bg-paper">
      <div className={`${layout.wrap} pt-8 lg:pt-10`}>
        <div className={`${layout.panel} ${layout.pad} bg-surface`}>
        <div className="flex items-start justify-between gap-5 sm:gap-10">
          <div className="max-w-2xl min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-mint-100 py-1.5 pr-4 pl-3 text-sm font-semibold text-safe">
              <ShieldCheckIcon aria-hidden className="size-4" strokeWidth={2.25} />
              Recognised by MOPH
            </p>
            <h2 className={`${layout.heading} mt-4`}>
              Natour watches every temperature in your kitchen.
            </h2>
          </div>

          {/* The temperature log Natour signs off, small, beside the title. */}
          <figure className="w-64 shrink-0 rotate-3 overflow-hidden rounded-lg bg-paper shadow-[0_30px_60px_-24px_rgb(34_16_79/0.5)] ring-1 ring-line [zoom:0.42] sm:[zoom:0.58] lg:mr-6 lg:[zoom:0.66]">
            <div aria-hidden className="h-1.5 bg-violet-600" />
            <div className="px-5 pt-4 pb-5">
              <div className="flex items-center justify-between">
                <Image src="/brand/natour-logo.svg" alt="natour" width={66} height={15} className="h-[15px] w-[66px]" />
                <span className="tabular font-mono text-[10px] text-ink-muted">Dec 2026</span>
              </div>
              <p className="mt-4 text-xl leading-tight font-extrabold tracking-[-0.02em]">Temperature log</p>
              <p className="text-xs font-semibold text-ink-muted">Your restaurant</p>

              <ul className="mt-3 border-t border-line">
                {LOGGED.map((unit) => (
                  <li key={unit.name} className="flex items-center gap-2 border-b border-line py-1.5">
                    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-mint-100 text-safe">
                      <CheckIcon aria-hidden className="size-2.5" strokeWidth={3.5} />
                    </span>
                    <span className="flex-1 text-xs font-bold">{unit.name}</span>
                    <span className="tabular font-mono text-[10px] text-ink-muted">{unit.limit}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[10px] leading-snug text-ink-muted">Every reading logged. Every alert resolved.</p>

              <div className="mt-4 flex items-end justify-between gap-3">
                <span className="min-w-0 flex-1">
                  {/* A signature, drawn. */}
                  <svg aria-hidden viewBox="0 0 120 34" className="h-8 w-[7.5rem] text-violet-700">
                    <path
                      d="M4 26c8-14 14-22 18-20 5 2-8 22-4 23 5 1 12-16 17-15 4 1-3 13 1 14 4 0 7-9 11-9 3 0 0 8 4 8 5 0 6-12 11-12 4 0 0 12 5 12 6 0 10-8 16-9 8-1 18 3 33-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="block border-t border-ink/30 pt-1 text-[10px] leading-tight text-ink-muted">
                    Signed off by <span className="font-bold text-ink">Natour</span>
                  </span>
                </span>
                <span className="grid size-14 shrink-0 -rotate-12 place-items-center rounded-full border-2 border-safe text-center text-[6.5px] leading-[1.2] font-extrabold tracking-[0.04em] text-safe uppercase">
                  MOPH
                  <br />
                  compliant
                </span>
              </div>
            </div>
            <figcaption className="sr-only">
              An example of the monthly temperature log Natour signs off: each unit and the limit it was held to, a note that every
              reading was logged and every alert resolved, Natour&rsquo;s signature, and a stamp reading MOPH compliant.
            </figcaption>
          </figure>
        </div>

        <div className="mt-8 lg:mt-10">
          {/* The dashboard, on a laptop. */}
          <div className="mx-auto w-[88%] max-w-[52rem]">
            <div className="rounded-t-[1.1rem] bg-ink px-2 pt-2 sm:px-2.5 sm:pt-2.5">
              <figure className="flex overflow-hidden rounded-t-[0.55rem] bg-paper sm:aspect-[16/10]">
                <figcaption className="sr-only">
                  The Natour dashboard, showing one example day of readings for three units. Four times a unit rises above its limit;
                  each time the dashboard raises an alert, a WhatsApp message goes out, and the unit returns to range.
                </figcaption>
                <div aria-hidden className="hidden w-36 shrink-0 flex-col gap-1 border-r border-line bg-surface p-3 md:flex">
                  <Image src="/brand/natour-logo.svg" alt="" width={70} height={16} className="mb-4 h-4 w-[70px]" />
                  {NAV.map((item) => (
                    <span
                      key={item.label}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-semibold text-ink-muted",
                        item.active && "bg-violet-100 text-violet-800",
                      )}
                    >
                      <item.icon className="size-3.5" strokeWidth={2.25} />
                      {item.label}
                      {item.label === "Alerts" && (
                        <span
                          ref={count}
                          className="ml-auto grid size-4 place-items-center rounded-full bg-breach text-[10px] leading-none text-white"
                        >
                          {ALERTS.length}
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="relative flex min-w-0 flex-1 flex-col p-3 sm:p-5">
                  {/* The WhatsApp message, arriving as a notification on the screen. */}
                  <div
                    ref={toast}
                    data-state="none"
                    className="absolute top-2 right-2 z-10 flex w-[68%] max-w-64 items-start gap-2 rounded-xl bg-paper p-2 shadow-[0_14px_34px_-10px_rgb(34_16_79/0.5)] ring-1 ring-line transition-[opacity,translate] duration-300 data-[state=none]:-translate-y-3 data-[state=none]:opacity-0 sm:top-3 sm:right-3 sm:p-2.5"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#25d366] text-white">
                      <MessageCircleIcon aria-hidden className="size-4 fill-current" />
                    </span>
                    <span className="min-w-0 flex-1 text-[11px] leading-snug">
                      <span className="flex justify-between gap-2">
                        <span className="font-bold">Natour</span>
                        <span className="text-ink-muted">now</span>
                      </span>
                      <strong ref={toastLead} className="font-semibold" />
                      <span ref={toastBody} />
                    </span>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                    <span>
                      <span className="block text-[11px] font-semibold text-ink-muted">Temperature record</span>
                      <span ref={time} className="tabular block font-mono text-2xl leading-tight font-medium sm:text-3xl">
                        24:00
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <StatusMark status="safe" className="rounded-full bg-mint-100 px-2.5 py-1" />
                      <span aria-hidden className="hidden items-center gap-1 rounded-md border border-line px-2 py-1 text-[11px] font-semibold text-ink-muted sm:flex">
                        <DownloadIcon className="size-3" strokeWidth={2.5} />
                        PDF
                      </span>
                    </span>
                  </div>

                  <div className="mt-3 flex flex-1 flex-col justify-around gap-3 sm:mt-4">
                    {UNITS.map((unit, i) => (
                      <div
                        key={unit.id}
                        ref={(el) => {
                          rows.current[i] = el;
                        }}
                        data-raised="false"
                        className="group/row grid grid-cols-[5.5rem_1fr] items-center gap-x-3 sm:grid-cols-[7.5rem_1fr] sm:gap-x-4"
                      >
                        <div className="transition-colors duration-300 group-data-[raised=true]/row:text-breach">
                          <p className="text-xs leading-tight font-bold sm:text-[13px]">{unit.name}</p>
                          <p className="tabular font-mono text-sm font-medium sm:text-base">
                            <span
                              ref={(el) => {
                                readings.current[i] = el;
                              }}
                            >
                              {temp(unit.reading(STEPS))}
                            </span>
                            °C
                          </p>
                        </div>

                        <div className="relative h-12 sm:h-16">
                          <svg
                            viewBox={`0 0 ${STEPS} 100`}
                            preserveAspectRatio="none"
                            role="img"
                            aria-label={`${unit.name} temperature through one day.`}
                            className="absolute inset-0 size-full overflow-visible"
                          >
                            <defs>
                              <clipPath id={`drawn-${unit.id}`}>
                                <rect
                                  ref={(el) => {
                                    clips.current[i] = el;
                                  }}
                                  x="0"
                                  y="-10"
                                  width={STEPS}
                                  height="120"
                                />
                              </clipPath>
                              <clipPath id={`above-${unit.id}`}>
                                <rect x="0" y="-10" width={STEPS} height={y(unit, unit.band[1]) + 10} />
                              </clipPath>
                            </defs>
                            <rect
                              x="0"
                              y={y(unit, unit.band[1])}
                              width={STEPS}
                              height={y(unit, unit.band[0]) - y(unit, unit.band[1])}
                              className="fill-mint-100"
                            />
                            <line
                              x1="0"
                              x2={STEPS}
                              y1={y(unit, unit.band[1])}
                              y2={y(unit, unit.band[1])}
                              className="stroke-safe"
                              strokeWidth="1"
                              vectorEffect="non-scaling-stroke"
                            />
                            {/* The whole day, faintly, so the chart is never empty; the sweep draws over it. */}
                            <path d={PATHS[i]} fill="none" className="stroke-ink/15" strokeWidth="1.25" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                            <g clipPath={`url(#drawn-${unit.id})`} fill="none" strokeWidth="1.75" strokeLinejoin="round">
                              <path d={PATHS[i]} className="stroke-ink" vectorEffect="non-scaling-stroke" />
                              {/* The part of the line above the limit is drawn in red. */}
                              <path d={PATHS[i]} clipPath={`url(#above-${unit.id})`} className="stroke-breach" vectorEffect="non-scaling-stroke" />
                            </g>
                          </svg>
                          <span
                            className="absolute right-0 hidden -translate-y-full pb-0.5 font-mono text-[10px] text-safe sm:block"
                            style={{ top: `${y(unit, unit.band[1])}%` }}
                          >
                            {unit.limit}
                          </span>
                          <span
                            ref={(el) => {
                              cursors.current[i] = el;
                            }}
                            aria-hidden
                            className="absolute inset-y-0 w-px bg-ink/15"
                            style={{ left: "100%" }}
                          />
                          <span
                            ref={(el) => {
                              dots.current[i] = el;
                            }}
                            aria-hidden
                            className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600 ring-[3px] ring-violet-600/20 group-data-[raised=true]/row:bg-breach group-data-[raised=true]/row:ring-breach/25"
                            style={{ left: "100%", top: `${y(unit, unit.reading(STEPS))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div aria-hidden className="tabular mt-2 flex justify-between pl-[6.25rem] font-mono text-[10px] text-ink-muted sm:pl-[8.5rem]">
                    {HOURS.map((hour) => (
                      <span key={hour}>{hour}</span>
                    ))}
                  </div>
                </div>
              </figure>
            </div>
            <div aria-hidden className="relative -mx-[7%] h-3 rounded-b-2xl bg-gradient-to-b from-[#dcd9e8] to-[#b6b2ca] shadow-[0_18px_30px_-14px_rgb(34_16_79/0.45)] sm:h-4">
              <span className="absolute top-0 left-1/2 h-1.5 w-[15%] -translate-x-1/2 rounded-b-md bg-[#a5a1bb]" />
            </div>
          </div>

        </div>

        </div>
      </div>
    </section>
  );
}
