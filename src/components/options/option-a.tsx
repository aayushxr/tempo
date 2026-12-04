"use client";

import { ArrowRightIcon, BellRingIcon, MessageCircleIcon, MessageSquareTextIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { DemoForm } from "@/components/watch/demo-form";
import { temp } from "@/components/watch/ui";
import { cn } from "@/lib/utils";

import { ALERTS, HERO, PRICE, RECORD, UNITS } from "./content";
import { BackgroundVideo, DemoButton, HEADLINE_TEXT, Notification, QuestionList, ReadingPill, RotatingWord, TemperatureLog, useTick } from "./parts";

/**
 * Option A, after arkani.ai: a full-bleed photograph with the product floating on it,
 * then a pale canvas framed by thin rails, two-tone headings set light, and cards built
 * from pieces of the real product. One dark band carries the alerts.
 */

const CANVAS = "bg-[#faf9fc]";
/** Set light, as on arkani.ai: weight 400, tight tracking, and a muted second half in a <span>. */
const heading = "text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] font-normal tracking-[-0.035em] text-balance [&_span]:text-[#8a80ad]";
/** Arkani's two-layer card shadow, tinted violet. */
const SHADOW = "shadow-[0_8px_24px_-8px_rgb(34_16_79/0.12),0_2px_6px_rgb(34_16_79/0.05)]";

/**
 * A section on the framed canvas: two thin rails 1120px apart run its full height,
 * and a hairline with a tick at each rail marks where it starts.
 */
function Railed({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("relative isolate", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-[min(1120px,100%-32px)] -translate-x-1/2 border-x border-ink/[0.07]">
        <span className="absolute inset-x-0 top-0 h-px bg-ink/[0.07]" />
        <span className="absolute -top-[3px] -left-px h-[7px] w-px bg-ink" />
        <span className="absolute -top-[3px] -right-px h-[7px] w-px bg-ink" />
      </div>
      <div className="mx-auto w-[min(1120px,100%-32px)] px-5 sm:px-10 lg:px-14">{children}</div>
    </section>
  );
}

/** Over the photo, the logo sits on nothing. Once the page moves, it gathers into Arkani's frosted bar. */
function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-3">
      <a
        href="#"
        aria-label="natour, back to top"
        data-solid={solid}
        className={cn(
          "group pointer-events-auto relative isolate flex h-14 items-center rounded-2xl border border-transparent px-7 transition-[box-shadow,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-violet-600",
          "data-[solid=true]:border-white/95 data-[solid=true]:shadow-[0_0_0_1px_rgb(0_0_0/0.09),inset_0_1px_#fff,inset_0_-1px_rgb(255_255_255/0.55),0_6px_16px_-6px_rgb(20_20_40/0.16),0_24px_50px_-24px_rgb(20_20_40/0.45)]",
        )}
      >
        <span aria-hidden className="absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(rgb(255_255_255/0.72),rgb(240_237_250/0.5))] opacity-0 backdrop-blur-[30px] backdrop-saturate-[2.2] backdrop-brightness-[1.08] transition-opacity duration-300 group-data-[solid=true]:opacity-100" />
        <Image src="/brand/natour-logo-reverse.svg" alt="natour" width={88} height={20} priority className="h-5 w-[88px] group-data-[solid=true]:hidden" />
        <Image src="/brand/natour-logo.svg" alt="" width={88} height={20} priority className="hidden h-5 w-[88px] group-data-[solid=true]:block" />
      </a>
    </header>
  );
}

function Hero() {
  const tick = useTick(3200);
  const alert = tick % 3 !== 2;
  return (
    <section className="relative isolate flex min-h-[max(40rem,100svh)] flex-col overflow-hidden bg-ink text-white">
      <BackgroundVideo name="hero" eager className="absolute inset-0 -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(14_9_32/0.55),rgb(14_9_32/0.15)_35%,rgb(14_9_32/0.35)_60%,rgb(14_9_32/0.92))]" />

      {/* The product, floating over the kitchen: the alert as it lands, and the readings behind it. */}
      <div aria-hidden className="mx-auto mt-[18vh] flex w-full max-w-3xl flex-col items-center gap-3 px-4">
        <Notification className={cn("w-full max-w-md transition-[opacity,translate] duration-500", alert ? "opacity-100" : "translate-y-2 opacity-0")} />
        <div className="flex flex-wrap justify-center gap-2">
          <ReadingPill name="Walk-in chiller" value={alert ? "6.2°C" : "3.4°C"} alert={alert} />
          <ReadingPill name="Freezer" value="−18.4°C" />
          <ReadingPill name="Hot-hold" value="65.8°C" className="hidden sm:inline-flex" />
        </div>
      </div>

      <div className="mx-auto mt-auto w-full max-w-4xl px-4 pb-14 text-center sm:pb-16">
        <h1 className="mx-auto max-w-[16em] text-[clamp(2.25rem,4.2vw,3.6rem)] leading-[1.04] font-normal tracking-[-0.032em] text-[#f7f3ff]">
          <span className="sr-only">{HEADLINE_TEXT}</span>
          <span aria-hidden>
            {HERO.lead}{" "}
            <span className="whitespace-nowrap">
              <RotatingWord className="text-mint-400" />,
            </span>
            <br />
            {HERO.tail}
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{HERO.sub}</p>
        <DemoButton className="mt-7 inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/90 bg-[linear-gradient(rgb(255_255_255/0.9),rgb(240_237_250/0.75))] px-5 font-medium text-violet-950 shadow-[0_0_0_1px_rgb(0_0_0/0.13),inset_0_1px_#fff,0_6px_16px_-8px_rgb(20_20_40/0.25)] backdrop-blur-md transition-transform hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" />
      </div>
    </section>
  );
}

