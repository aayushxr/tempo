"use client";

import { useEffect, useState } from "react";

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
