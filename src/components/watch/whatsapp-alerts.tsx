"use client";

import {
  BadgeCheckIcon,
  ChevronLeftIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  PhoneIcon,
  PlusIcon,
  SendHorizontalIcon,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { PanelCopy } from "./panel-copy";
import { DeviceSlot, layout, Wordmark } from "./ui";
import { type Locale, translator } from "@/lib/i18n";

/** Red: past its limit. Yellow: heading for it. */
type Message = {
  level: "red" | "yellow";
  lead: string;
  text: string;
  minutes: number;
};

const DOT = { red: "🔴", yellow: "🟡" };

/** Example alerts, in the order they would arrive. `minutes` is the gap since the one before. */
const FEED: Message[] = [
  {
    level: "yellow",
    lead: "Main fridge is climbing",
    text: "3.8°C and rising. Its limit is 4°C.",
    minutes: 0,
  },
  {
    level: "red",
    lead: "Alert: Main fridge",
    text: "5.2°C, above its 4°C limit. Check the door is closed.",
    minutes: 6,
  },
  {
    level: "red",
    lead: "Escalated to the manager",
    text: "Main fridge is still at 5.4°C.",
    minutes: 10,
  },
  {
    level: "yellow",
    lead: "Hot-hold is dropping",
    text: "65°C and falling. It should stay above 64°C.",
    minutes: 212,
  },
  {
    level: "red",
    lead: "Alert: Hot-hold",
    text: "60°C, below its 64°C limit.",
    minutes: 5,
  },
  {
    level: "yellow",
    lead: "Freezer is climbing",
    text: "−18.5°C and rising. Its limit is −18°C.",
    minutes: 131,
  },
];
const FIRST_MINUTE = 90; // 01:30
const SHOWN = 9;
const EVERY_MS = 2400;

/** The message at position `n` of the endless feed, with the time it arrived. */
function messageAt(n: number) {
  const loop = FEED.reduce((sum, m) => sum + m.minutes, 0) + 47;
  const i = n % FEED.length;
  let minute = FIRST_MINUTE + Math.floor(n / FEED.length) * loop;
  for (let k = 0; k <= i; k++) minute += FEED[k].minutes;
  const clock = `${String(Math.floor(minute / 60) % 24).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
  return { ...FEED[i], clock };
}

/** How an alert can reach any of them. */
const CHANNELS = [
  { name: "WhatsApp", icon: MessageCircleIcon },
  { name: "SMS", icon: MessageSquareTextIcon },
  { name: "Phone call", icon: PhoneIcon },
];

/** Two questions an owner worries about, each answered straight away. */
const LINES: [string, string][] = [
  ["Fridge door left open?", "Instant SMS."],
  ["No reply?", "natour calls you."],
];

function Bubble({
  message,
  animate,
  locale,
}: {
  message: ReturnType<typeof messageAt>;
  animate: boolean;
  locale: Locale;
}) {
  const t = translator(locale);
  const ref = useRef<HTMLDivElement>(null);
  // Before the first paint: otherwise the new message shows at full size for one frame and the chat jumps.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    // Open the space first, pushing the older messages up, then show the message once it is whole.
    // It stays invisible while it grows, so half a message never shows.
    const full = `${el.getBoundingClientRect().height}px`;
    const slide = el.animate(
      [
        { height: "0px", opacity: 0, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
        { height: full, opacity: 0, offset: 0.55 },
        { height: full, opacity: 1 },
      ],
      { duration: 640 },
    );
    // If the effect runs again (React does this in development), the next run must measure the real height.
    return () => slide.cancel();
  }, [animate]);

  return (
    // The gap under the message is inside the part that grows, so the slide ends exactly where the message rests.
    <div ref={ref} className="shrink-0">
      <div className="pb-2">
        <p className="w-fit max-w-[88%] rounded-xl rounded-ss-sm bg-white px-2.5 pt-1.5 pb-1 text-[13.5px] leading-snug shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]">
          <strong className="block font-semibold">
            <span aria-hidden className="me-1.5">
              {DOT[message.level]}
            </span>
            {t(message.lead)}
          </strong>
          {t(message.text)}
          <span className="tabular mt-0.5 block text-end text-[10.5px] text-[#667781]">
            {message.clock}
          </span>
        </p>
      </div>
    </div>
  );
}

export function WhatsAppAlerts({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  const root = useRef<HTMLElement>(null);
  // How many messages have arrived. Starts with a full screen, so it reads without JavaScript too.
  const [count, setCount] = useState(SHOWN - 1);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (!entry.isIntersecting) return;
        setLive(true);
        timer = window.setInterval(() => setCount((n) => n + 1), EVERY_MS);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const first = Math.max(0, count - SHOWN + 1);
  const visible = Array.from(
    { length: count - first + 1 },
    (_, i) => first + i,
  );

  return (
    <section ref={root} id="alerts" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
        {/* One dark panel: the words on the left, the phone rising out of its bottom edge. */}
        <div
          className={`${layout.panel} grid bg-violet-950 text-white min-[700px]:grid-cols-[1.15fr_1fr]`}
        >
          <div className="px-6 pt-7 sm:px-10 sm:pt-9 min-[700px]:self-center min-[700px]:py-9 min-[700px]:pe-2 lg:px-14 lg:py-11">
            <h2 className={layout.heading}>{t("Real-time alerts")}</h2>

            <PanelCopy
              lines={LINES.map(([q, a]) => [t(q), t(a)])}
              chips={CHANNELS.map((c) => ({ ...c, name: t(c.name) }))}
              chipsLabel={t("Alerts are sent by")}
            />
          </div>

          {/* The phone is exactly as tall as its slot, which ends at the panel's bottom edge. Inside, the chat
              stretches between the header and the message bar, so the bar always sits on that edge: no
              measuring, nothing to go stale when fonts load or the copy changes. */}
          <DeviceSlot at="md" fill>
            <div className="flex h-[23.5rem] justify-center px-4 pt-3 sm:pt-8 min-[700px]:h-full min-[700px]:pt-9 min-[700px]:pe-8">
              <div
                role="img"
                aria-label={`${t("A phone showing a WhatsApp chat with natour. Example messages:")} ${FEED.slice(
                  0,
                  4,
                )
                  .map((m) => `${t(m.lead)}. ${t(m.text)}`)
                  .join(" ")}`}
                className="flex w-full max-w-[18.5rem] flex-col rounded-t-[2.6rem] bg-ink px-2.5 pt-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/15"
              >
                <div
                  aria-hidden
                  className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[2.1rem] bg-[#efeae2] text-[#111b21]"
                >
                  <div className="flex shrink-0 items-center gap-2.5 bg-[#f7f6f4] px-3 pt-4 pb-2.5">
                    <ChevronLeftIcon
                      className="size-5 text-[#00a884] rtl:rotate-180"
                      strokeWidth={2.25}
                    />
                    <span className="grid size-9 place-items-center rounded-full bg-violet-600 text-lg leading-none font-extrabold text-white">
                      n
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 text-[15px] leading-tight font-semibold">
                        <Wordmark />
                        <BadgeCheckIcon className="size-4 fill-[#00a884] text-white" />
                      </span>
                      <span className="block text-xs text-[#667781]">
                        {t("Business account")}
                      </span>
                    </span>
                  </div>

                  {/* Fills the room between header and message bar. The messages are pinned to its bottom, so
                      any that don't fit spill out of the top, never under the message bar (in every browser). */}
                  <div className="relative min-h-0 flex-1 overflow-hidden">
                    <div className="absolute inset-x-2.5 bottom-1 flex flex-col">
                      {visible.map((n) => (
                        <Bubble
                          key={n}
                          locale={locale}
                          message={messageAt(n)}
                          animate={live && n === count && n >= SHOWN}
                        />
                      ))}
                    </div>
                  </div>

                  {/* A little slimmer on a phone, so the messages get more of the small screen. */}
                  <div className="flex shrink-0 items-center gap-2 px-2.5 pt-1 pb-3 max-sm:pt-0.5 max-sm:pb-2">
                    <PlusIcon className="size-5 shrink-0 text-[#54656f]" />
                    <span className="h-9 flex-1 rounded-full bg-white max-sm:h-8" />
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#00a884] text-white max-sm:size-8">
                      <SendHorizontalIcon className="size-4 translate-x-px fill-current rtl:-translate-x-px rtl:-scale-x-100" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </DeviceSlot>
        </div>
      </div>
    </section>
  );
}
