"use client";

import { useEffect, useRef, useState } from "react";

import { temp, Wordmark } from "./ui";

/**
 * Not on the page right now: the live single-sensor chart that sat in "With natour", kept for reuse.
 */
/** The one sensor in the demo. */
const LIMIT = 5;
const MIN = 1.5;
const MAX = 8;
const POINTS = 72;
/** A new reading this often; the line glides between readings, redrawn every frame. */
const TICK_MS = 200;
/**
 * Mostly red, a little green: each warm spell (over the limit, alert showing) lasts far longer than the calm gap
 * between two, and one full cycle is shorter than the chart, so both always show.
 */
const WARM_MS = 4600;
/** The calm gap between two warm spells. */
const AUTO_MS = 1800;
/** Chart width in SVG units, and the gap between two readings. */
const W = 300;
const DX = W / (POINTS - 1);

const at = (value: number) => 100 - ((value - MIN) / (MAX - MIN)) * 100;

function steady(i: number) {
  return 3.4 + 0.12 * Math.sin(i / 4) + 0.06 * Math.sin(i / 1.7);
}

/** The readings on screen plus the next one, which slides in from the right edge. */
const START = Array.from({ length: POINTS + 1 }, (_, i) => steady(i));

function linePoints(values: number[], phase: number) {
  return values
    .map((v, i) => `${((i - phase) * DX).toFixed(2)},${at(v).toFixed(2)}`)
    .join(" ");
}

function areaPoints(values: number[], phase: number) {
  const end = ((values.length - 1 - phase) * DX).toFixed(2);
  return `${(-phase * DX).toFixed(2)},100 ${linePoints(values, phase)} ${end},100`;
}

const clock = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

/**
 * One sensor, live: a reading every tick, a dashed limit, and an alert the moment the line crosses it.
 * Every so often something warms the unit up (the cause doesn't matter here): the temperature climbs, the alert goes out,
 * and the unit pulls it back down. The chart is drawn straight to the SVG each frame, so it scrolls smoothly.
 */
