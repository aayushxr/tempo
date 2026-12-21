"use client";

import { XIcon } from "lucide-react";
import { type ReactNode, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/utils";

import { DemoForm } from "./demo-form";
import { type Locale, translator } from "@/lib/i18n";

const DIALOG = "demo-dialog";
/**
 * Whether the pop-up has been asked for yet. It is kept here, not in the pop-up, so a tap that lands before the
 * pop-up has come to life is not lost: the pop-up reads it when it does.
 */
let asked = false;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** The background videos the pop-up paused, so closing it starts the same ones again. */
const paused = new Set<HTMLVideoElement>();

function pauseVideos() {
  document.querySelectorAll("video").forEach((video) => {
    if (video.paused) return;
    video.pause();
    paused.add(video);
  });
}

function resumeVideos() {
  paused.forEach((video) => video.play().catch(() => {}));
  paused.clear();
}

/**
 * Opens the details form as a pop-up. Used as the click handler of a link to `#demo`,
 * so the link still leads to the form at the foot of the page if the pop-up is unavailable.
 */
export function openDemo(event: {
  preventDefault(): void;
  metaKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  button?: number;
}) {
  // A new tab or window (Cmd, Ctrl, Shift or middle click) follows the link as usual.
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    (event.button ?? 0) !== 0
  )
    return;
  // Until the pop-up has come to life (a tap in the page's first moments), the link scrolls to the form instead.
  if (listeners.size === 0) return;
  if (!asked) {
    asked = true;
    // Build the form before the pop-up shows, so it never opens empty.
    flushSync(() => listeners.forEach((listener) => listener()));
  }
  const dialog = document.getElementById(DIALOG);
  if (!(dialog instanceof HTMLDialogElement)) return;
  event.preventDefault();
  // The page shows blurred behind the pop-up, so the video stops rather than moving under the form.
  pauseVideos();
  dialog.showModal();
  // Focus the pop-up itself rather than its first field, so screen readers read the title first.
  dialog.focus();
}

function Sheet({
  id,
  title,
  note,
  close,
  ready,
  children,
}: {
  id: string;
  /** Whether the pop-up has been opened once: until then it is an empty, closed dialog. */
  ready: boolean;
  title: ReactNode;
  note?: ReactNode;
  /** The name of the close button, for screen readers. */
  close: string;
  children: ReactNode;
}) {
  return (
    <dialog
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      onClose={resumeVideos}
      // Only the X closes it. A click outside does nothing, so nobody drops off by accident.
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain outline-none rounded-2xl bg-paper p-0 text-ink shadow-[0_40px_100px_-30px_rgb(0_0_0/0.7)] backdrop:bg-violet-950/40 backdrop:backdrop-blur-md",
        // As wide as the form's card at the foot of the page.
        "w-[min(48rem,calc(100vw-2rem))]",
      )}
    >
      {ready && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 pt-6 pb-5">
            <div>
              <h2
                id={`${id}-title`}
                // Tight tracking only on the English: on Arabic it crushes the joined letters.
                className="text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance rtl:leading-snug rtl:tracking-normal"
              >
                {title}
              </h2>
              {note && (
                <p className="mt-1 text-[15px] text-ink-muted">{note}</p>
              )}
            </div>
            <button
              type="button"
              aria-label={close}
              onClick={(event) =>
                event.currentTarget.closest("dialog")?.close()
              }
              className="-me-2.5 -mt-1.5 grid size-11 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-violet-600"
            >
              <XIcon aria-hidden className="size-5" strokeWidth={2.25} />
            </button>
          </div>
          <div className="px-6 pt-5 pb-6">{children}</div>
        </>
      )}
    </dialog>
  );
}

/**
 * The pop-up stays empty until it is first opened: most visits never open it, and building a second copy of the
 * form (with its list of every country) with the page held up the phone's first seconds. It is built in the same
 * moment it opens, so nobody sees it empty.
 */
export function DemoDialog({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  const ready = useSyncExternalStore(
    subscribe,
    () => asked,
    () => false,
  );
  return (
    <Sheet
      id={DIALOG}
      ready={ready}
      close={t("Close")}
      title={
        // The same promise as the heading of the section at the foot of the page.
        <>
          {t("Save your team 15 hours a month.")}{" "}
          <span className="block text-violet-600">{t("Book a demo now.")}</span>
        </>
      }
    >
      <DemoForm locale={locale} submit={t("Request my demo")} />
    </Sheet>
  );
}
