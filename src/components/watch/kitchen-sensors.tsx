"use client";

import {
  ArrowDownIcon,
  ArrowUpIcon,
  BellRingIcon,
  CircleCheckIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  MousePointer2Icon,
  MousePointerClickIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { temp } from "./ui";
import { type Locale, translator } from "@/lib/i18n";

type Sensor = {
  name: string;
  /** Where the sensor sits in the still, as a share of the image's width and height. */
  x: number;
  y: number;
  /** Labels above or below the sensor, so neighbours never overlap. */
  side: "above" | "below" | "left" | "right";
  /** Where the label goes when every sensor is named at once (markers), if not `side`. */
  markerSide?: "right";
  /** The reading when nothing is happening, and how far it wanders. */
  rest: number;
  wander: number;
  /** The limit, and which way is a breach. */
  limit: number;
  breach: "above" | "below";
  /** How far past the limit it goes when something goes wrong. */
  peak: number;
  /** Put the "alert sent" note beside the label instead of past it, where past it would cover a neighbour. */
  noteBeside?: boolean;
  /** Where a tapped sensor's label opens on a phone, and which way it grows, so it stays inside the picture. */
  phone: { side: "above" | "below"; align: "start" | "center" | "end" };
};

const SENSORS: Sensor[] = [
  {
    name: "Walk-in chiller",
    phone: { side: "above", align: "start" },
    noteBeside: true,
    x: 15.3,
    y: 38.3,
    side: "above",
    rest: 2.8,
    wander: 0.15,
    limit: 4,
    breach: "above",
    peak: 5.6,
  },
  {
    name: "Cold room",
    phone: { side: "below", align: "start" },
    x: 29.4,
    y: 38.4,
    side: "below",
    rest: 2.2,
    wander: 0.15,
    limit: 4,
    breach: "above",
    peak: 5.2,
  },
  {
    name: "Main fridge",
    phone: { side: "above", align: "end" },
    noteBeside: true,
    x: 65.6,
    y: 33.7,
    side: "above",
    rest: 3.0,
    wander: 0.2,
    limit: 4,
    breach: "above",
    peak: 5.4,
  },
  {
    name: "Freezer",
    phone: { side: "below", align: "end" },
    noteBeside: true,
    markerSide: "right",
    x: 77.0,
    y: 38.6,
    side: "below",
    rest: -20.4,
    wander: 0.3,
    limit: -18,
    breach: "above",
    peak: -16.4,
  },
  {
    name: "Prep fridge",
    phone: { side: "below", align: "center" },
    x: 54.4,
    y: 58.6,
    side: "below",
    rest: 3.2,
    wander: 0.2,
    limit: 4,
    breach: "above",
    peak: 5.3,
  },
  {
    name: "Hot-hold",
    phone: { side: "above", align: "start" },
    noteBeside: true,
    x: 25.9,
    y: 73.6,
    side: "below",
    rest: 67,
    wander: 0.4,
    limit: 64,
    breach: "below",
    peak: 60.5,
  },
  {
    name: "Upright fridge",
    phone: { side: "below", align: "end" },
    noteBeside: true,
    x: 82.8,
    y: 50.5,
    // To the side, over open floor, so the fridge itself stays in view.
    side: "left",
    rest: 2.9,
    wander: 0.2,
    limit: 4,
    breach: "above",
    peak: 5.5,
  },
];

/** Where a label sits against its sensor dot, and where its "alert sent" note goes. */
const PLACE = {
  above: "bottom-2.5 left-0 -translate-x-1/2 flex-col-reverse",
  below: "top-2.5 left-0 -translate-x-1/2 flex-col",
  left: "top-0 right-2.5 -translate-y-1/2 flex-row-reverse",
  right: "top-0 left-2.5 -translate-y-1/2 flex-row",
};
const CHIP = {
  above: "mx-auto mb-1",
  below: "mx-auto mt-1",
  left: "absolute top-full right-3 mt-1",
  right: "absolute top-full left-3 mt-1",
};
/** With markers on a phone, the name sits just past the mark on its side. */
const PHONE_LABEL = {
  above: "bottom-3 left-0 -translate-x-1/2 md:bottom-4",
  below: "top-3 left-0 -translate-x-1/2 md:top-4",
  left: "top-0 right-3 -translate-y-1/2 md:right-4",
  right: "top-0 left-3 -translate-y-1/2 md:left-4",
};
/** A tapped sensor's phone label: the reading, then the "alert sent" note further from the mark. */
const PHONE_OPEN = {
  above: "bottom-3 flex-col-reverse",
  below: "top-3 flex-col",
};
/** Which way it grows from the mark: to the right, both ways, or to the left. */
const PHONE_ALIGN = {
  start: "left-0 -translate-x-3 items-start",
  center: "left-0 -translate-x-1/2 items-center",
  end: "right-0 translate-x-3 items-end",
};
/** How long a tap holds a sensor's alert before it lets go; tapping again starts the count over. */
const TAP_HOLD_MS = 1800;
/** How many ticks a tapped sensor's label says "temperature restored" before it closes (the desktop label says it longer). */
const TAP_SETTLE_TICKS = 2;
/** With markers, labels move out past the bigger mark. */
const MARKER_GAP = {
  above: "-translate-y-1.5",
  below: "translate-y-1.5",
  left: "-translate-x-1.5",
  right: "translate-x-1.5",
};
/** The note beside the label, level with it (the stem is 0.75rem, so a label below its dot starts there). */
const CHIP_BESIDE = {
  above: "absolute top-0 left-full ml-1.5",
  below: "absolute top-3 left-full ml-1.5",
  left: "absolute top-1/2 right-full mr-1.5 -translate-y-1/2",
  // Under the label rather than past it, which would run off the picture.
  right: "absolute top-full left-3 mt-1",
};

/** Alerts go out by WhatsApp or SMS; each new alert takes the next one in turn. */
const CHANNELS = [
  { name: "WhatsApp", icon: MessageCircleIcon },
  { name: "SMS", icon: MessageSquareTextIcon },
];

/**
 * Two alerts run at once, each in its own rotation, half a turn apart, so one is going out while the other
 * is being put right. Each shows red, then "temperature restored", then hands over to the next unit in its rotation.
 * Units whose labels sit close together (freezer and upright fridge) share a rotation, so their labels never overlap.
 */
const ROTATIONS = [
  { order: [0, 3, 5, 6], turn: 8, start: 0 },
  { order: [2, 4, 1], turn: 8, start: 4 },
];
/** How long one excursion lasts, start to finish; the rest of the turn shows "temperature restored". */
const EXCURSION_S = 7;
const TICK_MS = 600;
/** How many ticks a unit shows "temperature restored" after its reading comes back. */
const SETTLE_TICKS = 6;

/** 0 → 1 → 0 over a turn: the reading drifts past the limit, holds while the alert goes out, then is put right. */
function bump(t: number, turn: number) {
  const up = Math.min(1, Math.max(0, (t - 0.4) / 1.4));
  const down = Math.min(1, Math.max(0, (t - (turn - 1.8)) / 1.4));
  return ease(up) * (1 - ease(down));
}

/**
 * While a sensor is pointed at, its reading keeps running away from normal for as long as the pointer stays,
 * measured in steps of the gap between its normal reading and its usual alert peak: this many steps a tick,
 * up to a ceiling. Once the pointer leaves, the push shrinks by RELAX each tick until the reading is back.
 */
const PUSH_RATE = 0.4;
const PUSH_MAX = 6;
/** A tap only takes the reading a little past its usual alert peak, however long it is held. */
const TAP_MAX = 1.1;
const RELAX = 0.35;
const ease = (x: number) => x * x * (3 - 2 * x);

/** Which slot of a rotation is running at a moment, and the unit it belongs to. */
function slotAt(r: (typeof ROTATIONS)[number], seconds: number) {
  const at = seconds + r.start;
  const n = Math.floor(at / r.turn);
  return { n, t: at - n * r.turn, unit: r.order[n % r.order.length] };
}

/**
 * Every reading at a moment. `push` is each sensor's push by hand; `muted` holds the rotation slots
 * ("rotation:slot") a visitor took over by pointing, so they don't pick up again half-way once the pointer leaves.
 */
function readingsAt(
  seconds: number,
  push: number[] = [],
  muted: Set<string> = new Set(),
) {
  const excursion = SENSORS.map(() => 0);
  ROTATIONS.forEach((r, ri) => {
    const { n, t, unit } = slotAt(r, seconds);
    if (muted.has(`${ri}:${n}`)) return;
    excursion[unit] = Math.max(excursion[unit], bump(t, EXCURSION_S));
  });
  return SENSORS.map((s, i) => {
    const drift = s.wander * Math.sin(seconds / (2.2 + i * 0.4) + i * 1.7);
    return (
      s.rest + drift + Math.max(excursion[i], push[i] ?? 0) * (s.peak - s.rest)
    );
  });
}

/** The sensor the ghost pointer in the hint taps: the freezer, nearest the hint. */
const GHOST_TARGET = 3;

const isOver = (s: Sensor, v: number) =>
  s.breach === "above" ? v > s.limit : v < s.limit;

/**
 * The kitchen still with a live label on every sensor: its reading, which way it is moving, and its status.
 * With `markers`, each sensor is drawn as the natour sensor itself (a white disc with the n) and always carries
 * its name, so a visitor can tell what the marks are.
 */
export function KitchenSensors({
  locale = "en",
  markers = false,
}: {
  locale?: Locale;
  markers?: boolean;
}) {
  const t = translator(locale);
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(() => ({
    values: readingsAt(0),
    previous: readingsAt(0),
    overTicks: SENSORS.map(() => 0),
    /** Which channel each unit's current alert went out on, and how many alerts have started. */
    channel: SENSORS.map((_, i) => i % CHANNELS.length),
    started: 0,
    /** Ticks since each unit came back in range (0 when it isn't settling). */
    settle: SENSORS.map(() => 0),
  }));
  /** The sensors being pointed at or held by a tap, kept in state too so their labels show at once. */
  const [pointedAt, setPointedAt] = useState<number[]>([]);
  /** Sensors tapped on a touch screen; each keeps its full label until its alert has gone and it has settled. */
  const [tapped, setTapped] = useState<number[]>([]);

  /** The sensor under the mouse, the sensors held by taps (any number at once), and how far each is pushed by hand. */
  const hovered = useRef<number | null>(null);
  const held = useRef(new Set<number>());
  const pushed = useRef(SENSORS.map(() => 0));
  const step = useRef<() => void>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let timer = 0;
    let seconds = 0;
    const muted = new Set<string>();
    const tick = () => {
      seconds += TICK_MS / 1000;
      const pointing = new Set(held.current);
      if (hovered.current !== null) pointing.add(hovered.current);
      const push = pushed.current.map((f, i) =>
        pointing.has(i)
          ? Math.min(
              i === hovered.current ? PUSH_MAX : TAP_MAX,
              f + PUSH_RATE,
            )
          : f * RELAX < 0.01
            ? 0
            : f * RELAX,
      );
      pushed.current = push;
      // The two automatic alerts keep running while someone points; pointing adds one more on top.
      // If the pointed unit is the one a rotation is alerting, that slot is handed to the visitor for good.
      ROTATIONS.forEach((r, ri) => {
        const { n, unit } = slotAt(r, seconds);
        if (pointing.has(unit)) muted.add(`${ri}:${n}`);
      });
      setState((prev) => {
        const values = readingsAt(seconds, push, muted);
        const overTicks = values.map((v, i) =>
          isOver(SENSORS[i], v) ? prev.overTicks[i] + 1 : 0,
        );
        // A new alert takes the next channel, so WhatsApp and SMS take turns, whoever set it off.
        let started = prev.started;
        const channel = prev.channel.map((c, i) =>
          overTicks[i] === 1 ? started++ % CHANNELS.length : c,
        );
        const settle = values.map((_, i) =>
          overTicks[i] > 0
            ? 0
            : prev.overTicks[i] > 0
              ? 1
              : prev.settle[i] > 0 && prev.settle[i] < SETTLE_TICKS
                ? prev.settle[i] + 1
                : 0,
        );
        return {
          values,
          previous: prev.values,
          overTicks,
          channel,
          started,
          settle,
        };
      });
    };
    step.current = tick;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(tick, TICK_MS);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      step.current = null;
    };
  }, []);

  // Pointing at a sensor sets off an alert on it at once; moving away lets it settle and the run carries on.
  /** Whether the visitor has pointed at a sensor yet; the hint above the kitchen goes once they have. */
  const [tried, setTried] = useState(false);
  /** The hint only counts as taken once the pointer has rested on a sensor for a full second, not just passed over it. */
  const resting = useRef(0);
  const showPointed = () =>
    setPointedAt([
      ...held.current,
      ...(hovered.current === null ? [] : [hovered.current]),
    ]);
  const point = (i: number | null) => {
    hovered.current = i;
    showPointed();
    window.clearTimeout(resting.current);
    if (i !== null) {
      resting.current = window.setTimeout(() => setTried(true), 1000);
      step.current?.();
    }
  };
  // On a touch screen there is no hovering: a tap sets that sensor's alert off and holds it for a few seconds.
  // Any number can be held at once, and tapping one again keeps it going.
  const release = useRef(new Map<number, number>());
  useEffect(() => {
    const timers = release.current;
    return () => {
      window.clearTimeout(resting.current);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);
  const tap = (i: number) => {
    // With less motion asked for, nothing moves, so a label opened by a tap would never close again.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    held.current.add(i);
    showPointed();
    setTapped((list) => [...list.filter((j) => j !== i), i]);
    setTried(true);
    step.current?.();
    window.clearTimeout(release.current.get(i));
    release.current.set(
      i,
      window.setTimeout(() => {
        held.current.delete(i);
        release.current.delete(i);
        showPointed();
      }, TAP_HOLD_MS),
    );
  };
  // A tapped sensor gives up its full label once it is let go, back in range and done saying so.
  // Once it has come back, a later automatic alert on the same unit doesn't open the label again.
  const settled = useRef(new Set<number>());
  useEffect(() => {
    setTapped((list) => {
      const keep = list.filter((i) => {
        if (held.current.has(i)) {
          settled.current.delete(i);
          return true;
        }
        if (state.settle[i] > 0) settled.current.add(i);
        return (
          (!settled.current.has(i) && isOver(SENSORS[i], state.values[i])) ||
          (state.settle[i] > 0 && state.settle[i] <= TAP_SETTLE_TICKS)
        );
      });
      return keep.length === list.length ? list : keep;
    });
  }, [state]);

  return (
    <div ref={root} dir="ltr" className="@container relative text-xs">
      {/* The whole kitchen at every width. */}
      <div className="relative">
        {/* The sensors are placed as a share of this box, which is exactly the image. */}
        <div className="relative">
          <Image
            src="/photos/kitchen-still-2.webp"
            alt={t(
              "A commercial kitchen with a wireless natour sensor in every unit.",
            )}
            width={2400}
            height={1290}
            sizes="(min-width: 1152px) 1040px, 100vw"
            className="w-full [mask-image:linear-gradient(to_bottom,black_72%,transparent)]"
          />
          {/* A nudge to try it, in the empty space above the right wall. Only where hovering works and labels show. */}
          <p
            aria-hidden
            data-hint
            className={`absolute top-[5%] right-[3%] hidden items-center gap-2 motion-reduce:hidden! rounded-full bg-white py-1.5 pr-3.5 pl-2.5 text-xs font-semibold whitespace-nowrap text-ink shadow-[0_6px_18px_-6px_rgb(22_17_43/0.35)] ring-1 ring-line transition-opacity duration-500 pointer-fine:lg:@min-[103ch]:flex ${tried ? "pointer-events-none opacity-0" : "opacity-100"}`}
          >
            <MousePointerClickIcon
              className="size-4 text-violet-600 motion-safe:animate-[nudge_1.8s_ease-in-out_infinite]"
              strokeWidth={2.25}
            />
            {t("Hover over a sensor to test an alert")}
          </p>
          {/* A ghost pointer that glides from the hint to the freezer's sensor and taps it, over and over, until the
              visitor tries it themselves. The keyframes move it between the two points set here. */}
          <span
            aria-hidden
            data-ghost
            className={`pointer-events-none absolute z-20 hidden animate-[ghost_3.4s_ease-in-out_infinite] transition-opacity duration-500 motion-reduce:hidden! pointer-fine:lg:@min-[103ch]:block ${tried ? "opacity-0!" : ""}`}
            style={
              {
                "--from-x": "80%",
                "--from-y": "11%",
                "--to-x": `${SENSORS[GHOST_TARGET].x}%`,
                "--to-y": `${SENSORS[GHOST_TARGET].y}%`,
              } as React.CSSProperties
            }
          >
            {/* The tap: a ring spreading from the pointer's tip. */}
            <span className="absolute -top-3 -left-3 size-6 animate-[ghost-tap_3.4s_ease-out_infinite] rounded-full border-2 border-violet-500 opacity-0" />
            <MousePointer2Icon
              className="absolute -top-1 -left-1 size-6 fill-white text-ink drop-shadow-[0_3px_6px_rgb(22_17_43/0.35)]"
              strokeWidth={1.75}
            />
          </span>
          {SENSORS.map((sensor, i) => {
            const value = state.values[i];
            const alert = isOver(sensor, value);
            // The alert goes out once the reading has stayed past the limit for a moment.
            const sent = state.overTicks[i] >= 2;
            const channel = CHANNELS[state.channel[i]];
            const delta = value - state.previous[i];
            const trend =
              Math.abs(delta) < 0.04 ? "flat" : delta > 0 ? "up" : "down";
            const side = markers
              ? (sensor.markerSide ?? sensor.side)
              : sensor.side;
            const above = side === "above";
            const settling = !alert && state.settle[i] > 0;
            // Quiet by default: a label appears only while a unit is out of range, just back, or pointed at.
            const shown =
              markers || alert || settling || pointedAt.includes(i);
            // On a phone, a tapped sensor shows its reading and, once it has gone out, which alert was sent.
            const open = markers && tapped.includes(i);
            return (
              <div
                key={sensor.name}
                aria-hidden
                data-unit={sensor.name}
                onPointerEnter={(e) => e.pointerType === "mouse" && point(i)}
                onPointerLeave={(e) => e.pointerType === "mouse" && point(null)}
                onPointerDown={(e) => e.pointerType !== "mouse" && tap(i)}
                className="absolute"
                style={{
                  left: `${sensor.x}%`,
                  top: `${sensor.y}%`,
                  zIndex: open ? 3 + tapped.indexOf(i) : shown ? 2 : 1,
                }}
              >
                {/* A wider target than the dot, so the sensor is easy to point at. */}
                <span className="absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full" />
                {/* The sensor: a still mint dot, red and sending out rings while it is alerting. */}
                <span
                  data-dot
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${markers ? "size-[18px] md:size-6" : "size-3 md:size-3.5"}`}
                >
                  {alert &&
                    [0, 1].map((ring) => (
                      <span
                        key={ring}
                        className="pointer-events-none absolute inset-0 animate-[beacon_1.6s_ease-out_infinite] rounded-full border-2 border-breach opacity-0 motion-reduce:hidden"
                        style={{ animationDelay: `${ring * 0.8}s` }}
                      />
                    ))}
                  {markers ? (
                    // The sensor as it looks: a plain white disc with the n, ringed in red while it alerts.
                    <span
                      className={`absolute inset-0 grid place-items-center rounded-full bg-white shadow-[0_2px_8px_rgb(34_16_79/0.45)] transition-[box-shadow] duration-300 ${alert ? "ring-2 ring-breach" : "ring-1 ring-black/10"}`}
                    >
                      <span
                        className={`text-[11px] leading-none font-extrabold transition-colors duration-300 md:text-sm ${alert ? "text-breach" : "text-violet-600"}`}
                      >
                        n
                      </span>
                    </span>
                  ) : (
                    <span
                      className={`absolute inset-0 rounded-full shadow-[0_0_0_3px_white,0_2px_8px_rgb(34_16_79/0.4)] transition-colors duration-300 ${alert ? "bg-breach" : "bg-mint-400"}`}
                    />
                  )}
                </span>

                {/* Below 1024px, with markers: the unit's name on every sensor, red while it alerts. Once tapped, it
                    reads like the desktop label: the reading in one pill, the alert that went out in a dark one.
                    An open label lets taps through, so the sensors it covers can still be tapped. */}
                {markers && (
                  <span
                    className={`absolute flex gap-1 lg:@min-[103ch]:hidden ${open ? `pointer-events-none ${PHONE_OPEN[sensor.phone.side]} ${PHONE_ALIGN[sensor.phone.align]}` : PHONE_LABEL[side]}`}
                  >
                    <span
                      className={`flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] leading-none font-semibold whitespace-nowrap shadow-[0_2px_6px_-2px_rgb(22_17_43/0.35)] ring-1 transition-colors duration-300 sm:text-[11px] ${alert ? "bg-breach text-white ring-breach" : "bg-white text-ink ring-line"} ${open ? "py-1" : ""}`}
                    >
                      {open &&
                        (alert ? (
                          <BellRingIcon
                            className="size-2.5 shrink-0 sm:size-3"
                            strokeWidth={2.5}
                          />
                        ) : (
                          <CircleCheckIcon
                            className="size-2.5 shrink-0 text-safe sm:size-3"
                            strokeWidth={2.5}
                          />
                        ))}
                      {t(sensor.name)}
                      {open && (
                        <span className="tabular font-medium">
                          {temp(value)}°C
                        </span>
                      )}
                      {open && (
                        // Room kept for the arrow, so the pill doesn't twitch when the reading levels off.
                        <span
                          className={`grid size-2.5 place-items-center ${alert ? "text-white" : "text-ink-muted"}`}
                        >
                          {trend === "up" && (
                            <ArrowUpIcon className="size-2.5" strokeWidth={2.5} />
                          )}
                          {trend === "down" && (
                            <ArrowDownIcon className="size-2.5" strokeWidth={2.5} />
                          )}
                        </span>
                      )}
                    </span>
                    {open && ((sent && alert) || settling) && (
                      <span className="flex items-center gap-1 rounded-full bg-ink px-1.5 py-1 text-[9px] leading-none font-semibold whitespace-nowrap text-white sm:text-[11px]">
                        {settling ? (
                          <CircleCheckIcon
                            className="size-2.5 text-mint-400 sm:size-3"
                            strokeWidth={2.5}
                          />
                        ) : (
                          <channel.icon
                            className="size-2.5 text-mint-400 sm:size-3"
                            strokeWidth={2.5}
                          />
                        )}
                        {settling
                          ? t("Temperature restored")
                          : t(`${channel.name} alert sent`)}
                      </span>
                    )}
                  </span>
                )}

                {/* The label, on a short stem (wider screens only). */}
                <div
                  data-shown={shown}
                  className={`absolute hidden items-center transition-[opacity,scale] duration-300 lg:@min-[103ch]:flex ${PLACE[side]} ${markers ? MARKER_GAP[side] : ""} ${shown ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"}`}
                >
                  <span
                    className={`${side === "left" || side === "right" ? "h-px w-3" : "h-3 w-px"} ${alert ? "bg-breach" : "bg-ink/30"}`}
                  />
                  <span
                    className="relative flex items-center gap-1.5 rounded-full bg-paper py-1 pr-2.5 pl-1.5 whitespace-nowrap text-ink shadow-[0_6px_18px_-6px_rgb(22_17_43/0.45)] ring-1 ring-line transition-colors duration-300 data-[on=true]:bg-breach data-[on=true]:text-white data-[on=true]:ring-breach"
                    data-on={alert}
                    data-pill
                  >
                    {alert ? (
                      <BellRingIcon
                        className="size-3.5 shrink-0"
                        strokeWidth={2.25}
                      />
                    ) : (
                      <CircleCheckIcon
                        className="size-3.5 shrink-0 text-safe"
                        strokeWidth={2.25}
                      />
                    )}
                    <span className="text-[11px] font-semibold lg:text-xs">
                      {t(sensor.name)}
                    </span>
                    <span className="tabular text-[11px] font-medium lg:text-xs">
                      {temp(value)}°C
                    </span>
                    <span
                      className={`grid size-3 place-items-center ${alert ? "text-white" : "text-ink-muted"}`}
                    >
                      {trend === "up" && (
                        <ArrowUpIcon className="size-3" strokeWidth={2.5} />
                      )}
                      {trend === "down" && (
                        <ArrowDownIcon className="size-3" strokeWidth={2.5} />
                      )}
                    </span>
                  </span>
                  {/* Appears once the alert has gone out, then says so once the unit is back in range. */}
                  <span
                    data-chip
                    className={`flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-white transition-[opacity,translate] duration-300 ${sensor.noteBeside ? CHIP_BESIDE[side] : CHIP[side]} ${(sent && alert) || settling ? "translate-y-0 opacity-100" : `pointer-events-none opacity-0 ${above ? "translate-y-1" : "-translate-y-1"}`}`}
                  >
                    {settling ? (
                      <>
                        <CircleCheckIcon
                          className="size-3 text-mint-400"
                          strokeWidth={2.5}
                        />
                        <span data-channel>{t("Temperature restored")}</span>
                      </>
                    ) : (
                      <>
                        <channel.icon
                          className="size-3 text-mint-400"
                          strokeWidth={2.5}
                        />
                        <span data-channel>
                          {t(`${channel.name} alert sent`)}
                        </span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* On touch screens: how to try it, as a plain line under the kitchen. */}
      <p
        aria-hidden
        data-tap-hint
        className="mt-1 hidden items-center justify-center gap-1.5 text-xs font-semibold text-ink-muted pointer-coarse:flex motion-reduce:hidden! lg:@min-[103ch]:hidden!"
      >
        <MousePointerClickIcon
          className="size-4 text-violet-600 motion-safe:animate-[nudge_1.8s_ease-in-out_infinite]"
          strokeWidth={2.25}
        />
        {t("Tap a sensor to test an alert")}
      </p>
    </div>
  );
}
