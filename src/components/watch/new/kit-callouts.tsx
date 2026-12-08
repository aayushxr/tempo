"use client";

import Image from "next/image";
import { useState } from "react";

export type KitPart = {
  id: string;
  count: string;
  name: string;
  /** The tag's centre, in % of the picture (it sits above it, so y is negative). */
  tag: [number, number];
  /** The marker on the part, in % of the picture. */
  point: [number, number];
  /** The part's close outline in the picture, as a CSS polygon: where the pointer lights it up. */
  shape: string;
};

/**
 * The kit picture with a callout per part. Pointing at a part, its line or its tag lights up that callout: the tag
 * turns violet and grows a touch, the line thickens with a soft glow and the marker fills. The parts themselves stay
 * as they are. On a phone a tap does the same.
 */
export function KitCallouts({
  parts,
  alt,
  rtl,
}: {
  parts: KitPart[];
  alt: string;
  rtl: boolean;
}) {
  const [active, setActive] = useState<string | null>(null);
  const on = (id: string) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(id);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(null);
    },
    onClick: () => setActive((now) => (now === id ? null : id)),
  });

  return (
    <div className="relative mt-[14%] w-[86%] max-w-[45rem]">
      <Image
        src="/photos/kit.png"
        alt={alt}
        width={1090}
        height={483}
        sizes="(min-width: 1024px) 45vw, 86vw"
        className="w-full"
      />
      {/* The picture's description already names the parts, so screen readers skip the callouts. */}
      <div aria-hidden>
        {/* The hover areas, one per part, cut to the part's outline. */}
        {parts.map((part) => (
          <div
            key={part.id}
            className="absolute inset-0 cursor-pointer"
            style={{ clipPath: `polygon(${part.shape})` }}
            {...on(part.id)}
          />
        ))}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          {parts.map((part) => {
            const lit = active === part.id;
            const line = {
              x1: part.tag[0],
              y1: part.tag[1],
              x2: part.point[0],
              y2: part.point[1],
              vectorEffect: "non-scaling-stroke" as const,
            };
            return (
              <g key={part.id}>
                <line
                  {...line}
                  className="stroke-violet-600 transition-[stroke-width,filter] duration-200"
                  strokeWidth={lit ? 2.25 : 1.5}
                  style={{
                    filter: lit
                      ? "drop-shadow(0 0 3px rgb(102 52 238 / 0.55))"
                      : "drop-shadow(0 0 0 rgb(102 52 238 / 0))",
                  }}
                />
                {/* A wide, invisible copy of the line, so it is easy to point at. */}
                <line
                  {...line}
                  stroke="transparent"
                  strokeWidth={16}
                  className="pointer-events-auto cursor-pointer"
                  {...on(part.id)}
                />
              </g>
            );
          })}
        </svg>
        {parts.map((part) => {
          const lit = active === part.id;
          return (
            <span key={part.id}>
              <span
                className={`pointer-events-none absolute size-3 -translate-1/2 rounded-full shadow-[0_2px_6px_rgb(34_16_79/0.4)] ring-[2.5px] ring-violet-600 transition-[scale,background-color] duration-200 ${lit ? "scale-125 bg-violet-600" : "bg-white"}`}
                style={{ left: `${part.point[0]}%`, top: `${part.point[1]}%` }}
              />
              <span
                dir={rtl ? "rtl" : undefined}
                className={`absolute flex -translate-1/2 cursor-pointer items-center before:absolute before:-inset-2 before:content-[''] gap-1.5 rounded-full px-3 py-2 text-xs leading-none font-semibold whitespace-nowrap shadow-[0_10px_20px_-10px_rgb(34_16_79/0.4)] ring-1 transition-[scale,background-color,color,box-shadow] duration-200 select-none sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm ${
                  lit
                    ? "scale-105 bg-violet-600 text-white shadow-[0_0_18px_-2px_rgb(102_52_238/0.45)] ring-violet-600"
                    : "bg-white text-ink ring-line"
                }`}
                style={{ left: `${part.tag[0]}%`, top: `${part.tag[1]}%` }}
                {...on(part.id)}
              >
                <bdi
                  dir="ltr"
                  className={`font-display tabular transition-colors ${lit ? "text-mint-400" : "text-violet-600"}`}
                >
                  {part.count}
                </bdi>
                {part.name}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
