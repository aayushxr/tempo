import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The name, set as the logo sets it: lowercase, Montserrat ExtraBold. The colour follows the text around it. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-display font-extrabold tracking-[-0.01em] lowercase", className)}
    >
      natour
    </span>
  );
}

/** Copy with the name in it, with each "natour" set as the wordmark. */
/** Puts the wordmark in place of "natour" in a line of copy. On light backgrounds pass a violet class so the brand stands out. */
export function withWordmark(text: string, className?: string): ReactNode {
  const parts = text.split("natour");
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <Wordmark className={className} />}
      {part}
    </Fragment>
  ));
}

const button =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60";

export const buttons = {
  primary: cn(
    button,
    "bg-violet-600 text-white hover:bg-violet-700 focus-visible:outline-violet-600",
  ),
  onDark: cn(
    button,
    "bg-white text-violet-950 hover:bg-violet-100 focus-visible:outline-white",
  ),
};

/** The shared frame of every section below the hero: one gutter, one rounded panel, one heading. */
export const layout = {
  wrap: "mx-auto max-w-6xl px-4 py-1.5 sm:px-6 sm:py-3 lg:py-4",
  // The clip-path repeats the rounded crop: Safari on iPhone lets animated contents spill past overflow alone.
  panel: "relative isolate overflow-hidden rounded-[2rem] [clip-path:inset(0_round_2rem)]",
  pad: "px-6 py-8 sm:px-10 sm:py-9 lg:px-14 lg:py-11",
  heading:
    "text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-balance max-[359px]:text-[2rem] sm:text-5xl lg:text-6xl",
};

/** Readings use a real minus sign and one decimal place. */
export const temp = (value: number, digits = 1) =>
  value.toFixed(digits).replace("-", "−");

/**
 * Where the phone, laptop or log sits in a dark feature panel. The words set the panel's height;
 * the device hangs from the top of its column and the panel's bottom edge crops it, so changing
 * the copy (or the device) never leaves a panel taller than its words need.
 * Stacked on small screens, the device sits under the words and is cropped at `max-h-[30rem]`.
 * `at` is the width from which the panel goes side by side: "md" is 700px, "lg" is 1024px.
 */
const SLOT = {
  md: {
    outer:
      "relative max-h-[30rem] overflow-hidden min-[700px]:max-h-none min-[700px]:min-h-[24rem]",
    inner: "min-[700px]:absolute min-[700px]:inset-x-0 min-[700px]:top-0",
  },
  lg: {
    outer:
      "relative max-h-[30rem] overflow-hidden lg:max-h-none lg:min-h-[24rem]",
    inner: "lg:absolute lg:inset-x-0 lg:top-0",
  },
};
/**
 * `fill` stretches the device down to the panel's bottom edge (side by side), so a device laid out as a
 * column can pin its last row (a phone's message bar) to the crop with plain CSS, no measuring.
 */
const FILL = { md: "min-[700px]:bottom-0", lg: "lg:bottom-0" };
export function DeviceSlot({
  at,
  fill,
  className,
  children,
}: {
  at: "md" | "lg";
  fill?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn(SLOT[at].outer, className)}>
      <div className={cn(SLOT[at].inner, fill && FILL[at])}>{children}</div>
    </div>
  );
}
