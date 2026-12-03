"use client";

import { ArrowDownIcon, ArrowUpIcon, BellRingIcon, CircleCheckIcon, MessageCircleIcon, ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { openDemo } from "./demo-dialog";
import type { KitchenScene, UnitId } from "./scene";
import { buttons, temp } from "./ui";
import { useAnimation } from "./use-animation";

type Unit = {
  id: UnitId;
  /** On its label in the kitchen. */
  name: string;
  /** In the headline: "Watching your …". */
  word: string;
  /** The reading when nothing is happening. */
  rest: number;
  /** How far it wanders by itself, and how slowly. */
  wander: [amount: number, period: number];
  /** Safe range. A reading outside it raises an alert. */
  min: number;
  max: number;
};

/** In the order the headline names them. */
const UNITS: Unit[] = [
  { id: "walkin", name: "Walk-in chiller", word: "walk-in chiller", rest: 3.3, wander: [0.12, 5], min: 0, max: 5 },
  { id: "hothold", name: "Hot-hold", word: "hot-hold", rest: 66.0, wander: [0.4, 4], min: 63, max: 90 },
  { id: "main", name: "Main fridge", word: "main fridge", rest: 3.8, wander: [0.18, 4.5], min: 0, max: 5 },
  { id: "freezer", name: "Freezer", word: "freezer", rest: -18.2, wander: [0.3, 6], min: -30, max: -15 },
  { id: "prep", name: "Prep fridge", word: "prep fridge", rest: 4.0, wander: [0.25, 3.5], min: 0, max: 5 },
];

/**
 * One loop of the kitchen's story. The headline names each unit in turn, and while
 * it does, that unit has its moment: the walk-in door is left open, the heat lamps
 * over the pass cut out, the main fridge door is left open, the freezer lid is left
 * up. Each puts itself right before the headline moves on. The prep fridge stays
 * calm, and the walk-in door opens again during its turn, so the loop both opens
 * and closes with the walk-in alerting.
 */
const LOOP_SECONDS = 36;
const TURN_SECONDS = LOOP_SECONDS / UNITS.length;
const ramp = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
/** 1 between `from` and `to` seconds into the loop, easing in and out. The window may run past the end of the loop. */
const during = (from: number, to: number, x: number) => {
  const open = (at: number) => ramp(from, from + 1, at) * (1 - ramp(to, to + 1, at));
  return Math.max(open(x), open(x + LOOP_SECONDS));
};

/** Each shot carries two labels: the unit the headline names, and this neighbour in the same half of the kitchen. */
const NEIGHBOUR: Record<UnitId, UnitId> = { walkin: "hothold", hothold: "walkin", main: "freezer", freezer: "main", prep: "main" };

/** A label's footprint on screen, in CSS pixels. */
type Box = { left: number; right: number; top: number; bottom: number };
/** The clear space kept between two labels, and the length of a label's stem (its `pb-2`). */
const GAP = 6;
const STEM = 8;
/** The logo owns the top of the hero; labels start below it. */
const HEADER = 76;
/** On wide screens the copy owns this share of the width; labels stay out of it. */
const COPY_SHARE = 0.46;

/** "Recognised by MOPH" is off in the hero for now. `?moph=pill|top|seal|logo` in the address brings a placement back, to compare. */
const MOPH_PLACEMENTS = ["pill", "top", "seal", "logo"];

/** The old word lifts away and the new one rises into its place. */
function swapWord(el: HTMLElement, text: string) {
  const out = el.animate(
    [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-0.35em)" },
    ],
    { duration: 220, easing: "ease-in", fill: "forwards" },
  );
  out.finished
    .then(() => {
      el.textContent = text;
      out.cancel();
      el.animate(
        [
          { opacity: 0, transform: "translateY(0.35em)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 420, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    })
    .catch(() => {
      el.textContent = text;
    });
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const labels = useRef<Partial<Record<UnitId, HTMLDivElement | null>>>({});
  const stems = useRef<Partial<Record<UnitId, HTMLSpanElement | null>>>({});
  const readings = useRef<Partial<Record<UnitId, HTMLSpanElement | null>>>({});
  const state = useRef({
    at: 0,
    focus: UNITS[0].id,
    // The walk-in starts out of range, with its alert already sent.
    value: Object.fromEntries(UNITS.map((u) => [u.id, u.id === "walkin" ? 6.7 : u.rest])) as Record<UnitId, number>,
    level: Object.fromEntries(UNITS.map((u) => [u.id, u.id === "walkin" ? 1 : 0])) as Record<UnitId, number>,
    since: { walkin: -10 } as Partial<Record<UnitId, number>>,
    shown: {} as Record<string, string>,
    previous: {} as Record<string, number>,
    lift: {} as Partial<Record<UnitId, number>>,
  });

  useEffect(() => {
    if (!root.current) return;
    const asked = new URLSearchParams(window.location.search);
    const placement = asked.get("moph");
    if (placement && MOPH_PLACEMENTS.includes(placement)) root.current.dataset.moph = placement;
    // `?at=20` opens the page 20 seconds into the loop, to check a later moment without waiting for it.
    state.current.at = Number(asked.get("at")) || 0;
  }, []);

  useAnimation<KitchenScene>(
    root,
    ({ seconds, delta, reduced }, scene) => {
      const s = state.current;
      const phase = (seconds + s.at) % LOOP_SECONDS;
      const door = during(30, 39, phase);
      const heat = 1 - during(7.6, 11.6, phase);
      const fridgeDoor = during(14.8, 19, phase);
      const lid = during(22, 26.2, phase);
      // Example readings: each drifts toward where its unit is heading.
      const push: Partial<Record<UnitId, number>> = { walkin: 3.6 * door, hothold: -6.5 * (1 - heat), main: 3.2 * fridgeDoor, freezer: 6 * lid };

      // The headline names one unit at a time.
      const focus = UNITS[Math.floor(phase / TURN_SECONDS) % UNITS.length];
      if (focus.id !== s.focus) {
        s.focus = focus.id;
        if (word.current) swapWord(word.current, focus.word);
      }

      for (const unit of UNITS) {
        const heading = unit.rest + (push[unit.id] ?? 0) + unit.wander[0] * Math.sin(seconds / unit.wander[1] + unit.rest);
        s.value[unit.id] += (heading - s.value[unit.id]) * (reduced ? 1 : 1 - Math.exp(-delta / 2.2));
        const alerting = s.value[unit.id] > unit.max || s.value[unit.id] < unit.min;
        s.level[unit.id] += ((alerting ? 1 : 0) - s.level[unit.id]) * (reduced ? 1 : 1 - Math.exp(-delta * 7));
        if (!alerting) delete s.since[unit.id];
        else s.since[unit.id] ??= seconds;
      }

      const now = new Date();
      scene?.update({
        focus: focus.id,
        door,
        fridgeDoor,
        heat,
        lid,
        alerts: s.level,
        clockMinutes: now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60,
        seconds,
      });

      const width = root.current?.clientWidth ?? 0;
      // The kitchen runs behind the copy on wide screens; labels keep out of it.
      const keepOut = window.matchMedia("(min-aspect-ratio: 4/3)").matches ? width * COPY_SHARE : 0;
      const pinned: { id: UnitId; label: HTMLDivElement; stem?: HTMLSpanElement | null; on: boolean; x: number; y: number }[] = [];
      for (const unit of UNITS) {
        const value = s.value[unit.id];
        const text = temp(value);
        const reading = readings.current[unit.id];
        if (reading && s.shown[unit.id] !== text) {
          s.shown[unit.id] = text;
          reading.textContent = text;
        }

        const label = labels.current[unit.id];
        if (!label) continue;
        const rate = delta > 0 ? (value - (s.previous[unit.id] ?? value)) / delta : 0;
        s.previous[unit.id] = value;
        const trend = rate > 0.02 ? "up" : rate < -0.02 ? "down" : "flat";
        if (label.dataset.trend !== trend) label.dataset.trend = trend;
        const since = s.since[unit.id];
        // The WhatsApp message goes out a moment after the reading leaves its range.
        const alert = since === undefined ? "none" : seconds - since > 1.1 ? "sent" : "raised";
        if (label.dataset.alert !== alert) label.dataset.alert = alert;
        const on = String(alert !== "none");
        if (label.dataset.on !== on) label.dataset.on = on;

        // Three kinds of label show: the unit the headline is naming, its neighbour, and any unit alerting.
        const point = scene?.project(unit.id);
        // Units other than the named one only show if they are properly in the picture.
        const named = unit.id === focus.id;
        const also = unit.id === NEIGHBOUR[focus.id] || alert !== "none";
        const shown = !!point?.visible && point.x > keepOut && (named || (also && point.y > HEADER + 48));
        const stem = stems.current[unit.id];
        label.style.opacity = shown ? "1" : "0";
        if (stem) {
          stem.style.opacity = label.style.opacity;
          if (stem.dataset.on !== on) stem.dataset.on = on;
        }
        if (point && shown) pinned.push({ id: unit.id, label, stem, on: alert !== "none", x: point.x, y: point.y });
      }

      // Place the labels so none covers another. The lowest on screen keeps its place;
      // each one above it is lifted clear of those already placed, on a longer stem.
      pinned.sort((a, b) => b.y - a.y);
      const placed: Box[] = [];
      const moves = pinned.map(({ id, label, stem, on, x: anchor, y: anchorY }) => {
        const chip = label.firstElementChild as HTMLElement;
        const w = label.offsetWidth;
        // A unit near the top of the picture still gets its whole label, below the logo row.
        const y = Math.max(anchorY, HEADER + label.offsetHeight + (on ? chip.offsetHeight + 4 : 0));
        const top = y - label.offsetHeight;
        // Keep the whole label on screen, with room for its chip; the stem still points at the unit.
        const half = Math.max(w, chip.offsetWidth) / 2 + 8;
        const x = Math.min(Math.max(anchor, half), Math.max(half, width - half));
        const boxes: Box[] = [{ left: x - w / 2, right: x + w / 2, top, bottom: y - STEM }];
        if (on) boxes.push({ left: x - chip.offsetWidth / 2, right: x + chip.offsetWidth / 2, top: top - 4 - chip.offsetHeight, bottom: top });

        let lift = 0;
        for (let pass = 0; pass < 6; pass++) {
          const before = lift;
          for (const box of boxes) {
            for (const other of placed) {
              const beside = box.right <= other.left - GAP || box.left >= other.right + GAP;
              if (!beside && box.top - lift < other.bottom + GAP && box.bottom - lift > other.top - GAP) lift = box.bottom - other.top + GAP;
            }
          }
          if (lift === before) break;
        }
        for (const box of boxes) placed.push({ ...box, top: box.top - lift, bottom: box.bottom - lift });

        // Labels glide to a new height instead of jumping when an alert appears beside them.
        const from = s.lift[id] ?? lift;
        s.lift[id] = from + (lift - from) * (reduced ? 1 : 1 - Math.exp(-delta * 9));
        // The stem stands on the unit, but never further out than the label it hangs from.
        const reach = Math.max(0, w / 2 - 12);
        return { label, stem, on, x, y, lift: s.lift[id], stemX: x + Math.min(Math.max(anchor - x, -reach), reach) };
      });
      for (const move of moves) {
        move.label.style.transform = `translate3d(${move.x.toFixed(1)}px, ${(move.y - move.lift).toFixed(1)}px, 0) translate(-50%, -100%)`;
        move.label.style.zIndex = move.on ? "1" : "0";
        if (!move.stem) continue;
        // From just inside the label down to the unit, however far the label has been lifted.
        const length = STEM + move.lift + 2;
        move.stem.style.height = `${length.toFixed(1)}px`;
        move.stem.style.transform = `translate3d(${move.stemX.toFixed(1)}px, ${(move.y - length).toFixed(1)}px, 0)`;
      }
    },
    { canvas, create: () => import("./scene").then((m) => m.createKitchenScene) },
  );

  return (
    <section ref={root} id="hero" data-moph="none" className="group/hero relative [--band:min(60vw,max(15rem,calc(100svh-28rem)))] isolate overflow-hidden bg-violet-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_68%_42%,#3a1f87_0%,#22104f_48%,#140a33_100%)]" />
      <canvas
        ref={canvas}
        aria-hidden
        className="absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
      />
      {/* The kitchen fills the frame, so the copy gets its own shade: down the left on
          wide screens, from under the band on tall ones, and behind the logo. */}
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 hidden w-[66%] bg-[linear-gradient(to_right,#170a3b_30%,rgb(23_10_59/0.82)_56%,transparent)] beside:block" />
      <div aria-hidden className="absolute inset-x-0 top-[calc(4.5rem+var(--band)-10vw)] bottom-0 -z-10 hidden bg-[linear-gradient(to_bottom,transparent,#170a3b_12vw)] stacked:block" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-[#170a3b]/85 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 hidden h-24 bg-gradient-to-t from-[#170a3b] to-transparent beside:block" />

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* The stems come first, so a stem that has to pass another label runs behind it. */}
        {UNITS.map((unit) => (
          <span
            key={unit.id}
            ref={(el) => {
              stems.current[unit.id] = el;
            }}
            data-on="false"
            className="absolute top-0 left-0 w-px bg-paper opacity-0 transition-[opacity,background-color] duration-500 will-change-transform data-[on=true]:bg-breach"
          />
        ))}
        {UNITS.map((unit) => (
          <div
            key={unit.id}
            ref={(el) => {
              labels.current[unit.id] = el;
            }}
            data-trend="flat"
            data-alert="none"
            data-on="false"
            className="group/label absolute top-0 left-0 pb-2 opacity-0 transition-opacity duration-500 will-change-transform"
          >
            {/* Appears once the alert has gone out. */}
            <span className="absolute bottom-full left-1/2 mb-1 flex -translate-x-1/2 translate-y-1 items-center gap-1 rounded-full bg-ink py-1 pr-2.5 pl-2 text-[11px] font-semibold whitespace-nowrap text-white opacity-0 transition-[opacity,translate] duration-300 group-data-[alert=sent]/label:translate-y-0 group-data-[alert=sent]/label:opacity-100">
              <MessageCircleIcon className="size-3 text-mint-400" strokeWidth={2.5} />
              WhatsApp alert sent
            </span>
            <div className="relative flex items-center gap-2 rounded-full bg-paper py-1 pr-2.5 pl-1.5 text-ink shadow-[0_6px_20px_-6px_rgb(22_17_43/0.6)] transition-colors duration-300 group-data-[on=true]/label:bg-breach group-data-[on=true]/label:text-white">
              <span className="absolute inset-0 hidden animate-ping rounded-full ring-2 ring-breach group-data-[on=true]/label:block motion-reduce:animate-none" />
              <CircleCheckIcon className="size-3.5 shrink-0 text-safe group-data-[on=true]/label:hidden" strokeWidth={2.25} />
              <BellRingIcon className="hidden size-3.5 shrink-0 group-data-[on=true]/label:block" strokeWidth={2.25} />
              <span className="text-xs font-semibold whitespace-nowrap">{unit.name}</span>
              <span className="tabular font-mono text-xs font-medium whitespace-nowrap">
                <span
                  ref={(el) => {
                    readings.current[unit.id] = el;
                  }}
                >
                  {temp(unit.rest)}
                </span>
                °C
              </span>
              <span className="grid size-3 place-items-center text-ink-muted group-data-[on=true]/label:text-white">
                <ArrowUpIcon className="col-start-1 row-start-1 hidden size-3 group-data-[trend=up]/label:block" strokeWidth={2.5} />
                <ArrowDownIcon className="col-start-1 row-start-1 hidden size-3 group-data-[trend=down]/label:block" strokeWidth={2.5} />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col px-4 sm:px-6 beside:min-h-svh">
        <div className="flex h-[4.5rem] shrink-0 items-center gap-4">
          <Image src="/brand/natour-logo-reverse.svg" alt="" width={104} height={24} className="invisible h-6 w-[104px]" />
          <p className="hidden items-center gap-1.5 border-l border-white/25 pl-4 text-sm font-semibold text-violet-100 group-data-[moph=top]/hero:flex">
            <ShieldCheckIcon aria-hidden className="size-4 text-mint-400" strokeWidth={2.25} />
            Recognised by MOPH
          </p>
        </div>

        {/* When the copy is stacked underneath, this band is where the kitchen stands. The scene measures it.
            It is never so tall that the copy is pushed off the first screen. */}
        <div aria-hidden data-band className="h-(--band) shrink-0 beside:hidden" />

        <div className="flex flex-1 items-end pb-10 beside:items-center beside:pb-20">
          <div className="w-full beside:max-w-[44%] beside:min-w-[26rem]">
            <p className="mb-5 hidden items-center gap-2 rounded-full bg-white/12 py-1.5 pr-4 pl-3 text-sm font-semibold backdrop-blur-sm group-data-[moph=pill]/hero:inline-flex">
              <ShieldCheckIcon aria-hidden className="size-4 text-mint-400" strokeWidth={2.25} />
              Recognised by MOPH
            </p>
            <h1 className="text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] beside:text-[clamp(2.5rem,min(4.7vw,9.5svh),4.6rem)]">
              <span className="sr-only">Watching every fridge, freezer and hot-hold in your kitchen, even at 3am.</span>
              {/* Shown: the same line, naming one unit at a time. Each line keeps to itself, so a longer name never reflows the rest. */}
              <span aria-hidden className="block whitespace-nowrap">
                Watching your
              </span>
              <span aria-hidden className="block whitespace-nowrap text-mint-400">
                <span ref={word} className="inline-block">
                  {UNITS[0].word}
                </span>
                ,
              </span>
              <span aria-hidden className="block whitespace-nowrap">
                even at 3am.
              </span>
            </h1>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 beside:mt-7">
              <div>
                <p className="max-w-sm text-[17px] leading-relaxed text-violet-200 beside:max-w-[24rem] beside:text-lg">
                  Continuous temperature readings across every appliance, with instant notifications.
                </p>
                <a href="#demo" onClick={openDemo} className={`${buttons.primary} mt-6 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] ring-1 ring-white/15 focus-visible:outline-white`}>
                  Book a demo
                </a>
              </div>

              {/* The recognition, set to one side: beside the caption on tall screens, in the corner on wide ones. */}
              <p className="hidden items-center gap-3 rounded-2xl bg-[#170a3b]/75 py-3 pr-5 pl-3 ring-1 ring-white/15 backdrop-blur-md group-data-[moph=logo]/hero:flex group-data-[moph=seal]/hero:flex beside:absolute beside:right-6 beside:bottom-10">
                <span className="hidden size-12 shrink-0 place-items-center rounded-xl bg-mint-400/15 group-data-[moph=seal]/hero:grid">
                  <ShieldCheckIcon aria-hidden className="size-6 text-mint-400" strokeWidth={2} />
                </span>
                {/* The ministry's official logo file goes here once it is supplied. */}
                <span
                  aria-hidden
                  className="hidden size-14 shrink-0 place-items-center rounded-xl border border-dashed border-ink/30 bg-paper text-center text-[9px] leading-tight font-semibold text-ink-muted group-data-[moph=logo]/hero:grid"
                >
                  MOPH
                  <br />
                  logo
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-medium text-violet-200">Recognised by</span>
                  <span className="block text-[15px] font-bold">Ministry of Public Health</span>
                  <span className="block text-xs font-medium text-violet-200">State of Qatar</span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
