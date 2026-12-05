import type { LucideIcon } from "lucide-react";

import { withWordmark } from "./ui";

/**
 * The words in a dark feature panel (alerts, dashboard, inspection log): two short questions an owner asks,
 * each answered in mint, then a row of chips. The mint answer carries the line.
 */
export function PanelCopy({
  lines,
  chips,
  chipsLabel,
  nowrap = "lg",
}: {
  lines: [string, string][];
  chips: { name: string; icon: LucideIcon }[];
  chipsLabel: string;
  /** From which width each line is kept on one row (narrower text columns need a wider screen). */
  nowrap?: "lg" | "xl";
}) {
  return (
    <>
      <p className="mt-4 space-y-2 text-xl sm:mt-6 leading-snug font-bold sm:text-2xl">
        {lines.map(([question, answer]) => (
          <span
            key={question}
            className={
              nowrap === "lg"
                ? "block text-balance lg:whitespace-nowrap"
                : "block text-balance xl:whitespace-nowrap"
            }
          >
            {question}{" "}
            <span className="text-mint-400">{withWordmark(answer)}</span>
          </span>
        ))}
      </p>
      {/* On a phone the chips are a little smaller, so three short ones share one row. */}
      <ul
        aria-label={chipsLabel}
        className="mt-3.5 flex flex-wrap gap-1 sm:mt-7 sm:gap-2"
      >
        {chips.map((chip) => (
          <li
            key={chip.name}
            className="flex items-center gap-1 rounded-lg bg-white/10 py-2 ps-2 pe-2.5 text-xs font-semibold whitespace-nowrap sm:gap-2 sm:ps-3 sm:pe-3.5 sm:text-sm"
          >
            <chip.icon
              aria-hidden
              className="size-3.5 text-violet-200 sm:size-4"
              strokeWidth={2.25}
            />
            {chip.name}
          </li>
        ))}
      </ul>
    </>
  );
}
