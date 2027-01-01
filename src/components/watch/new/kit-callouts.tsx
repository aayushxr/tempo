"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type KitPart = {
  id: string;
  count: string;
  name: string;
  /** The tag's centre, in % of the picture (above or below the part). */
  tag: [number, number];
  /** The marker on the part, in % of the picture. */
  point: [number, number];
  /** The part's close outline in the picture, as a CSS polygon: where the pointer lights it up. */
  shape: string;
};

/** How long the film waits once it is in view, in ms. Scrolling away before then starts the wait again. */
const START_DELAY = 1000;

/**
 * The kit film: a sensor turns, the base station turns in beside it and the other sensors settle. It plays once, by
 * itself, once half of it has been in view for a second, and rests on its last frame, where a callout per part appears. A click on the
 * picture plays it again. Where the film can't or shouldn't play, the last frame shows straight away. Pointing at a
 * part, its line or its tag lights up that callout: the tag turns violet and grows a touch, the line thickens and the
 * marker fills. On a phone a tap on the tag does the same.
 *
 * The film is square and always covers its panel, so the callouts' places hold at every width. The layer it is sized
 * by fills the panel absolutely: sized by the panel itself (a minimum height), Chrome takes the height as 0. How the film is made: `scripts/kit-film/`.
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
  const [done, setDone] = useState(false);
  const [rolling, setRolling] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  const play = () => {
    const video = film.current;
    if (!video) return;
    // The still on top goes only once the film has really painted a frame. Before that a browser may show nothing in
    // the video's place for a moment (iPhones do), which looked like a flash.
    const painted = () => {
      setRolling(true);
      setDone(false);
    };
    if (video.currentTime > 0) video.currentTime = 0;
    if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(painted);
    else (video as HTMLVideoElement).addEventListener("timeupdate", painted, { once: true });
    video.play().catch(() => setDone(true));
  };

  useEffect(() => {
    if (!stage.current) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !film.current) return;
        near.disconnect();
        film.current.preload = "auto";
      },
      { rootMargin: "800px" },
    );
    let wait = 0;
    const inView = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(wait);
        if (!entry.isIntersecting) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        wait = window.setTimeout(
          () => {
            inView.disconnect();
            if (still) setDone(true);
            else play();
          },
          still ? 0 : START_DELAY,
        );
      },
      { threshold: 0.5 },
    );
    near.observe(stage.current);
    inView.observe(stage.current);
    return () => {
      window.clearTimeout(wait);
      near.disconnect();
      inView.disconnect();
    };
  }, []);

  const on = (id: string) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(id);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(null);
    },
  });
  const tap = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    setActive((now) => (now === id ? null : id));
  };

  return (
    <div className="absolute inset-0 [container-type:size]">
      <div
        ref={stage}
        onClick={() => {
          if (done) play();
        }}
        className="absolute top-1/2 left-1/2 size-[max(100cqw,100cqh)] -translate-1/2"
      >
        <video
          ref={film}
          src="/video/kit-film.mp4"
          muted
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onEnded={() => setDone(true)}
          onError={() => setDone(true)}
          className="absolute inset-0 size-full"
        />
        {/* The film's first and last frames, as they are, so nothing shifts when the film takes over or ends. */}
        <Image
          src="/photos/kit-film-first.webp"
          alt=""
          width={1440}
          height={1440}
          unoptimized
          loading="eager"
          className={`absolute inset-0 size-full ${rolling || done ? "invisible" : ""}`}
        />
        <Image
          src="/photos/kit-film-last.webp"
          alt={alt}
          width={1440}
          height={1440}
          unoptimized
          className={`absolute inset-0 size-full ${done ? "" : "opacity-0"}`}
        />
        {/* The picture's description already names the parts, so screen readers skip the callouts. */}
        <div
          aria-hidden
          className={`transition-opacity duration-300 ${done ? "" : "pointer-events-none invisible opacity-0"}`}
        >
          {/* The hover areas, one per part, cut to the part's outline. */}
          {parts.map((part) => (
            <div
              key={part.id}
              className="absolute inset-0"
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
                    className="stroke-violet-600 transition-[stroke-width] duration-200"
                    strokeWidth={lit ? 2.25 : 1.5}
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
                      ? "scale-105 bg-violet-600 text-white ring-violet-600"
                      : "bg-white text-ink ring-line"
                  }`}
                  style={{ left: `${part.tag[0]}%`, top: `${part.tag[1]}%` }}
                  {...on(part.id)}
                  onClick={tap(part.id)}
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
    </div>
  );
}
