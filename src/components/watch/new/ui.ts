import { cn } from "@/lib/utils";

/** The frame of the wide page: one gutter, one column width, one heading size, one tile shape. */
export const wide = {
  wrap: "mx-auto w-full max-w-[97.5rem] px-5 sm:px-8 lg:px-12 xl:px-16",
  section: "py-16 sm:py-20 lg:py-28",
  title:
    "text-4xl leading-[1.04] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl xl:text-[3.5rem]",
  lead: "text-lg leading-relaxed text-pretty text-ink-muted",
  // The clip-path repeats the rounded crop: Safari on iPhone lets animated contents spill past overflow alone.
  tile: "relative isolate overflow-hidden rounded-[1.75rem] [clip-path:inset(0_round_1.75rem)]",
  // A dark tile: deep violet with a faint glow rising from its far corner.
  dark: "bg-violet-950 bg-[radial-gradient(90%_70%_at_85%_110%,rgb(102_52_238/0.34),transparent_70%)] text-white rtl:bg-[radial-gradient(90%_70%_at_15%_110%,rgb(102_52_238/0.34),transparent_70%)]",
};

const button =
  "inline-flex h-13 items-center justify-center gap-2 rounded-[var(--radius-button)] px-5.5 text-base font-semibold whitespace-nowrap transition-[background-color,scale] duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2";

export const buttons = {
  primary: cn(
    button,
    "bg-violet-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_10px_24px_-10px_rgb(102_52_238/0.7)] hover:bg-violet-700 focus-visible:outline-violet-400",
  ),
  // On the hero: clear glass with a fine light edge.
  glass: cn(
    button,
    "bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-md ring-inset hover:bg-white/16 focus-visible:outline-white",
  ),
  // On light sections: white with a hairline.
  line: cn(
    button,
    "h-11 bg-paper px-4 text-[15px] text-ink ring-1 ring-line ring-inset hover:bg-violet-50 focus-visible:outline-violet-600",
  ),
};

/** The parts of the page the bar and the footer link to. */
export const SECTIONS = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "Questions" },
];
