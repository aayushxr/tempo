"use client";

import { BellRingIcon, CheckIcon, MessageCircleIcon, MessageSquareTextIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { DemoForm } from "@/components/watch/demo-form";
import { temp } from "@/components/watch/ui";
import { cn } from "@/lib/utils";

import { ALERTS, HERO, PRICE, RECORD } from "./content";
import { Bubble, DemoButton, HEADLINE_TEXT, MESSAGES, Notification, QuestionList, RotatingWord, TemperatureLog, useTick } from "./parts";

/**
 * Option C, "control room": a dark violet instrument panel led by the product itself.
 * Readings are set in mono and line up like instruments; colour only ever means status
 * (mint in range, red on alert). Real photographs come in as wide bands between panels.
 */

const BG = "bg-[#150b33]";
const panel = "rounded-[1.25rem] bg-white/[0.04] ring-1 ring-white/10";
const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const heading = "text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance";

type Tile = { name: string; base: number; swing: number; limit: number; above: boolean; label: string };

const TILES: Tile[] = [
  { name: "Walk-in chiller", base: 3.1, swing: 0.2, limit: 5, above: true, label: "5°C limit" },
  { name: "Main fridge", base: 3.6, swing: 0.25, limit: 5, above: true, label: "5°C limit" },
  { name: "Freezer", base: -18.4, swing: 0.4, limit: -15, above: true, label: "−15°C limit" },
  { name: "Hot-hold", base: 65.8, swing: 0.6, limit: 63, above: false, label: "63°C minimum" },
  { name: "Prep fridge", base: 2.8, swing: 0.2, limit: 5, above: true, label: "5°C limit" },
  { name: "Cold room", base: 1.9, swing: 0.15, limit: 5, above: true, label: "5°C limit" },
];

/** A short wiggle for each tile's line, the same on the server and the client. */
const spark = (seed: number) =>
  Array.from({ length: 24 }, (_, i) => 0.5 + 0.28 * Math.sin(i / 2.2 + seed) + 0.12 * Math.sin(i * 1.3 + seed * 2))
    // Rounded, so the server and the browser write exactly the same path.
    .map((y, i) => `${i === 0 ? "M" : "L"}${((i / 23) * 100).toFixed(1)} ${((1 - y) * 30).toFixed(1)}`)
    .join(" ");

function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header data-solid={solid} className="fixed inset-x-0 top-0 z-40 border-b border-transparent transition-colors duration-300 data-[solid=true]:border-white/10 data-[solid=true]:bg-[#150b33]">
      <div className={cn(wrap, "flex h-16 items-center")}>
        <a href="#" aria-label="natour, back to top" className="-my-2.5 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Image src="/brand/natour-logo-reverse.svg" alt="natour" width={96} height={22} priority className="h-[22px] w-[96px]" />
        </a>
      </div>
    </header>
  );
}

