"use client";

import {
  BatteryFullIcon,
  BatteryMediumIcon,
  AwardIcon,
  ChevronDownIcon,
  DownloadIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  MailIcon,
  RefreshCwIcon,
  StoreIcon,
  WifiIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { DeviceSlot, layout, temp } from "./ui";
import { useAnimation } from "./use-animation";
import { type Locale, translator } from "@/lib/i18n";

/** The two things the dashboard does on its own, as chips like the other dark panels. */
const CHIPS = [
  { icon: RefreshCwIcon, name: "Syncs every 5 minutes" },
  { icon: MailIcon, name: "Scheduled reports to your inbox" },
];

/**
 * One example day for three units, drawn at five-minute steps so the line is smooth.
 * The bumps are service (doors opening), a delivery, and the freezer's defrost cycles.
 * Eight times in the day a unit climbs past its limit, one unit at a time: the dashboard raises an alert,
 * a WhatsApp message goes out, and the reading comes back down. The first happens
 * within a second of the day starting, so the screen is never quiet for long.
 */
const STEPS = 288;
const bump = (t: number, centre: number, width: number, height: number) =>
  height * Math.exp(-(((t - centre) / width) ** 2));
const edge = (from: number, to: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
};
/**
 * A breach that lasts: the reading climbs over `ramp` steps from `start`, stays up (with a little wobble) for
 * `hold` steps, then comes back down. One step is 5 minutes, so a hold of 18 is an hour and a half.
 */
const plateau = (
  t: number,
  start: number,
  hold: number,
  height: number,
  ramp = 5,
) =>
  height *
  (1 + 0.04 * Math.sin(t / 1.3)) *
  edge(start - ramp, start, t) *
  (1 - edge(start + hold, start + hold + ramp, t));
const service = (t: number) =>
  edge(134, 140, t) * (1 - edge(172, 178, t)) +
  edge(218, 224, t) * (1 - edge(266, 272, t));

type Unit = {
  id: string;
  name: string;
  reading: (t: number) => number;
  min: number;
  max: number;
  /** The safe range, bottom to top. */
  band: [number, number];
  limit: string;
  /** Sensor battery, in percent. */
  battery: number;
};

const UNITS: Unit[] = [
  {
    id: "main",
    name: "Main fridge",
    reading: (t) =>
      2.5 +
      0.18 * Math.sin(t / 7) +
      0.07 * Math.sin(t / 2.3) +
      service(t) * (0.45 + 0.3 * Math.sin(t / 1.7) ** 2) +
      plateau(t, 40, 16, 2.2) +
      plateau(t, 144, 20, 1.9) +
      plateau(t, 228, 14, 2.0),
    min: 0,
    max: 6.2,
    band: [0, 4],
    limit: "4°C limit",
    battery: 92,
  },
  {
    id: "walkin",
    name: "Walk-in chiller",
    reading: (t) =>
      2.1 +
      0.12 * Math.sin(t / 11 + 1) +
      0.05 * Math.sin(t / 2.9) +
      plateau(t, 6, 18, 2.5) +
      plateau(t, 108, 22, 2.4) +
      plateau(t, 246, 16, 2.3) +
      service(t) * 0.25,
    min: 0,
    max: 5.5,
    band: [0, 4],
    limit: "4°C limit",
    battery: 81,
  },
  {
    id: "freezer",
    name: "Freezer",
    reading: (t) =>
      -21.6 +
      0.25 * Math.sin(t / 9) +
      [30, 112, 170, 262].reduce((sum, c) => sum + bump(t, c, 2.6, 2.2), 0) +
      plateau(t, 76, 18, 4.5) +
      plateau(t, 190, 14, 4.3),
    min: -27,
    max: -15.5,
    band: [-25, -18],
    limit: "−18°C limit",
    battery: 64,
  },
];

const y = (unit: Unit, value: number) =>
  ((unit.max - value) / (unit.max - unit.min)) * 100;
const PATHS = UNITS.map((unit) =>
  Array.from(
    { length: STEPS + 1 },
    (_, t) => `${t ? "L" : "M"}${t},${y(unit, unit.reading(t)).toFixed(2)}`,
  ).join(""),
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
  for (const alert of ALERTS)
    near = Math.max(
      near,
      edge(alert.from - EASE, alert.from, t) *
        (1 - edge(alert.to, alert.to + EASE, t)),
    );
  return 1 - (1 - SLOW) * near;
};
const REACHED = (() => {
  const times = [0];
  for (let i = 1; i <= STEPS * FINE; i++)
    times.push(times[i - 1] + 1 / pace((i - 0.5) / FINE));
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
  return (
    (low + (seconds - REACHED[low]) / (REACHED[high] - REACHED[low])) / FINE
  );
}

const clock = (t: number) => {
  const minutes = Math.round(t / 2) * 10;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
};

const NAV = [
  { label: "Live", icon: LayoutDashboardIcon, active: true },
  { label: "Reports", icon: FileTextIcon },
  { label: "Certificates", icon: AwardIcon },
  { label: "Branches", icon: StoreIcon },
];

export function Reports({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  const root = useRef<HTMLElement>(null);
  // `?at=14` opens the page 14 seconds into the day's sweep, to check a later moment without waiting for it.
  const at = useRef(0);
  useEffect(() => {
    at.current =
      Number(new URLSearchParams(window.location.search).get("at")) || 0;
  }, []);
  const time = useRef<HTMLSpanElement>(null);
  const clips = useRef<(SVGRectElement | null)[]>([]);
  const cursors = useRef<(HTMLSpanElement | null)[]>([]);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const readings = useRef<(HTMLSpanElement | null)[]>([]);
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  // The day waits at 00:00 until the screen itself is well in view, not just the top of the panel,
  // so the visitor sees it start. `begun` is the moment it started, on the animation's clock.
  const screen = useRef<HTMLElement>(null);
  const inView = useRef(false);
  const begun = useRef<number | null>(null);
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        inView.current = true;
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimation(root, ({ seconds, reduced }) => {
    if (inView.current && begun.current === null) begun.current = seconds;    // The day draws itself left to right, rests a moment, then starts again.
    const t = reduced
      ? STEPS
      : begun.current === null
        ? 0
        : stepAt(
            Math.min(
              SWEEP_SECONDS,
              (seconds - begun.current + at.current) %
                (SWEEP_SECONDS + HOLD_SECONDS),
            ),
          );
    if (time.current) time.current.textContent = clock(t);
    // The unit above its limit right now, if there is one.
    const raised = ALERTS.find((alert) => t >= alert.from && t <= alert.to);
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
      <div className={layout.wrap}>
        {/* The alerts panel, mirrored: the screen rises out of the bottom edge on the left, as the phone does on the right
            there, with the same black bezel and fine light edge. The words sit on the right. */}
        <div
          // At least as tall as the log panel below it (25.5rem), so the two dark panels match; the words still set the height if they need more.
          className={`${layout.panel} grid bg-violet-950 text-white lg:min-h-[25.5rem] lg:grid-cols-[1.3fr_1fr]`}
        >
          <div className="min-w-0 px-6 pt-7 sm:px-10 sm:pt-9 lg:order-last lg:self-center lg:py-11 lg:pr-12 lg:pl-12">
            <h2 className={layout.heading}>{t("Live dashboard")}</h2>

            {/* Same shape as the alerts and log panels: one bold line ending in mint, then a row of chips. */}
            <p className="mt-4 max-w-md text-xl sm:mt-6 leading-snug font-bold sm:text-2xl">
              {t("All your appliances,")}{" "}
              <span className="block text-mint-400">
                {t("on one dashboard.")}
              </span>
            </p>
            <ul
              aria-label={t("What the dashboard does")}
              className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-7 sm:gap-2"
            >
              {CHIPS.map((chip) => (
                <li
                  key={chip.name}
                  className="flex items-center gap-2 rounded-lg bg-white/10 py-2 ps-3 pe-3.5 text-sm font-semibold"
                >
                  <chip.icon
                    aria-hidden
                    className="size-4 text-violet-200"
                    strokeWidth={2.25}
                  />
                  {t(chip.name)}
                </li>
              ))}
            </ul>
          </div>

          <DeviceSlot at="lg" className="max-lg:max-h-none!">
            <div className="flex justify-center px-4 pt-3 sm:px-10 sm:pt-8 lg:ps-14 lg:pe-2 lg:pt-8">
              {/* The dashboard, on a laptop screen. */}
              <div className="w-full max-w-[44rem] rounded-t-[1.6rem] bg-ink px-2.5 pt-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/15 sm:px-3 sm:pt-3">
                <figure
                  ref={screen}
                  dir="ltr"
                  className="flex overflow-hidden rounded-t-[1.1rem] bg-paper text-ink"
                >
                  <figcaption className="sr-only">
                    {t(
                      "The natour dashboard for one branch, showing one example day of readings for three units, with a button to download the day’s report.",
                    )}
                  </figcaption>
                  <div
                    aria-hidden
                    className="hidden w-36 shrink-0 flex-col gap-1 bg-violet-950 p-3 md:flex"
                  >
                    <Image
                      src="/brand/natour-logo-reverse.svg"
                      alt=""
                      width={70}
                      height={16}
                      className="mt-1 mb-5 ml-1 h-4 w-[70px]"
                    />
                    {NAV.map((item) => (
                      <span
                        key={item.label}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-white/55",
                          item.active && "bg-white/10 text-white",
                        )}
                      >
                        <item.icon
                          className="size-3.5 shrink-0"
                          strokeWidth={2.25}
                        />
                        <span className="truncate">{t(item.label)}</span>
                      </span>
                    ))}
                  </div>

                  <div className="relative flex min-w-0 flex-1 flex-col bg-surface p-2.5 sm:p-4">
                    <div className="@container/head flex h-9 items-center gap-2 px-1 text-xs whitespace-nowrap sm:h-11 sm:gap-2.5">
                      <span className="text-sm font-extrabold tracking-[-0.01em] sm:text-lg">
                        {t("Today")}
                      </span>
                      <span
                        ref={time}
                        className="tabular rounded-md bg-paper px-2 py-0.5 text-xs font-medium ring-1 ring-line sm:text-sm"
                      >
                        24:00
                      </span>
                      {/* Which kitchen is on screen; the others are one click away. */}
                      <span className="ml-auto hidden items-center gap-1 rounded-md bg-paper px-2 py-1 text-xs font-semibold ring-1 ring-line @min-[42ch]/head:flex">
                        <StoreIcon
                          className="size-3.5 text-violet-600"
                          strokeWidth={2.25}
                        />
                        {t("West Bay")}
                        <ChevronDownIcon
                          className="size-3.5 text-ink-muted"
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="ml-auto flex shrink-0 items-center gap-1 rounded-md bg-violet-600 px-2 py-1 text-xs font-semibold text-white @min-[42ch]/head:ml-0">
                        <DownloadIcon className="size-3.5" strokeWidth={2.5} />
                        {t("Report")}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-1 flex-col gap-2 sm:mt-2.5 sm:gap-2.5">
                      {UNITS.map((unit, i) => (
                        <div
                          key={unit.id}
                          ref={(el) => {
                            rows.current[i] = el;
                          }}
                          data-raised="false"
                          className="group/row grid flex-1 grid-cols-[minmax(5.75rem,auto)_1fr] gap-x-3 rounded-xl bg-paper px-3 py-2 ring-1 ring-line transition-[background-color,box-shadow] duration-300 data-[raised=true]:bg-[#fff4f4] data-[raised=true]:ring-breach/60 sm:grid-cols-[minmax(6.25rem,auto)_1fr] sm:gap-x-4 sm:px-4 sm:py-2.5"
                        >
                          <div className="flex flex-col justify-center">
                            <p className="text-[11px] leading-tight font-semibold whitespace-nowrap text-ink-muted sm:text-xs">
                              {t(unit.name)}
                            </p>
                            <p className="tabular text-lg leading-tight font-semibold transition-colors duration-300 group-data-[raised=true]/row:text-breach sm:text-2xl">
                              <span
                                ref={(el) => {
                                  readings.current[i] = el;
                                }}
                              >
                                {temp(unit.reading(STEPS))}
                              </span>
                              <span className="text-[0.6em]">°C</span>
                            </p>
                            <p
                              aria-hidden
                              className="mt-1 flex text-[10px] leading-none font-bold whitespace-nowrap"
                            >
                              {/* The sensor's own health: signal and battery. */}
                              <span className="flex items-center gap-0.5 font-medium text-ink-subtle">
                                <WifiIcon
                                  className="size-3"
                                  strokeWidth={2.5}
                                />
                                {unit.battery > 75 ? (
                                  <BatteryFullIcon
                                    className="ml-1 size-3.5"
                                    strokeWidth={2.25}
                                  />
                                ) : (
                                  <BatteryMediumIcon
                                    className="ml-1 size-3.5"
                                    strokeWidth={2.25}
                                  />
                                )}
                                <span className="tabular text-[9px]">
                                  {unit.battery}%
                                </span>
                              </span>
                            </p>
                          </div>

                          <div className="@container flex min-w-0 flex-col text-[8px] sm:text-[9px]">
                            <div className="relative min-h-12 flex-1">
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
                                    <rect
                                      x="0"
                                      y="-10"
                                      width={STEPS}
                                      height={y(unit, unit.band[1]) + 10}
                                    />
                                  </clipPath>
                                  <linearGradient
                                    id={`fade-${unit.id}`}
                                    x1="0"
                                    x2="0"
                                    y1="0"
                                    y2="1"
                                  >
                                    <stop
                                      offset="0"
                                      stopColor="#6634ee"
                                      stopOpacity="0.28"
                                    />
                                    <stop
                                      offset="1"
                                      stopColor="#6634ee"
                                      stopOpacity="0"
                                    />
                                  </linearGradient>
                                </defs>
                                {/* The limit, as a dashed line. */}
                                <line
                                  x1="0"
                                  x2={STEPS}
                                  y1={y(unit, unit.band[1])}
                                  y2={y(unit, unit.band[1])}
                                  className="stroke-ink/30"
                                  strokeWidth="1"
                                  strokeDasharray="4 4"
                                  vectorEffect="non-scaling-stroke"
                                />
                                {/* The whole day, faintly, so the chart is never empty; the sweep draws over it. */}
                                <path
                                  d={PATHS[i]}
                                  fill="none"
                                  className="stroke-ink/12"
                                  strokeWidth="1.25"
                                  strokeLinejoin="round"
                                  vectorEffect="non-scaling-stroke"
                                />
                                <g clipPath={`url(#drawn-${unit.id})`}>
                                  <path
                                    d={`${PATHS[i]}L${STEPS},100L0,100Z`}
                                    fill={`url(#fade-${unit.id})`}
                                  />
                                  <g
                                    fill="none"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                  >
                                    <path
                                      d={PATHS[i]}
                                      className="stroke-violet-600"
                                      vectorEffect="non-scaling-stroke"
                                    />
                                    {/* The part of the line above the limit is drawn in red. */}
                                    <path
                                      d={PATHS[i]}
                                      clipPath={`url(#above-${unit.id})`}
                                      className="stroke-breach"
                                      vectorEffect="non-scaling-stroke"
                                    />
                                  </g>
                                </g>
                              </svg>
                              <span
                                dir={locale === "ar" ? "rtl" : undefined}
                                className="absolute right-0 hidden translate-y-0.5 rounded bg-paper/80 px-1 text-[9px] text-ink-muted @min-[26ch]:block"
                                style={{ top: `${y(unit, unit.band[1])}%` }}
                              >
                                {t(unit.limit)}
                              </span>
                              <span
                                ref={(el) => {
                                  cursors.current[i] = el;
                                }}
                                aria-hidden
                                className="absolute inset-y-0 w-px bg-violet-600/25"
                                style={{ left: "100%" }}
                              />
                              <span
                                ref={(el) => {
                                  dots.current[i] = el;
                                }}
                                aria-hidden
                                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-violet-600 shadow-[0_0_0_3px_rgb(102_52_238/0.25)] group-data-[raised=true]/row:bg-breach group-data-[raised=true]/row:shadow-[0_0_0_4px_rgb(220_38_38/0.3)]"
                                style={{
                                  left: "100%",
                                  top: `${y(unit, unit.reading(STEPS))}%`,
                                }}
                              />
                            </div>
                            {/* Each chart carries its own time axis. */}
                            <div
                              aria-hidden
                              className="tabular mt-1 flex justify-between leading-none text-ink-subtle"
                            >
                              {HOURS.map((hour) => (
                                <span
                                  key={hour}
                                  className={
                                    hour === "06:00" || hour === "18:00"
                                      ? "hidden @min-[30ch]:inline"
                                      : hour === "12:00"
                                        ? "hidden @min-[17ch]:inline"
                                        : undefined
                                  }
                                >
                                  {hour}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* The screen carries on past the panel edge, so the laptop always meets the crop. */}
                    <div
                      aria-hidden
                      className="hidden h-48 shrink-0 lg:block"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </DeviceSlot>
        </div>
      </div>
    </section>
  );
}
