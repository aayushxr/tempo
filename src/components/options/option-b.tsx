"use client";

import { MessageCircleIcon, MessageSquareTextIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";
import Image from "next/image";

import { DemoForm } from "@/components/watch/demo-form";
import { buttons } from "@/components/watch/ui";
import { cn } from "@/lib/utils";

import { ALERTS, HERO, PRICE, RECORD } from "./content";
import { Bubble, DemoButton, HEADLINE_TEXT, MESSAGES, QuestionList, ReadingPill, RotatingWord, TemperatureLog, useTick } from "./parts";

/**
 * Option B, "field report": a light, editorial page led by photographs of real kitchens.
 * Every picture carries a caption like a magazine (Fig. 01 …), sections are split by
 * hairlines instead of cards, and violet is kept for the one button on each screen.
 */

const PAPER = "bg-[#fbfaf7]";
const wrap = "mx-auto w-full max-w-[80rem] px-5 sm:px-8";
const heading = "text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance";

/** A small mono caption under a picture. */
function Fig({ n, children, className }: { n: string; children: React.ReactNode; className?: string }) {
  return (
    <figcaption className={cn("mt-3 flex gap-3 font-mono text-[11px] tracking-[0.04em] text-ink-muted uppercase", className)}>
      <span className="text-ink">Fig. {n}</span>
      <span>{children}</span>
    </figcaption>
  );
}

/** A section label: number, name, and a hairline to the edge. */
function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="mb-10 flex items-center gap-4 font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase">
      <span className="text-violet-600">{n}</span>
      {children}
      <span aria-hidden className="h-px flex-1 bg-line" />
    </p>
  );
}

