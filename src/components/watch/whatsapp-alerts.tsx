"use client";

import { ArrowUpRightIcon, BadgeCheckIcon, BellRingIcon, ChevronLeftIcon, MessageCircleIcon, MessageSquareTextIcon, PhoneIcon, PlusIcon, SendHorizontalIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { layout } from "./ui";

type Message = { lead: string; text: string; minutes: number };

/** Example alerts, in the order they would arrive. `minutes` is the gap since the one before. */
const FEED: Message[] = [
  { lead: "Main fridge is climbing.", text: " 4.8°C and rising. Its limit is 5°C.", minutes: 0 },
  { lead: "Alert raised.", text: " Main fridge is at 6.2°C, above its 5°C limit. Check the door is closed.", minutes: 6 },
  { lead: "Escalated to the manager.", text: " Main fridge is still at 6.4°C.", minutes: 10 },
  { lead: "Back in range.", text: " Main fridge is at 4.4°C.", minutes: 9 },
  { lead: "Hot-hold is dropping.", text: " 64°C and falling. It should stay at 63°C or above.", minutes: 212 },
  { lead: "Alert raised.", text: " Hot-hold is at 59°C, below its 63°C limit.", minutes: 5 },
  { lead: "Back in range.", text: " Hot-hold is at 66°C.", minutes: 8 },
  { lead: "Freezer is climbing.", text: " −15.5°C and rising. Its limit is −15°C.", minutes: 131 },
  { lead: "Back in range.", text: " Freezer is at −18.2°C.", minutes: 12 },
];
const FIRST_MINUTE = 90; // 01:30
const SHOWN = 5;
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

/** What happens, in two lines. */
const POINTS = [
  { icon: BellRingIcon, text: "If a temperature goes past its set limit, an alert is sent." },
  { icon: ArrowUpRightIcon, text: "If no one acts on it, the alert goes to the next person in charge." },
];

/** How an alert can reach any of them. */
const CHANNELS = [
  { name: "WhatsApp", icon: MessageCircleIcon },
  { name: "SMS", icon: MessageSquareTextIcon },
  { name: "Phone call", icon: PhoneIcon },
];

function Bubble({ message, animate }: { message: ReturnType<typeof messageAt>; animate: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    // Grow into place, so the older messages are pushed up rather than jumping.
    el.animate(
      [
        { height: "0px", opacity: 0 },
        { height: `${el.scrollHeight}px`, opacity: 1 },
      ],
      { duration: 420, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  }, [animate]);

  return (
    <div ref={ref} className="shrink-0">
      <p className="mb-2 w-fit max-w-[88%] rounded-xl rounded-tl-sm bg-white px-2.5 pt-1.5 pb-1 text-[13.5px] leading-snug shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]">
        <strong className="font-semibold">{message.lead}</strong>
        {message.text}
        <span className="tabular mt-0.5 block text-right text-[10.5px] text-[#667781]">{message.clock}</span>
      </p>
    </div>
  );
}

export function WhatsAppAlerts() {
  const root = useRef<HTMLElement>(null);
  // How many messages have arrived. Starts with a full screen, so it reads without JavaScript too.
  const [count, setCount] = useState(SHOWN - 1);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  const visible = Array.from({ length: count - first + 1 }, (_, i) => first + i);

  return (
    <section ref={root} id="alerts" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
       {/* One dark panel: the words on the left, the phone rising out of its bottom edge. */}
       <div className={`${layout.panel} grid bg-violet-950 text-white min-[700px]:grid-cols-[1.15fr_1fr] min-[700px]:items-end`}>
        <div aria-hidden className={layout.glow} />
        <div className="px-6 pt-10 sm:px-10 sm:pt-12 min-[700px]:self-center min-[700px]:py-12 min-[700px]:pr-2 lg:px-14 lg:py-14">
          <p className="flex items-center gap-2 text-sm font-bold tracking-[0.14em] text-mint-400 uppercase">
            <span className="relative grid size-2.5 place-items-center">
              <span className="absolute size-full animate-ping rounded-full bg-mint-400/70" />
              <span className="size-2 rounded-full bg-mint-400" />
            </span>
            Live
          </p>
          <h2 className={`${layout.heading} mt-4`}>
            Real-time
            <br />
            alerts.
          </h2>

          <ul className="mt-8 flex max-w-md flex-col gap-5">
            {POINTS.map((point) => (
              <li key={point.text} className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-mint-400 ring-1 ring-white/15">
                  <point.icon aria-hidden className="size-5" strokeWidth={2.25} />
                </span>
                <span className="text-lg leading-snug font-semibold text-balance">{point.text}</span>
              </li>
            ))}
          </ul>

          <ul aria-label="Alerts are sent by" className="mt-8 flex flex-wrap gap-2">
            {CHANNELS.map((channel) => (
              <li key={channel.name} className="flex items-center gap-2 rounded-full bg-white/10 py-2 pr-4 pl-3 text-sm font-semibold ring-1 ring-white/15">
                <channel.icon aria-hidden className="size-4 text-mint-400" strokeWidth={2.25} />
                {channel.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center px-4 pt-10 min-[700px]:pt-12 min-[700px]:pr-8">
          <div
            role="img"
            aria-label={`A phone showing a WhatsApp chat with Natour. Example messages: ${FEED.slice(0, 4)
              .map((m) => m.lead + m.text)
              .join(" ")}`}
            className="w-full max-w-[18.5rem] rounded-t-[2.6rem] bg-ink px-2.5 pt-2.5 shadow-[0_0_90px_-10px_rgb(140_100_255/0.6)] ring-1 ring-white/20"
          >
            <div aria-hidden className="overflow-hidden rounded-t-[2.1rem] bg-[#efeae2] text-[#111b21]">
              <div className="flex items-center gap-2.5 bg-[#f7f6f4] px-3 pt-8 pb-2.5">
                <ChevronLeftIcon className="size-5 text-[#00a884]" strokeWidth={2.25} />
                <span className="grid size-9 place-items-center rounded-full bg-violet-600 text-lg leading-none font-extrabold text-white">
                  n
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-[15px] leading-tight font-semibold">
                    Natour
                    <BadgeCheckIcon className="size-4 fill-[#00a884] text-white" />
                  </span>
                  <span className="block text-xs text-[#667781]">Business account</span>
                </span>
              </div>

              <div className="flex h-[19rem] flex-col justify-end overflow-hidden px-2.5 pt-3 pb-1">
                {visible.map((n) => (
                  <Bubble key={n} message={messageAt(n)} animate={live && n === count} />
                ))}
              </div>

              <div className="flex items-center gap-2 px-2.5 pb-4">
                <PlusIcon className="size-5 shrink-0 text-[#54656f]" />
                <span className="h-9 flex-1 rounded-full bg-white" />
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#00a884] text-white">
                  <SendHorizontalIcon className="size-4 translate-x-px fill-current" />
                </span>
              </div>
            </div>
          </div>
        </div>
       </div>
      </div>
    </section>
  );
}