/** Today's readings, the way the dashboard lists them. */
function DashboardCard() {
  const tick = useTick(2400);
  const raised = tick % 4 === 1 || tick % 4 === 2;
  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_20px_50px_-30px_rgb(34_16_79/0.45)] ring-1 ring-line">
      <div className="flex items-center justify-between px-1 pb-3">
        <span className="text-sm font-bold">Today</span>
        <span className="tabular font-mono text-xs text-ink-muted">03:12</span>
      </div>
      <ul className="flex flex-col gap-2">
        {UNITS.map((unit, i) => {
          const on = raised && i === 0;
          return (
            <li key={unit.name} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 ring-1 transition-colors duration-300", on ? "bg-[#fff4f4] ring-breach/50" : "bg-surface ring-transparent")}>
              <span className="flex-1 text-sm font-semibold">{unit.name}</span>
              <span className={cn("tabular font-mono text-lg font-semibold", on && "text-breach")}>{on ? "6.2" : temp(unit.value)}°C</span>
              <span className={cn("flex w-[4.75rem] items-center justify-center gap-1 rounded-full py-1 text-[11px] font-bold", on ? "bg-breach text-white" : "bg-mint-100 text-safe")}>
                {on && <BellRingIcon aria-hidden className="size-3" strokeWidth={2.5} />}
                {on ? "Alert" : "In range"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Record() {
  return (
    <Railed className="pt-16 pb-12 lg:pt-20 lg:pb-14">
      <p className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-3 text-sm font-semibold text-safe ring-1 ring-line">
        <ShieldCheckIcon aria-hidden className="size-4" strokeWidth={2.25} />
        {RECORD.badge}
      </p>
      <h2 className={cn(heading, "mt-5 max-w-3xl")}>
        Natour watches every temperature <span>in your kitchen.</span>
      </h2>

      <div className="mt-10 grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <article className={cn("flex flex-col rounded-[1.25rem] bg-gradient-to-b from-[#f1eefa] to-[#f7f6fb] p-5 ring-1 ring-ink/[0.06] sm:p-7", SHADOW)}>
          <DashboardCard />
          <h3 className="mt-7 text-lg font-medium tracking-[-0.01em]">Every reading, live</h3>
          <p className="mt-1 text-ink-muted">Every fridge, freezer and hot-hold on one screen.</p>
        </article>
        <article className={cn("relative flex flex-col overflow-hidden rounded-[1.25rem] ring-1 ring-ink/[0.06]", SHADOW)}>
          <Image src="/photos/steel.jpg" alt="A clean commercial kitchen with stainless steel counters." fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          <div className="relative flex flex-1 items-center justify-center p-8">
            <TemperatureLog className="w-60 rotate-2" />
          </div>
          <div className="relative bg-white/85 px-6 py-5 backdrop-blur-md sm:px-7">
            <h3 className="text-lg font-medium tracking-[-0.01em]">Signed off every month</h3>
            <p className="mt-1 text-ink-muted">Ready to show an inspector.</p>
          </div>
        </article>
      </div>
    </Railed>
  );
}

const CHANNEL_ICONS = [MessageCircleIcon, MessageSquareTextIcon, PhoneIcon];

/** The pale page breaking up into violet dots as it turns dark (or back again, `flip`). */
function Dither({ flip }: { flip?: boolean }) {
  return (
    <div aria-hidden className={cn("relative h-24 bg-[#faf9fc] sm:h-32", flip && "rotate-180")}>
      <div className="absolute inset-0 bg-[radial-gradient(circle,#22104f_1.5px,transparent_1.7px)] bg-[length:7px_7px] [mask-image:linear-gradient(to_bottom,transparent,black_85%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-violet-950" />
    </div>
  );
}

function Alerts() {
  return (
    <section className="relative bg-violet-950 text-white">
      <Dither />
      <div className="mx-auto w-[min(1120px,100%-32px)] px-1 pt-10 pb-16 sm:px-10 lg:px-14 lg:pb-20">
        <h2 className={cn(heading, "text-center")}>{ALERTS.heading}</h2>

        <div className="relative mt-12 overflow-hidden rounded-[1.75rem] p-2 ring-1 ring-white/15">
          <div className="relative overflow-hidden rounded-[1.4rem]">
            <BackgroundVideo name="team" className="absolute inset-0" />
            <div aria-hidden className="absolute inset-0 bg-[#140a33]/55" />
            <ol className="relative grid gap-8 px-6 py-14 sm:grid-cols-3 sm:gap-4 sm:px-10 sm:py-20">
              {[
                { icon: BellRingIcon, text: ALERTS.points[0] },
                { icon: MessageCircleIcon, text: "The alert reaches your phone." },
                { icon: ArrowRightIcon, text: ALERTS.points[1] },
              ].map((step, i) => (
                <li key={step.text} className="relative flex flex-col items-center text-center">
                  {i > 0 && <span aria-hidden className="absolute top-10 right-1/2 hidden w-full border-t border-dashed border-white/40 sm:block" />}
                  <span className="relative grid size-20 place-items-center rounded-[1.4rem] bg-white/90 text-violet-700 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur">
                    <step.icon aria-hidden className="size-8" strokeWidth={1.75} />
                  </span>
                  <p className="mt-5 max-w-[16rem] text-[17px] leading-snug font-medium text-balance">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ul aria-label="Alerts are sent by" className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-violet-200">
          {ALERTS.channels.map((channel, i) => {
            const Icon = CHANNEL_ICONS[i];
            return (
              <li key={channel} className="flex items-center gap-2 font-medium">
                <Icon aria-hidden className="size-4" strokeWidth={2} />
                {channel}
              </li>
            );
          })}
        </ul>
      </div>
      <Dither flip />
    </section>
  );
}

function Price() {
  return (
    <Railed className="pt-16 pb-12 lg:pt-20 lg:pb-14">
     <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
      <div>
        <h2 className={heading}>
          {PRICE.heading}, <span>for {PRICE.amount} {PRICE.per}.</span>
        </h2>
        <ul className="mt-8 max-w-md divide-y divide-line border-y border-line">
          {PRICE.included.map((item) => (
            <li key={item} className="py-3 text-lg font-medium">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-ink-muted">{PRICE.extra}</p>
      </div>
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-[1.25rem] ring-1 ring-ink/[0.06]", SHADOW)}>
        <BackgroundVideo name="night" className="absolute inset-0" />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
          <ReadingPill name="Main fridge" value="3.6°C" />
          <ReadingPill name="Freezer" value="−18.4°C" />
        </div>
      </div>
     </div>
    </Railed>
  );
}

function Questions() {
  return (
    <Railed className="pt-16 pb-12 lg:pt-20 lg:pb-14">
     <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className={heading}>
          Commonly asked <span>questions</span>
        </h2>
        <DemoButton className="mt-6 inline-flex h-10 items-center rounded-[10px] bg-ink px-4 text-sm font-medium text-white transition-colors hover:bg-violet-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600" />
      </div>
      <div className={cn("rounded-[1.25rem] bg-white px-6 ring-1 ring-ink/[0.06] sm:px-8", SHADOW)}>
        <QuestionList numbered className="border-t-0 [&>details:last-child]:border-b-0" />
      </div>
     </div>
    </Railed>
  );
}

function Contact() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="relative isolate overflow-hidden px-4 py-24 sm:py-28">
      <BackgroundVideo name="range" className="absolute inset-0 -z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#faf9fc,rgb(250_249_252/0.55)_30%,rgb(20_10_51/0.35))]" />
      <h2 id="demo-title" className="text-center text-[clamp(2.2rem,3.8vw,3.25rem)] leading-[1.04] font-normal tracking-[-0.038em]">
        Contact us now
      </h2>
      <div className="mx-auto mt-10 max-w-[25rem]">
        <DemoForm />
      </div>
    </section>
  );
}

export function OptionA() {
  return (
    <div className={cn("flex-1", CANVAS)}>
      <Header />
      <main>
        <Hero />
        <Record />
        <Alerts />
        <Price />
        <Questions />
        <Contact />
      </main>
      <footer className="mx-auto flex w-[min(1120px,100%-32px)] items-center justify-between gap-6 px-5 py-8 text-sm text-ink-muted sm:px-10 lg:px-14">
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