function Header() {
  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 border-b border-line/80 backdrop-blur-md", "bg-[#fbfaf7]/85")}>
      <div className={cn(wrap, "flex h-16 items-center")}>
        <a href="#" aria-label="natour, back to top" className="-my-2.5 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600">
          <Image src="/brand/natour-logo.svg" alt="natour" width={96} height={22} priority className="h-[22px] w-[96px]" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const tick = useTick(2000);
  const reading = (3.1 + 0.1 * Math.sin(tick / 1.7)).toFixed(1);
  return (
    <section className={cn(wrap, "grid gap-10 pt-28 pb-16 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-32 lg:pb-24")}>
      <div className="lg:col-span-6 lg:pb-6">
        <p className="font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase">Temperature monitoring · Qatar</p>
        <h1 className="mt-6 text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
          <span className="sr-only">{HEADLINE_TEXT}</span>
          <span aria-hidden>
            {HERO.lead}
            <br />
            <span className="whitespace-nowrap">
              <RotatingWord className="text-violet-600" />,
            </span>
            <br />
            {HERO.tail}
          </span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">{HERO.sub}</p>
        <DemoButton className={cn(buttons.primary, "mt-8")} />
      </div>
      <figure className="lg:col-span-6">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[5/4] lg:aspect-[4/5]">
          <Image src="/photos/range.jpg" alt="A chef cooking at the range in a commercial kitchen." fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[70%_50%]" />
          <ReadingPill name="Walk-in chiller" value={`${reading}°C`} className="absolute top-5 left-5" />
        </div>
        <Fig n="01">Walk-in chiller, {reading}°C, read every minute</Fig>
      </figure>
    </section>
  );
}

function Record() {
  return (
    <section className={cn(wrap, "py-16 lg:py-24")}>
      <Label n="01">The record</Label>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-safe">
            <ShieldCheckIcon aria-hidden className="size-4" strokeWidth={2.25} />
            {RECORD.badge}
          </p>
          <h2 className={cn(heading, "mt-4")}>{RECORD.heading}</h2>
        </div>
        <figure className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
            <Image src="/photos/steel.jpg" alt="A clean commercial kitchen with stainless steel counters." fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            <div className="absolute inset-y-0 right-[6%] flex items-center">
              <TemperatureLog className="w-56 -rotate-2 sm:w-64" />
            </div>
          </div>
          <Fig n="02">The monthly temperature log, signed off by Natour</Fig>
        </figure>
      </div>
    </section>
  );
}

const CHANNEL_ICONS = [MessageCircleIcon, MessageSquareTextIcon, PhoneIcon];

function Alerts() {
  const tick = useTick(2600);
  const shown = MESSAGES.slice(0, (tick % MESSAGES.length) + 1).slice(-3);
  return (
    <section className={cn(wrap, "py-16 lg:py-24")}>
      <Label n="02">The alert</Label>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className={heading}>{ALERTS.heading}</h2>
          {/* The two steps as a short timeline. */}
          <ol className="relative mt-10 flex flex-col gap-8 border-l border-line pl-8">
            {ALERTS.points.map((point, i) => (
              <li key={point} className="relative">
                <span className="absolute top-0.5 -left-[2.6rem] grid size-5 place-items-center rounded-full bg-[#fbfaf7] font-mono text-[11px] font-semibold text-violet-600 ring-1 ring-violet-600">
                  {i + 1}
                </span>
                <p className="text-xl leading-snug font-medium text-balance">{point}</p>
              </li>
            ))}
          </ol>
          <ul aria-label="Alerts are sent by" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-ink-muted">
            {ALERTS.channels.map((channel, i) => {
              const Icon = CHANNEL_ICONS[i];
              return (
                <li key={channel} className="flex items-center gap-2 font-medium">
                  <Icon aria-hidden className="size-4 text-ink" strokeWidth={2} />
                  {channel}
                </li>
              );
            })}
          </ul>
        </div>
        <figure className="lg:col-span-7">
          <div className="relative isolate grid aspect-[4/5] place-items-end overflow-hidden rounded-sm p-5 sm:aspect-[16/11] sm:p-8">
            <Image src="/photos/night.jpg" alt="A chef working alone in a dark kitchen late at night." fill sizes="(min-width: 1024px) 58vw, 100vw" className="-z-10 object-cover object-[50%_35%]" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div aria-live="off" className="flex w-full max-w-sm flex-col items-start gap-2 justify-self-start rounded-2xl bg-[#efeae2]/95 p-3 backdrop-blur">
              <p className="flex items-center gap-2 px-1 pb-1 text-sm font-semibold text-[#111b21]">
                <span className="grid size-6 place-items-center rounded-full bg-violet-600 text-xs font-extrabold text-white">n</span>
                Natour
              </p>
              {shown.map((message) => (
                <Bubble key={message.time} {...message} className="animate-in fade-in slide-in-from-bottom-1 duration-300" />
              ))}
            </div>
          </div>
          <Fig n="03">Alerts on WhatsApp, at any hour</Fig>
        </figure>
      </div>
    </section>
  );
}

function Price() {
  return (
    <section className={cn(wrap, "py-16 lg:py-24")}>
      <Label n="03">{PRICE.heading}</Label>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <figure className="order-last lg:order-first lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[4/5]">
            <Image src="/photos/prep.jpg" alt="A chef chopping vegetables at a prep station." fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-[60%_50%]" />
          </div>
          <Fig n="04">Installed by our team, nothing wired in</Fig>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="flex items-baseline gap-3">
            <span className="text-[clamp(3.5rem,8vw,6.5rem)] leading-none font-semibold tracking-[-0.05em]">{PRICE.amount}</span>
            <span className="text-xl font-medium text-ink-muted">{PRICE.per}</span>
          </p>
          <ul className="mt-10 border-t border-ink">
            {PRICE.included.map((item, i) => (
              <li key={item} className="flex items-baseline gap-6 border-b border-line py-4 text-xl font-medium">
                <span className="tabular w-6 font-mono text-xs text-ink-subtle">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-ink-muted">{PRICE.extra}</p>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className={cn(wrap, "py-16 lg:py-24")}>
      <Label n="04">Questions</Label>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 className={cn(heading, "lg:col-span-5")}>Commonly asked questions</h2>
        <QuestionList numbered className="lg:col-span-7" />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="bg-violet-950 text-white">
      <div className={cn(wrap, "grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-24")}>
        <div className="lg:col-span-6">
          <h2 id="demo-title" className="text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
            Contact
            <br />
            us now
          </h2>
          <figure className="mt-10 hidden lg:block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
              <Image src="/photos/plating.jpg" alt="A chef finishing a plate with sauce." fill sizes="40vw" className="object-cover" />
            </div>
          </figure>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}

export function OptionB() {
  return (
    <div className={cn("flex-1 text-ink", PAPER)}>
      <Header />
      <main>
        <Hero />
        <Record />
        <Alerts />
        <Price />
        <Questions />
        <Contact />
      </main>
      <footer className={cn(wrap, "flex items-center justify-between gap-6 py-8 text-sm text-ink-muted")}>
        <Image src="/brand/natour-logo.svg" alt="natour" width={88} height={20} className="h-5 w-[88px]" />
        <span className="flex items-center gap-5">
          <a href="/privacy" className="hover:text-ink hover:underline">
            Privacy policy
          </a>
          © 2026 Natour
        </span>
      </footer>
    </div>
  );
}