export function LiveSensor() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPolylineElement>(null);
  const red = useRef<SVGPolylineElement>(null);
  const area = useRef<SVGPolylineElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(START[POINTS - 1]);
  const [alertAt, setAlertAt] = useState<string | null>(null);
  // The last alert's words stay in place while it is hidden, so its space never changes size.
  const [alertValue, setAlertValue] = useState(7.1);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const values = [...START];
    const s = {
      tick: POINTS + 1,
      warm: false,
      since: 0,
      value: START[POINTS],
      tickAt: 0,
    };
    let frame = 0;

    const advance = (now: number) => {
      if (s.warm && now - s.since > WARM_MS) {
        s.warm = false;
        s.since = now;
      }
      if (!s.warm && now - s.since > AUTO_MS) {
        s.warm = true;
        s.since = now;
      }
      // Warm air pulls the reading up; the unit pulls it back once it passes.
      const target = s.warm ? 7.4 : steady(s.tick);
      s.value +=
        (target - s.value) * (s.warm ? 0.16 : 0.22) +
        (Math.random() - 0.5) * 0.05;
      s.tick += 1;
      values.shift();
      values.push(s.value);
      const shown = values[POINTS - 1];
      setCurrent(shown);
      if (shown > LIMIT) setAlertValue(shown);
      setAlertAt((prev) => (shown > LIMIT ? (prev ?? clock()) : null));
    };

    const draw = (now: number) => {
      // After a pause (another tab, a slow frame), carry on from now rather than replaying the missed readings.
      if (!s.tickAt || now - s.tickAt > TICK_MS * 4) s.tickAt = now;
      while (now - s.tickAt >= TICK_MS) {
        s.tickAt += TICK_MS;
        advance(s.tickAt);
      }
      const phase = (now - s.tickAt) / TICK_MS;
      const pts = linePoints(values, phase);
      line.current?.setAttribute("points", pts);
      red.current?.setAttribute("points", pts);
      area.current?.setAttribute("points", areaPoints(values, phase));
      // The dot rides the right edge, between the last reading and the next.
      const tip =
        values[POINTS - 1] + (values[POINTS] - values[POINTS - 1]) * phase;
      if (dot.current) dot.current.style.top = `${at(tip)}%`;
      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        const now = performance.now();
        s.tickAt = 0;
        // Start the first warm spell soon after it comes into view, so the first alert doesn't keep people waiting.
        if (!s.warm) s.since = now - AUTO_MS + 600;
        frame = requestAnimationFrame(draw);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const over = current > LIMIT;

  return (
    <div
      ref={root}
      className="@container mt-4 rounded-xl bg-white/5 p-4 ring-1 ring-white/10"
    >
      <div className="flex flex-col gap-3 @[24rem]:flex-row @[24rem]:items-start @[24rem]:justify-between">
        <div className="shrink-0">
          <p className="text-[11px] font-bold tracking-[0.1em] text-violet-200 uppercase">
            Walk-in chiller
          </p>
          <p
            className={`tabular mt-1 text-3xl leading-none font-extrabold tracking-[-0.03em] transition-colors ${over ? "text-[#ff8a8a]" : "text-white"}`}
          >
            {temp(current)}
            <span className="text-[0.55em]">°C</span>
          </p>
        </div>

        {/* The alert, top right, the moment the reading crosses the limit. Its space is always kept, so the chart never moves. */}
        <div
          role="status"
          className={`flex min-w-0 @[24rem]:max-w-[15rem] items-start gap-2 rounded-xl bg-paper p-2.5 text-ink shadow-[0_14px_34px_-10px_rgb(0_0_0/0.5)] transition-[opacity,translate] duration-300 ${alertAt ? "opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
        >
          <span aria-hidden className="mt-0.5 text-[11px]">
            🔴
          </span>
          <span className="text-[11.5px] leading-snug">
            <span className="flex justify-between gap-3 font-semibold">
              <span>
                Alert from <Wordmark />
              </span>
              <span className="tabular font-normal text-ink-muted">
                {alertAt ?? "00:00"}
              </span>
            </span>
            <span className={alertAt ? undefined : "invisible"}>
              Walk-in chiller is at {temp(alertValue)}°C, above its {LIMIT}°C
              limit.
            </span>
          </span>
        </div>
      </div>

      <div className="relative mt-3">
        <svg
          viewBox={`0 0 ${W} 100`}
          preserveAspectRatio="none"
          className="h-32 w-full overflow-visible"
          role="img"
          aria-label="Live temperature of the walk-in chiller, with its 5°C limit."
        >
          <defs>
            <clipPath id="live-chart">
              <rect x="0" y="-10" width={W} height="120" />
            </clipPath>
            <clipPath id="live-above">
              <rect x="-20" y="-10" width={W + 40} height={at(LIMIT) + 10} />
            </clipPath>
          </defs>
          <line
            x1="0"
            x2={W}
            y1={at(LIMIT)}
            y2={at(LIMIT)}
            stroke="white"
            strokeOpacity="0.35"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
          <g clipPath="url(#live-chart)">
            <polyline
              ref={area}
              points={areaPoints(START, 0)}
              fill="rgb(110 231 183 / 0.12)"
              stroke="none"
            />
            <polyline
              ref={line}
              points={linePoints(START, 0)}
              fill="none"
              stroke="rgb(110 231 183)"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              ref={red}
              points={linePoints(START, 0)}
              fill="none"
              stroke="#ff6b6b"
              strokeWidth="2.5"
              strokeLinejoin="round"
              clipPath="url(#live-above)"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
        <span
          className="absolute right-4 -translate-y-full pb-0.5 text-[10px] text-violet-200"
          style={{ top: `${at(LIMIT)}%` }}
        >
          {LIMIT}°C limit
        </span>
        <span
          ref={dot}
          aria-hidden
          className={`absolute right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full ring-4 transition-colors ${over ? "bg-[#ff6b6b] ring-[#ff6b6b]/30" : "bg-mint-400 ring-mint-400/25"}`}
          style={{ top: `${at(START[POINTS - 1])}%` }}
        />
      </div>
    </div>
  );
}
