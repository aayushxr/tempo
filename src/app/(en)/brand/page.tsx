import type { Metadata } from "next";
import Image from "next/image";

/** An internal reference page: kept out of search, and not presented as the home page or its translation. */
export const metadata: Metadata = {
  title: "natour brand kit",
  robots: { index: false, follow: false },
  alternates: { canonical: "/brand", languages: {} },
};

const violet = [
  ["50", "#F4F1FF"],
  ["100", "#EAE4FF"],
  ["200", "#D6CBFF"],
  ["300", "#B9A5FF"],
  ["400", "#9775FF"],
  ["500", "#7A4DFA"],
  ["600", "#6634EE"],
  ["700", "#5426D2"],
  ["800", "#4521AA"],
  ["900", "#3A1F87"],
  ["950", "#22104F"],
] as const;

const neutrals = [
  ["Ink", "#16112B", "Headings, body"],
  ["Ink Muted", "#5F5A73", "Secondary text"],
  ["Line", "#E6E3EF", "Borders"],
  ["Surface", "#F7F6FB", "Cards, sections"],
  ["Paper", "#FFFFFF", "Page"],
  ["Mint", "#2DD4A0", "In-range accent"],
] as const;

const logos = [
  { file: "natour-logo.svg", name: "Primary", bg: "bg-paper", w: 221, h: 51 },
  {
    file: "natour-logo-reverse.svg",
    name: "Reverse",
    bg: "bg-violet-950",
    w: 221,
    h: 51,
  },
  { file: "natour-logo-mono.svg", name: "Mono", bg: "bg-paper", w: 221, h: 51 },
  { file: "natour-logo-ar.svg", name: "Arabic", bg: "bg-paper", w: 159, h: 79 },
  {
    file: "natour-logo-bilingual.svg",
    name: "Bilingual",
    bg: "bg-surface",
    w: 418,
    h: 79,
  },
] as const;

const sensors = [
  {
    name: "Walk-in chiller",
    area: "Main kitchen",
    temp: "3.2",
    band: "0–5°C",
    status: "In range",
    tone: "safe",
  },
  {
    name: "Freezer 2",
    area: "Pastry",
    temp: "-14.6",
    band: "≤ -18°C",
    status: "Drifting",
    tone: "warn",
  },
  {
    name: "Prep fridge",
    area: "Pass",
    temp: "6.1",
    band: "0–5°C",
    status: "Out of range",
    tone: "breach",
  },
] as const;

