import { CircleAlertIcon, CircleCheckIcon, TriangleAlertIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type Status = "safe" | "warn" | "breach";

const button =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60";

export const buttons = {
  primary: cn(button, "bg-violet-600 text-white hover:bg-violet-700 focus-visible:outline-violet-600"),
  onDark: cn(button, "bg-white text-violet-950 hover:bg-violet-100 focus-visible:outline-white"),
};

/** The shared frame of every section below the hero: one gutter, one rounded panel, one heading. */
export const layout = {
  wrap: "mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:py-4",
  panel: "relative isolate overflow-hidden rounded-[2rem]",
  pad: "px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16",
  heading: "text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl",
  /** The violet glow that rises from the bottom of a dark panel. */
  glow: "absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_78%_100%,rgb(102_52_238/0.7),transparent_70%)]",
};

/** Readings use a real minus sign and one decimal place. */
export const temp = (value: number, digits = 1) => value.toFixed(digits).replace("-", "−");

export const STATUS_LABEL: Record<Status, string> = {
  safe: "In range",
  warn: "Drifting",
  breach: "Out of range",
};

const STATUS_ICON = { safe: CircleCheckIcon, warn: TriangleAlertIcon, breach: CircleAlertIcon };

const STATUS_TEXT: Record<Status, string> = {
  safe: "text-safe",
  warn: "text-warn-ink",
  breach: "text-breach",
};

/** Temperature status is never shown by colour alone: always an icon and a label. */
export function StatusMark({ status, label = true, className }: { status: Status; label?: boolean; className?: string }) {
  const Icon = STATUS_ICON[status];
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap", STATUS_TEXT[status], className)}>
      <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={2.25} />
      {label ? STATUS_LABEL[status] : <span className="sr-only">{STATUS_LABEL[status]}</span>}
    </span>
  );
}
