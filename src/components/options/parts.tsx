"use client";

import { BellRingIcon, CheckIcon, MessageCircleIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { openDemo } from "@/components/watch/demo-dialog";
import { cn } from "@/lib/utils";

import { HERO, LOG_ROWS, QUESTIONS } from "./content";

/** A counter that steps every `ms` while the page is visible. It holds at 0 when motion is reduced. */
export function useTick(ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setTick((t) => t + 1);
    }, ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return tick;
}

/**
 * A silent, looping clip used like a photograph. It plays only while on screen, and
 * holds on its first frame (the poster) when the visitor has asked for less motion.
 */
export function BackgroundVideo({ name, className, eager }: { name: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      poster={`/video/${name}.jpg`}
      src={`/video/${name}.mp4`}
      className={cn("size-full object-cover", className)}
    />
  );
}

/** The headline's changing word: one appliance at a time. */
export function RotatingWord({ className }: { className?: string }) {
  const tick = useTick(2600);
  const word = HERO.words[tick % HERO.words.length];
  return (
    <span key={word} className={cn("inline-block animate-in fade-in slide-in-from-bottom-2 duration-500", className)}>
      {word}
    </span>
  );
}

/** The screen-reader version of the headline, which doesn't change. */
export const HEADLINE_TEXT = "Watching every fridge, freezer and hot-hold in your kitchen, at 3am.";

export function DemoButton({ className, children = "Book a demo" }: { className?: string; children?: React.ReactNode }) {
  return (
    <a href="#demo" onClick={openDemo} className={className}>
      {children}
    </a>
  );
}

/** Example WhatsApp alerts, newest last. */
export const MESSAGES = [
  { lead: "Alert raised.", text: "Walk-in chiller is at 6.2°C, above its 5°C limit. Check the door is closed.", time: "03:12" },
  { lead: "Escalated to the manager.", text: "Walk-in chiller is still at 6.4°C.", time: "03:22" },
  { lead: "Alert raised.", text: "Hot-hold is at 59°C, below its 63°C limit.", time: "12:40" },
  { lead: "Freezer is climbing.", text: "−15.5°C and rising. Its limit is −15°C.", time: "16:05" },
];

/** One WhatsApp message from Natour, drawn the way WhatsApp draws it. */
export function Bubble({ lead, text, time, className }: { lead: string; text: string; time: string; className?: string }) {
  return (
    <p className={cn("w-fit max-w-[92%] rounded-xl rounded-tl-sm bg-white px-3 pt-2 pb-1.5 text-[13.5px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]", className)}>
      <strong className="font-semibold">{lead}</strong> {text}
      <span className="tabular mt-0.5 block text-right text-[10.5px] text-[#667781]">{time}</span>
    </p>
  );
}

/** A notification as it lands on a locked phone. */
export function Notification({ className, lead = "Alert raised.", text = "Walk-in chiller is at 6.2°C, above its 5°C limit." }: { className?: string; lead?: string; text?: string }) {
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl bg-white/80 p-3 text-ink shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] ring-1 ring-white/60 backdrop-blur-xl", className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#25d366] text-white">
        <MessageCircleIcon aria-hidden className="size-5 fill-current" />
      </span>
      <span className="min-w-0 text-[13px] leading-snug">
        <span className="flex justify-between gap-3 text-xs text-ink-muted">
          <span className="font-semibold text-ink">Natour</span>now
        </span>
        <strong className="font-semibold">{lead}</strong> {text}
      </span>
    </div>
  );
}

/** A reading as a small pill, red with a bell when it has passed its limit. */
export function ReadingPill({ name, value, alert, className }: { name: string; value: string; alert?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 text-sm font-semibold whitespace-nowrap shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45)]",
        alert ? "bg-breach text-white" : "bg-white text-ink",
        className,
      )}
    >
      {alert ? <BellRingIcon aria-hidden className="size-4" strokeWidth={2.25} /> : <CheckIcon aria-hidden className="size-4 text-safe" strokeWidth={2.75} />}
      {name}
      <span className="tabular font-mono font-medium">{value}</span>
    </span>
  );
}

/** The monthly temperature log Natour signs off. */
export function TemperatureLog({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-lg bg-paper text-ink shadow-[0_30px_60px_-24px_rgb(34_16_79/0.5)] ring-1 ring-line", className)}>
      <div aria-hidden className="h-1.5 bg-violet-600" />
      <div className="px-6 pt-4 pb-5">
        <div className="flex items-center justify-between">
          <Image src="/brand/natour-logo.svg" alt="natour" width={70} height={16} className="h-4 w-[70px]" />
          <span className="tabular font-mono text-[11px] text-ink-muted">Dec 2026</span>
        </div>
        <p className="mt-3 text-xl leading-tight font-extrabold tracking-[-0.02em]">Temperature log</p>
        <p className="text-xs font-semibold text-ink-muted">Your restaurant</p>
        <ul className="mt-3 border-t border-line">
          {LOG_ROWS.map((row) => (
            <li key={row.name} className="flex items-center gap-2 border-b border-line py-2">
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-mint-100 text-safe">
                <CheckIcon aria-hidden className="size-2.5" strokeWidth={3.5} />
              </span>
              <span className="flex-1 text-[13px] font-bold">{row.name}</span>
              <span className="tabular font-mono text-[11px] text-ink-muted">{row.limit}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 text-[11px] text-ink-muted">All readings logged, all alerts closed.</p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <span>
            <svg aria-hidden viewBox="0 0 120 34" className="h-8 w-[7.5rem] text-violet-700">
              <path d="M4 24c8-14 14-18 16-12s-6 14-2 12 10-16 14-14-2 12 2 12 8-10 12-10 0 8 4 8 10-6 16-8 18-2 26-6 16-4 22-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="block border-t border-ink/30 pt-1 text-[11px] text-ink-muted">
              Signed off by <span className="font-bold text-ink">Natour</span>
            </span>
          </span>
        </div>
      </div>
      <figcaption className="sr-only">A monthly temperature log, every unit in range, signed off by Natour.</figcaption>
    </figure>
  );
}

/** The questions as an open/close list. `numbered` puts 01, 02… in front of each. */
export function QuestionList({ numbered, tone = "light", className }: { numbered?: boolean; tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <div className={cn("border-t", dark ? "border-white/15" : "border-line", className)}>
      {QUESTIONS.map((item, i) => (
        <details key={item.q} className={cn("group border-b", dark ? "border-white/15" : "border-line")}>
          <summary className="flex cursor-pointer list-none items-center gap-5 py-5 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 [&::-webkit-details-marker]:hidden">
            {numbered && <span className={cn("tabular w-6 font-mono text-sm font-medium", dark ? "text-white/45" : "text-ink-subtle")}>{String(i + 1).padStart(2, "0")}</span>}
            <span className="flex-1">{item.q}</span>
            <PlusIcon aria-hidden className={cn("size-5 shrink-0 transition-transform duration-200 group-open:rotate-45", dark ? "text-violet-300" : "text-violet-600")} strokeWidth={2} />
          </summary>
          <p className={cn("max-w-2xl pb-6 leading-relaxed", numbered && "pl-11", dark ? "text-violet-200" : "text-ink-muted")}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