const toneClass = {
  safe: "bg-safe/10 text-safe",
  warn: "bg-warn/15 text-warn-ink",
  breach: "bg-breach/10 text-breach",
} as const;

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-14">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-violet-600">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-[-0.02em]">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function BrandPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 sm:px-8">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 py-8">
        <Image
          src="/brand/natour-logo.svg"
          alt="Natour"
          width={139}
          height={32}
          priority
        />
        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700">
          Brand kit v1.2 · draft
        </span>
      </header>

      {/* Hero / name story */}
      <section className="grid gap-8 rounded-[var(--radius-card)] bg-violet-950 p-8 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-violet-300">
            The name
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Always on watch.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-violet-100">
            <span
              lang="ar"
              dir="rtl"
              className="font-arabic font-semibold text-white"
            >
              ناطور
            </span>{" "}
            (nāṭūr) is the Arabic word for a watchman: the person who guards the
            orchard or the building through the night. Natour does that job for
            every fridge and freezer in your kitchen.
          </p>
        </div>
        <div className="text-start lg:text-end">
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic text-5xl font-bold text-white sm:text-7xl"
          >
            ناطور
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic mt-3 text-xl text-violet-200"
          >
            ناطور مطبخك، ليل نهار.
          </p>
        </div>
      </section>

      {/* Logos */}
      <Section eyebrow="01 · Logo" title="A plain lowercase wordmark">
        <p className="mb-8 max-w-2xl text-ink-muted">
          The logo is the name: <strong className="text-ink">natour</strong> in
          lowercase Montserrat ExtraBold, in Natour Violet. There is no separate
          symbol. Every file has its text converted to outlines, so it looks the
          same everywhere. Click a logo to download it.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {logos.map((l) => (
            <a
              key={l.file}
              href={`/brand/${l.file}`}
              download
              className="group overflow-hidden rounded-[var(--radius-card)] border border-line transition hover:border-violet-300"
            >
              <div
                className={`flex h-40 items-center justify-center px-6 ${l.bg}`}
              >
                <Image
                  src={`/brand/${l.file}`}
                  alt={`Natour ${l.name} logo`}
                  width={l.w}
                  height={l.h}
                  className="max-h-16 w-auto max-w-full"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line bg-paper px-4 py-3 text-sm">
                <span className="font-semibold">{l.name}</span>
                <span className="font-mono text-xs text-ink-subtle group-hover:text-violet-600">
                  {l.file} ↓
                </span>
              </div>
            </a>
          ))}
          <div className="flex items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line p-6 text-sm text-ink-muted">
            <Image
              src="/icon.svg"
              alt="Natour favicon"
              width={40}
              height={40}
            />
            <span>
              <span className="font-semibold text-ink">Favicon only.</span> The
              browser tab shows the wordmark&apos;s lowercase n on violet. It is
              never used as a logo.
            </span>
          </div>
        </div>
      </Section>

      {/* Colour */}
      <Section eyebrow="02 · Colour" title="Natour Violet, with a mint signal">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line">
          <div className="grid grid-cols-6 sm:grid-cols-11">
            {violet.map(([step, hex]) => (
              <div key={step} className="flex flex-col">
                <div
                  className={`h-20 sm:h-28 ${step === "600" ? "ring-2 ring-inset ring-white" : ""}`}
                  style={{ background: hex }}
                />
                <div className="bg-paper px-2 py-2 text-[11px] leading-tight">
                  <div className="font-bold">{step}</div>
                  <div className="font-mono text-ink-subtle">{hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          <strong className="text-ink">600 #6634EE</strong> is the brand
          primary. White text on it passes AA (6.4:1). Use 700 for hover states.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {neutrals.map(([name, hex, use]) => (
            <div
              key={name}
              className="overflow-hidden rounded-2xl border border-line"
            >
              <div className="h-20" style={{ background: hex }} />
              <div className="px-3 py-2 text-sm">
                <div className="font-semibold">{name}</div>
                <div className="font-mono text-xs text-ink-subtle">{hex}</div>
                <div className="text-xs text-ink-muted">{use}</div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-xl font-bold">
          Status colours are product language
        </h3>
        <p className="mt-2 max-w-2xl text-ink-muted">
          Safe, warning, breach and cold always mean a temperature state. Never
          use them for decoration, and always pair them with a label.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {sensors.map((s) => (
            <div
              key={s.name}
              className="rounded-[var(--radius-card)] border border-line bg-paper p-5 shadow-[0_1px_0_rgba(22,17,43,0.04)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-sm text-ink-muted">{s.area}</div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${toneClass[s.tone]}`}
                >
                  ● {s.status}
                </span>
              </div>
              <div className="mt-6 flex items-baseline gap-1 font-mono tabular">
                <span className="text-4xl font-medium tracking-tight">
                  {s.temp}
                </span>
                <span className="text-lg text-ink-muted">°C</span>
              </div>
              <div className="mt-1 text-xs text-ink-subtle">
                Safe band {s.band}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {[
            ["Safe", "#087A5D"],
            ["Warning", "#F2A516"],
            ["Breach", "#CF2E33"],
            ["Cold / info", "#1A78C2"],
          ].map(([n, h]) => (
            <span
              key={n}
              className="flex items-center gap-2 rounded-full border border-line px-3 py-1"
            >
              <span
                className="h-3 w-3 rounded-full"
                style={{ background: h }}
              />
              {n} <span className="font-mono text-xs text-ink-subtle">{h}</span>
            </span>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section
        eyebrow="03 · Type"
        title="Montserrat, Plex Arabic, JetBrains Mono"
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-surface p-8">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-ink-subtle">
              Montserrat · Latin
            </div>
            <p className="mt-4 font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.03em]">
              Know your walk-in is cold, even at 3am.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Wireless sensors watch every unit around the clock and keep
              inspection-ready records for you. Body copy is 16 to 18px at a
              line height of 1.6.
            </p>
          </div>
          <div
            lang="ar"
            dir="rtl"
            className="font-arabic rounded-[var(--radius-card)] bg-surface p-8"
          >
            <div className="text-xs font-bold text-ink-subtle">
              IBM Plex Sans Arabic · عربي
            </div>
            <p className="mt-4 text-4xl font-bold leading-[1.4]">
              اطمئن أن غرفة التبريد باردة، حتى الساعة 3 فجرًا.
            </p>
            <p className="mt-4 text-lg text-ink-muted">
              حساسات لاسلكية تراقب كل وحدة على مدار الساعة، وتحفظ لك سجلات جاهزة
              للتفتيش.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-6 rounded-[var(--radius-card)] border border-line p-8 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-ink-subtle">
              JetBrains Mono · readings
            </div>
            <p className="mt-2 text-sm text-ink-muted">
              Use tabular figures and Western numerals in both languages.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-3xl tabular">
            <span>3.2°C</span>
            <span>-18.4°C</span>
            <span>63.0°C</span>
            <span className="text-ink-subtle">02:41</span>
          </div>
        </div>
        <ul className="mt-6 grid gap-2 text-sm text-ink-muted sm:grid-cols-3">
          <li>• Never letter-space Arabic. It breaks the joins.</li>
          <li>• Negative tracking on Latin headings only.</li>
          <li>
            • Set lang=&quot;ar&quot; dir=&quot;rtl&quot; on every Arabic block.
          </li>
        </ul>
      </Section>

      {/* Voice */}
      <Section eyebrow="04 · Voice" title="Calm, exact, on watch">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["Calm", "Reassuring, not alarmist. No fear-selling."],
            ["Exact", "Real numbers and units: “alert within a minute”."],
            ["On watch", "We watch equipment, not people."],
            ["Local", "Built for Qatar. Arabic and English, local support."],
          ].map(([t, d]) => (
            <div
              key={t}
              className="rounded-[var(--radius-card)] border border-line p-5"
            >
              <div className="text-lg font-bold">{t}</div>
              <p className="mt-1 text-sm text-ink-muted">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-safe/10 p-6">
            <div className="text-sm font-bold text-safe">Say</div>
            <ul className="mt-2 space-y-1">
              <li>“Freezer 2 is at -12°C. Check the door seal.”</li>
              <li>“All 14 units in range.”</li>
              <li>“Inspection-ready records, automatically.”</li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-breach/10 p-6">
            <div className="text-sm font-bold text-breach">Don&apos;t say</div>
            <ul className="mt-2 space-y-1">
              <li>“Revolutionary AI-powered seamless platform”</li>
              <li>“Guaranteed compliance”</li>
              <li>“Track your staff”</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Components */}
      <Section eyebrow="05 · UI" title="Buttons and calls to action">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#"
            className="rounded-[var(--radius-button)] bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700"
          >
            Book a demo
          </a>
          <a
            href="#"
            className="rounded-[var(--radius-button)] border border-line bg-paper px-6 py-3.5 font-semibold transition hover:border-violet-300"
          >
            See how it works
          </a>
          <a
            href="#"
            lang="ar"
            dir="rtl"
            className="font-arabic rounded-[var(--radius-button)] bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
          >
            احجز عرضًا توضيحيًا
          </a>
          <span className="rounded-[var(--radius-card)] bg-violet-950 p-3">
            <a
              href="#"
              className="inline-block rounded-[var(--radius-button)] bg-white px-6 py-3 font-semibold text-violet-950"
            >
              Book a demo
            </a>
          </span>
        </div>
      </Section>

      <footer className="border-t border-line py-10 text-sm text-ink-subtle">
        The source of truth is{" "}
        <code className="font-mono">docs/brand-guidelines.md</code>, and the
        tokens live in <code className="font-mono">src/app/globals.css</code>.
        Arabic copy needs a native-speaker review before launch.
      </footer>
    </main>
  );
}
