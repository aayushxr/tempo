"use client";

import { CheckIcon } from "lucide-react";
import { useRef } from "react";

import type { KitPart, KitScene } from "./kit-scene";
import { layout } from "./ui";
import { useAnimation } from "./use-animation";

const INCLUDED = ["1x base station", "15x wireless sensors", "Free installation by our team", "WhatsApp alerts and dashboard", "24/7 support"];

/** Captions pinned to the hardware. The sensor's sits above it, the base station's below, so they never collide. */
const CAPTIONS: { part: KitPart; side: "above" | "below"; title: string; body: string }[] = [
  { part: "sensor", side: "above", title: "Sensor", body: "One per appliance" },
  { part: "station", side: "below", title: "Base station", body: "One per kitchen, sending every reading to your dashboard" },
];

export function Package() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const captions = useRef<Partial<Record<KitPart, HTMLDivElement | null>>>({});

  useAnimation<KitScene>(
    root,
    ({ seconds }, scene) => {
      if (!scene) return;
      scene.update(seconds);
      const width = stage.current?.clientWidth ?? 0;
      for (const caption of CAPTIONS) {
        const el = captions.current[caption.part];
        if (!el) continue;
        const point = scene.project(caption.part);
        // Keep the caption inside the picture; its stem still points at the part.
        const half = el.offsetWidth / 2;
        const x = Math.min(Math.max(point.x, half), Math.max(half, width - half));
        el.style.setProperty("--stem", `${(point.x - x).toFixed(1)}px`);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0) translate(-50%, ${caption.side === "above" ? "-100%" : "0"})`;
        el.style.opacity = "1";
      }
    },
    { canvas, create: () => import("./kit-scene").then((m) => m.createKitScene) },
  );

  return (
    <section ref={root} id="pricing" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
       <div className={`${layout.panel} ${layout.pad} grid gap-x-12 gap-y-6 bg-surface md:grid-cols-[1fr_1.25fr] md:items-center lg:grid-cols-[1fr_1.55fr]`}>
        <div>
          <h2 className={layout.heading}>What you get</h2>
          <p className="mt-6">
            <span className="block text-6xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-violet-600 sm:text-7xl">QAR 399</span>
            <span className="mt-3 block text-xl font-bold">per month</span>
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-3 text-lg font-semibold">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint-100 text-safe">
                  <CheckIcon aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-ink-muted">Additional sensors are QAR 15 per month each.</p>
        </div>

        <div ref={stage} className="relative aspect-[3/2] md:aspect-square lg:aspect-[4/3]">
          <canvas
            ref={canvas}
            role="img"
            aria-label="Four round white sensors, each marked with the natour n, and a low white base station with a short antenna carrying the natour name."
            className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100"
          />
          {CAPTIONS.map((caption) => (
            <div
              key={caption.part}
              ref={(el) => {
                captions.current[caption.part] = el;
              }}
              className="absolute top-0 left-0 w-max max-w-[11rem] opacity-0 transition-opacity duration-500 will-change-transform lg:max-w-[13.5rem]"
            >
              {caption.side === "below" && <Stem end="top" />}
              <div className="rounded-xl bg-paper px-3.5 py-2.5 shadow-[0_12px_30px_-14px_rgb(34_16_79/0.45)] ring-1 ring-line">
                <p className="text-sm font-bold sm:text-base">{caption.title}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-balance text-ink-muted sm:text-sm">{caption.body}</p>
              </div>
              {caption.side === "above" && <Stem end="bottom" />}
            </div>
          ))}
        </div>
       </div>
      </div>
    </section>
  );
}

/** The line from a caption to the part it names, ending in a dot on the part. */
function Stem({ end }: { end: "top" | "bottom" }) {
  return (
    <span aria-hidden className="relative mx-auto block h-7 w-px translate-x-[var(--stem,0px)] bg-violet-600 sm:h-9">
      <span
        className={`absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-violet-600 ring-4 ring-violet-600/20 ${end === "top" ? "-top-1" : "-bottom-1"}`}
      />
    </span>
  );
}
