import { cn } from "@/lib/utils";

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
  pad: "px-6 py-8 sm:px-10 sm:py-9 lg:px-14 lg:py-11",
  heading: "text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl",
};

/** Readings use a real minus sign and one decimal place. */
export const temp = (value: number, digits = 1) => value.toFixed(digits).replace("-", "−");
