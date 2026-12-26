"use client";

import { PlayIcon, XIcon } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { flushSync } from "react-dom";

/**
 * A link that plays the 42-second product film in a pop-up over the page. It is a link to the film's own page
 * (`/video`), so a new tab, or a browser without the pop-up, still gets the film. Nothing of the film is
 * downloaded until it is asked for.
 */
export function FilmLink({
  label,
  close,
  className,
  children,
}: {
  /** What the film is, for screen readers. */
  label: string;
  /** The name of the close button. */
  close: string;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  // The page's background clips stop while the film plays, and the same ones start again after it.
  const paused = useRef<HTMLVideoElement[]>([]);

  return (
    <>
      <a
        href="/video"
        className={className}
        onClick={(event) => {
          // A new tab or window (Cmd, Ctrl, Shift or middle click) follows the link as usual.
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          if (!dialog.current?.showModal) return;
          event.preventDefault();
          paused.current = [...document.querySelectorAll("video")].filter((v) => !v.paused);
          paused.current.forEach((v) => v.pause());
          // The player is built before the pop-up shows, and started inside the tap so it may play with sound.
          flushSync(() => setOpen(true));
          dialog.current.showModal();
          void video.current?.play().catch(() => {});
        }}
      >
        <PlayIcon aria-hidden className="size-4 fill-current" strokeWidth={0} />
        {children}
      </a>
      <dialog
        ref={dialog}
        aria-label={label}
        // The film's picture is never mirrored.
        dir="ltr"
        onClose={() => {
          setOpen(false);
          paused.current.forEach((v) => void v.play().catch(() => {}));
          paused.current = [];
        }}
        // A tap on the dark surround closes it.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto overflow-visible bg-transparent p-0 outline-none backdrop:bg-violet-950/80 backdrop:backdrop-blur-md"
      >
        {open && (
          // As tall as the window allows, and never wider than it: the whole film and its controls on one screen.
          <div className="relative aspect-[4/5] w-[min(calc(100vw-2rem),calc((100svh-6.5rem)*0.8))] overflow-hidden rounded-[var(--radius-card)] bg-violet-950 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)]">
            <video
              ref={video}
              controls
              playsInline
              poster="/video/natour-film-poster.jpg"
              width={1080}
              height={1350}
              aria-label={label}
              className="block size-full object-cover"
            >
              <source src="/video/natour-film.mp4" type="video/mp4" />
            </video>
          </div>
        )}
        <button
          type="button"
          aria-label={close}
          onClick={() => dialog.current?.close()}
          className="absolute -top-12 right-0 grid size-11 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/25 ring-inset transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
        >
          <XIcon aria-hidden className="size-5" strokeWidth={2.25} />
        </button>
      </dialog>
    </>
  );
}
