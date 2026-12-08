"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** A counter that steps every `ms` while the page is visible and no pop-up is open. It holds at 0 when motion is reduced. */
export function useTick(ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      // Hold still while the tab is hidden, or while a pop-up (the demo form) is open over the page.
      if (!document.hidden && !document.querySelector("dialog:modal")) setTick((t) => t + 1);
    }, ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return tick;
}

/**
 * A silent, looping kitchen clip used like a photograph. It plays only while on screen,
 * and holds on its poster when the visitor has asked for less motion. With `phone`, screens under 640px
 * get `<name>-phone.mp4`: a narrower cut of the same clip, a fraction of the download.
 */
export function BackgroundVideo({ name, className, phone, style }: { name: string; className?: string; phone?: boolean; style?: React.CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      // Playing fetches the clip. Visitors who asked for less motion keep the poster and never download it.
      preload="none"
      poster={`/video/${name}.webp`}
      src={phone ? undefined : `/video/${name}.mp4`}
      style={style}
      className={cn("size-full object-cover", className)}
    >
      {phone && (
        <>
          <source media="(max-width: 639px)" src={`/video/${name}-phone.mp4`} type="video/mp4" />
          <source src={`/video/${name}.mp4`} type="video/mp4" />
        </>
      )}
    </video>
  );
}
