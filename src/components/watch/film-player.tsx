"use client";

import { PlayIcon } from "lucide-react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The product film: the landscape cut from 640px wide, the tall (4:5) cut on a phone. Nothing is downloaded until
 * it is played: the still stands in, with one large play button, and the browser's own controls appear once it
 * starts. The film's picture is never mirrored.
 */
export function FilmPlayer({
  label,
  play,
  className,
}: {
  /** What the film is, for screen readers. */
  label: string;
  /** The play button's name. */
  play: string;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <div
      dir="ltr"
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-[#CFC7B8] bg-[url(/video/natour-film-poster.jpg)] bg-cover sm:aspect-video sm:bg-[url(/video/natour-film-wide-poster.jpg)]",
        className,
      )}
    >
      <video
        ref={video}
        controls={started}
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setStarted(true)}
        className="block size-full object-cover"
      >
        <source src="/video/natour-film-wide.mp4" type="video/mp4" media="(min-width: 640px)" />
        <source src="/video/natour-film-phone.mp4" type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          aria-label={play}
          onClick={() => {
            setStarted(true);
            void video.current?.play();
          }}
          className="group absolute inset-0 grid cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <span className="grid size-18 place-items-center rounded-full bg-white text-violet-700 shadow-[0_14px_34px_-10px_rgb(34_16_79/0.7)] transition-[scale] duration-200 group-hover:scale-[1.06] group-active:scale-[0.97]">
            <PlayIcon aria-hidden className="size-7 translate-x-0.5 fill-current" strokeWidth={0} />
          </span>
        </button>
      )}
    </div>
  );
}
