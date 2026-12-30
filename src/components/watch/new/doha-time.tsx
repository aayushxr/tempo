"use client";

import { useSyncExternalStore } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Qatar",
  hour: "2-digit",
  minute: "2-digit",
});

function subscribe(changed: () => void) {
  const id = window.setInterval(changed, 5000);
  return () => window.clearInterval(id);
}

/** The label, then the time in Doha now. The time joins once the page is running, as the page itself is prebuilt. */
export function DohaTime({ label }: { label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => clock.format(new Date()),
    () => "",
  );
  return (
    <span className="tabular">
      {label}
      {time && (
        <>
          {" · "}
          <bdi dir="ltr">{time}</bdi>
        </>
      )}
    </span>
  );
}
