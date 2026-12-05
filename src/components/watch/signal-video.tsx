"use client";

import { BellRingIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { BackgroundVideo } from "./video";

/** A sensor in the clip: where its appliance is, as a fraction of the frame, and what it reads. */
export type Signal = {
  name: string;
  x: number;
  y: number;
  value: string;
  alert?: boolean;
};

/** Every clip is 1920 × 1080. */
const ASPECT = 16 / 9;

/**
 * A kitchen clip filling its box, with signal rings pulsing out of each appliance that
 * carries a sensor, and the sensor's reading beside it. The rings stay pinned to their
 * appliances however the clip is cropped. `focus` is the part of the frame (0 to 1 across)
 * kept in view when the box is narrower than the clip: one value, or one for wide boxes and
 * one for tall ones. `keepOut` is where the copy sits, in pixels; no ring or label goes there.
 */
export function SignalVideo({
  name,
  signals,
  focus = 0.5,
  keepOut,
  eager,
  phone,
  className,
  children,
}: {
  name: string;
  /** Whether a narrower `<name>-phone.mp4` cut exists for small screens. */
  phone?: boolean;
  signals: Signal[];
  focus?: number | { wide: number; tall: number };
  keepOut?: (
    w: number,
    h: number,
  ) => { left: number; top: number; right: number; bottom: number } | null;
  eager?: boolean;
  className?: string;
  /** Shading, drawn over the clip but under the rings. */
  children?: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<{
    w: number;
    h: number;
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      // The size the clip is drawn at to cover the box, and where it sits.
      const width = Math.max(w, h * ASPECT);
      const height = width / ASPECT;
      const point =
        typeof focus === "number" ? focus : w >= h ? focus.wide : focus.tall;
      const left = Math.min(0, Math.max(w - width, w / 2 - point * width));
      setFrame({ w, h, left, top: (h - height) / 2, width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
    // `focus` may be a fresh object on every render; its values are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(focus)]);

  return (
    <div ref={box} className={cn("overflow-hidden", className)}>
      <BackgroundVideo
        name={name}
        eager={eager}
        phone={phone}
        className="absolute inset-0"
        style={{
          objectPosition: `${frame && frame.width > frame.w ? (frame.left / (frame.w - frame.width)) * 100 : 50}% 50%`,
        }}
      />
      {children}
      <div aria-hidden className="absolute inset-0">
        {frame &&
          (() => {
            const out = keepOut?.(frame.w, frame.h);
            const taken: {
              left: number;
              top: number;
              right: number;
              bottom: number;
            }[] = [];
            const hits = (
              a: (typeof taken)[number],
              b: (typeof taken)[number],
            ) =>
              a.left < b.right &&
              a.right > b.left &&
              a.top < b.bottom &&
              a.bottom > b.top;
            return signals.map((signal) => {
              const x = frame.left + signal.x * frame.width;
              const y = frame.top + signal.y * frame.height;
              // Only appliances properly in view get a ring.
              if (x < 24 || x > frame.w - 24 || y < 24 || y > frame.h - 24)
                return null;
              const flip = x > frame.w - 190;
              // The ring and its label, roughly. Skip a signal that would cover the copy or another label.
              const area = {
                left: flip ? x - 190 : x - 50,
                top: y - 50,
                right: flip ? x + 50 : x + 190,
                bottom: y + 50,
              };
              if ((out && hits(area, out)) || taken.some((t) => hits(area, t)))
                return null;
              taken.push(area);
              return (
                <div
                  key={signal.name}
                  className="absolute"
                  style={{ left: x, top: y }}
                >
                  {/* The signal: rings spreading out from the sensor, one after another. */}
                  {[0, 1, 2].map((ring) => (
                    <span
                      key={ring}
                      className={cn(
                        "absolute top-0 left-0 size-24 animate-[signal_3s_ease-out_infinite] rounded-full border-2 opacity-0 motion-reduce:hidden",
                        signal.alert ? "border-breach" : "border-mint-400",
                      )}
                      style={{ animationDelay: `${ring}s` }}
                    />
                  ))}
                  <span
                    className={cn(
                      "absolute top-0 left-0 size-3.5 -translate-1/2 rounded-full ring-4 transition-colors duration-500",
                      signal.alert
                        ? "bg-breach ring-breach/35"
                        : "bg-mint-400 ring-mint-400/35",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute top-0 flex -translate-y-1/2 items-center gap-1.5 rounded-full py-1.5 pr-3 pl-2.5 text-[13px] font-semibold whitespace-nowrap shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] transition-colors duration-500",
                      flip ? "right-5" : "left-5",
                      signal.alert
                        ? "bg-breach text-white"
                        : "bg-paper text-ink",
                    )}
                  >
                    {signal.alert && (
                      <BellRingIcon className="size-3.5" strokeWidth={2.5} />
                    )}
                    {signal.name}
                    <span className="tabular font-medium">{signal.value}</span>
                  </span>
                </div>
              );
            });
          })()}
      </div>
    </div>
  );
}