/** The live dashboard: six units, one of which goes over its limit every so often. */
function Dashboard() {
  const tick = useTick(1600);
  // Every eight ticks the walk-in chiller climbs for three of them; at the second, the WhatsApp goes out.
  const phase = tick % 8;
  const climbing = phase >= 2 && phase <= 4;
  return (
    <div className="relative">
      <div className={cn(panel, "p-3 sm:p-4")}>
        <div className="flex items-center justify-between px-2 pb-3 text-sm">
          <span className="font-semibold">Today</span>
          <span className="flex items-center gap-2 text-white/55">
            <span className="size-1.5 rounded-full bg-mint-400" />
            <span className="tabular font-mono">6 sensors</span>
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
          {TILES.map((tile, i) => {
            const alert = climbing && i === 0;
            const value = alert ? 5.6 + (phase - 2) * 0.4 : tile.base + tile.swing * Math.sin(tick / 2 + i);
            return (
              <li
                key={tile.name}
                className={cn(
                  "rounded-xl p-3 ring-1 transition-colors duration-300 sm:p-4",
                  alert ? "bg-breach/15 ring-breach/70" : "bg-white/[0.03] ring-white/10",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-medium text-white/70 sm:text-sm">{tile.name}</span>
                  {alert ? (
                    <span className="flex items-center gap-1 rounded-full bg-breach px-2 py-0.5 text-[11px] font-bold">
                      <BellRingIcon aria-hidden className="size-3" strokeWidth={2.5} />
                      Alert
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-mint-400">
                      <CheckIcon aria-hidden className="size-3" strokeWidth={3} />
                      <span className="hidden sm:inline">In range</span>
                    </span>
                  )}
                </div>
                <p className={cn("tabular mt-2 font-mono text-2xl font-medium sm:text-3xl", alert && "text-[#ff8a8d]")}>
                  {temp(value)}
                  <span className="text-[0.55em] text-white/50">°C</span>
                </p>
                <svg aria-hidden viewBox="0 0 100 30" preserveAspectRatio="none" className="mt-2 h-7 w-full overflow-visible">
                  <path d={spark(i * 1.7)} fill="none" className={alert ? "stroke-[#ff8a8d]" : "stroke-violet-400"} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <p className="mt-1 font-mono text-[10px] text-white/40 sm:text-[11px]">{tile.label}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <Notification
        className={cn(
          "absolute -right-2 -bottom-6 w-[min(22rem,88%)] transition-[opacity,translate] duration-500 sm:-right-6",
          phase >= 3 && phase <= 6 ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      />
    </div>
  );
}

function Hero() {
  return (
    <section className={cn(wrap, "pt-32 pb-24 text-center sm:pt-40")}>
      <h1 className="mx-auto max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[1] font-semibold tracking-[-0.045em]">
        <span className="sr-only">{HEADLINE_TEXT}</span>
        <span aria-hidden>
          {HERO.lead}{" "}
          <span className="whitespace-nowrap">
            <RotatingWord className="text-violet-300" />,
          </span>
          <br />
          {HERO.tail}
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg text-violet-200">{HERO.sub}</p>
      <DemoButton className="mt-8 inline-flex h-12 items-center rounded-xl bg-white px-6 font-semibold text-violet-950 transition-colors hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" />
      <div className="mt-16 text-left">
        <Dashboard />
      </div>
    </section>
  );
}

/** A wide photograph between panels, with one live reading set over it. */
function PhotoBand({ src, alt, reading }: { src: string; alt: string; reading: string }) {
  return (
    <figure className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[21/9]">
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#150b33] via-transparent to-[#150b33]" />
      <figcaption className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-4 py-2 font-mono text-sm whitespace-nowrap backdrop-blur-md sm:bottom-10">
        {reading}
      </figcaption>
    </figure>
  );
}

const CHANNEL_ICONS = [MessageCircleIcon, MessageSquareTextIcon, PhoneIcon];

function Features() {
  const tick = useTick(2600);
  const shown = MESSAGES.slice(0, (tick % MESSAGES.length) + 1).slice(-2);
  return (
    <section className={cn(wrap, "py-24")}>
      <p className="inline-flex items-center gap-2 rounded-full bg-mint-400/10 py-1.5 pr-4 pl-3 text-sm font-semibold text-mint-400 ring-1 ring-mint-400/30">
        <ShieldCheckIcon aria-hidden className="size-4" strokeWidth={2.25} />
        {RECORD.badge}
      </p>
      <h2 className={cn(heading, "mt-5 max-w-3xl")}>{RECORD.heading}</h2>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <article className={cn(panel, "flex flex-col overflow-hidden")}>
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">{ALERTS.heading}</h3>
            <ol className="mt-4 flex flex-col gap-2 text-violet-200">
              {ALERTS.points.map((point, i) => (
                <li key={point} className="flex gap-3">
                  <span className="tabular font-mono text-white/40">0{i + 1}</span>
                  {point}
                </li>
              ))}
            </ol>
            <ul aria-label="Alerts are sent by" className="mt-5 flex flex-wrap gap-2">
              {ALERTS.channels.map((channel, i) => {
                const Icon = CHANNEL_ICONS[i];
                return (
                  <li key={channel} className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5 text-sm font-medium ring-1 ring-white/10">
                    <Icon aria-hidden className="size-3.5 text-violet-300" strokeWidth={2} />
                    {channel}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mx-6 mt-auto mb-6 flex min-h-44 flex-col justify-end gap-2 rounded-2xl bg-[#efeae2] p-3 sm:mx-8 sm:mb-8">
            {shown.map((message) => (
              <Bubble key={message.time} {...message} className="animate-in fade-in slide-in-from-bottom-1 duration-300" />
            ))}
          </div>
        </article>

        <article className={cn(panel, "flex flex-col overflow-hidden")}>
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">Signed off every month</h3>
            <p className="mt-4 text-violet-200">Ready to show an inspector.</p>
          </div>
          <div className="relative mt-auto flex min-h-72 items-end justify-center overflow-hidden px-6 pt-4">
            <Image src="/photos/steel.jpg" alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover opacity-40" />
            <TemperatureLog className="relative w-64 translate-y-6 rotate-2" />
          </div>
        </article>
      </div>
    </section>
  );
}

function Price() {
  return (
    <section className={cn(wrap, "py-24")}>
      <div className={cn(panel, "grid gap-10 p-6 sm:p-10 md:grid-cols-[1fr_1.1fr] md:items-center lg:p-14")}>
        <div>
          <h2 className={heading}>{PRICE.heading}</h2>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="tabular font-mono text-[clamp(3rem,7vw,5rem)] leading-none font-medium tracking-[-0.04em]">{PRICE.amount}</span>
            <span className="text-lg text-violet-200">{PRICE.per}</span>
          </p>
          <p className="mt-6 text-violet-200">{PRICE.extra}</p>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {PRICE.included.map((item) => (
            <li key={item} className="flex items-center gap-4 py-4 text-lg font-medium">
              <CheckIcon aria-hidden className="size-4 text-violet-300" strokeWidth={2.75} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className={cn(wrap, "grid gap-10 py-24 lg:grid-cols-[1fr_1.5fr]")}>
      <h2 className={heading}>Commonly asked questions</h2>
      <QuestionList tone="dark" />
    </section>
  );
}

function Contact() {
  return (
    <section id="demo" aria-labelledby="demo-title" className={cn(wrap, "py-24")}>
      <div className="relative isolate overflow-hidden rounded-[1.75rem] px-4 py-16 ring-1 ring-white/10 sm:py-20">
        <Image src="/photos/line.jpg" alt="" fill sizes="(min-width: 1152px) 1104px, 100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#150b33]/80" />
        <h2 id="demo-title" className={cn(heading, "text-center")}>
          Contact us now
        </h2>
        <div className="mx-auto mt-10 max-w-[25rem]">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}

export function OptionC() {
  return (
    <div className={cn("flex-1 text-white", BG)}>
      <Header />
      <main>
        <Hero />
        <PhotoBand src="/photos/pass.jpg" alt="Chefs working the pass during evening service." reading="Main fridge  3.6°C  in range" />
        <Features />
        <PhotoBand src="/photos/range.jpg" alt="A chef cooking at the range in a commercial kitchen." reading="Hot-hold  65.8°C  in range" />
        <Price />
        <Questions />
        <Contact />
      </main>
      <footer className={cn(wrap, "flex items-center justify-between gap-6 py-8 text-sm text-white/55")}>
        <Image src="/brand/natour-logo-reverse.svg" alt="natour" width={88} height={20} className="h-5 w-[88px]" />
        <span className="flex items-center gap-5">
          <a href="/privacy" className="hover:text-white hover:underline">
            Privacy policy
          </a>
          © 2026 Natour
        </span>
      </footer>
    </div>
  );
}
