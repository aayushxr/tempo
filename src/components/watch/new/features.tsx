import {
  BellRingIcon,
  CheckIcon,
  CloudUploadIcon,
  type LucideIcon,
  ShieldCheckIcon,
  StoreIcon,
  UserRoundIcon,
  WifiOffIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { type Locale, translator } from "@/lib/i18n";

import {
  ALERT_CHANNELS,
  ALERT_LINES,
  DASHBOARD_CHIPS,
} from "../feature-copy";
import { Certificate, PdfCard } from "../log-section";
import { DashboardScreen } from "../reports";
import { DeviceSlot, withWordmark } from "../ui";
import { AlertsPhone } from "../whatsapp-alerts";
import { wide } from "./ui";

/**
 * The three dark tiles share one shape of copy, so they read as a set: a big heading, one bold line whose
 * ending is in mint, then small chips.
 */
const HEADING =
  "text-[2rem] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-4xl xl:text-[2.75rem]";
const LINE = "mt-4 text-xl leading-snug font-bold xl:text-[1.375rem]";
const COPY = "px-6 pt-8 sm:px-10 sm:pt-10";
const CHIP =
  "flex items-center gap-2 rounded-[0.625rem] bg-white/10 py-2 ps-3 pe-3.5 text-sm font-semibold whitespace-nowrap";

function Chips({
  label,
  chips,
}: {
  label: string;
  chips: { name: string; icon: LucideIcon }[];
}) {
  return (
    <ul aria-label={label} className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
      {chips.map((chip) => (
        <li key={chip.name} className={CHIP}>
          <chip.icon
            aria-hidden
            className="size-4 text-violet-200"
            strokeWidth={2.25}
          />
          {chip.name}
        </li>
      ))}
    </ul>
  );
}

/** A light tile: one fact from the questions, said short, with a small picture of it pinned to the bottom. */
function Fact({
  title,
  body,
  className = "",
  children,
}: {
  title: string;
  body: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={`${wide.tile} flex flex-col bg-surface p-6 ring-1 ring-line ring-inset sm:p-8 ${className}`}
    >
      <h3 className="text-[1.375rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-balance">
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-pretty text-ink-muted">
        {body}
      </p>
      {/* The words above say everything the picture shows, so screen readers skip it. */}
      <div aria-hidden className="mt-auto pt-6">
        {children}
      </div>
    </article>
  );
}

const ROWS = "overflow-hidden rounded-2xl bg-paper ring-1 ring-line";
const ROW =
  "flex items-center gap-2.5 border-line px-3 py-3 text-sm leading-tight font-semibold not-first:border-t sm:gap-3 sm:px-3.5";
const ROW_ICON = "grid size-8 shrink-0 place-items-center rounded-full";
const ROW_NOTE =
  "mt-0.5 block truncate text-[12.5px] font-medium text-ink-muted";
const ROW_END =
  "ms-auto flex shrink-0 items-center gap-1.5 text-[12.5px] whitespace-nowrap";

/** Who an example alert went to, in order. */
const LADDER = [
  {
    who: "Chef on shift",
    by: "WhatsApp",
    at: "02:14",
    result: "No reply",
    reached: false,
  },
  {
    who: "Kitchen manager",
    by: "Phone call",
    at: "02:24",
    result: "Answered",
    reached: true,
  },
];

const BRANCHES = [
  { name: "West Bay", units: "15 units" },
  { name: "The Pearl", units: "12 units" },
  { name: "Lusail", units: "15 units", alert: { unit: "Freezer", at: "−16.4°C" } },
];

/**
 * What natour does once the sensors are in, as a set of tiles: the dashboard across the top, alerts and the
 * inspection log under it, then three smaller facts.
 */
export function Features({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-4 sm:scroll-mt-0 bg-paper"
    >
      {/* A shorter foot than other sections: the small cards already end on their own empty space, and the
          package below opens with a shorter top too, so the break between them stays tight. */}
      <div className={`${wide.wrap} pt-16 pb-7 sm:pt-20 sm:pb-10 lg:pt-28 lg:pb-14`}>
        <h2 id="features-title" className={wide.title}>
          <span className="block">
            {t("Every fridge and freezer, watched.")}
          </span>{" "}
          <span className="block text-violet-600">
            {t("Every reading, on file.")}
          </span>
        </h2>

        <div className="mt-9 grid gap-4 lg:mt-12 lg:grid-cols-12 lg:gap-5">
          {/* The dashboard: words on one side, the screen hanging from the top of the other and cropped by the tile. */}
          <article
            className={`${wide.tile} ${wide.dark} grid lg:col-span-12 lg:min-h-[27rem] lg:grid-cols-[5fr_7fr]`}
          >
            <div
              className={`${COPY} min-w-0 lg:self-center lg:py-12 lg:ps-14 lg:pe-6`}
            >
              <h3 className={`${HEADING} xl:text-[3.5rem]`}>
                {t("Live dashboard")}
              </h3>
              <p className={`${LINE} text-balance`}>
                {t("All your appliances,")}{" "}
                <span className="inline-block text-mint-400">
                  {t("on one dashboard.")}
                </span>
              </p>
              <Chips
                label={t("What the dashboard does")}
                chips={DASHBOARD_CHIPS.map((c) => ({ ...c, name: t(c.name) }))}
              />
            </div>
            <DeviceSlot at="lg" className="max-lg:max-h-none!">
              <div className="flex justify-center px-4 pt-7 sm:px-10 sm:pt-9 lg:justify-start lg:px-0 lg:pt-13 lg:pe-10">
                <DashboardScreen locale={locale} className="max-w-[50rem]" />
              </div>
            </DeviceSlot>
          </article>

          {/* Alerts: the words, then the phone filling the rest of the tile down to its bottom edge. */}
          <article
            className={`${wide.tile} ${wide.dark} flex flex-col lg:col-span-5`}
          >
            <div className={COPY}>
              <h3 className={HEADING}>{t("Real-time alerts")}</h3>
              <p className={`${LINE} space-y-1`}>
                {ALERT_LINES.map(([question, answer]) => (
                  <span key={question} className="block text-balance">
                    {/* The question wraps as one piece, so a narrow tile never splits it from its own question mark. */}
                    <span className="inline-block">{t(question)}</span>{" "}
                    <span className="text-mint-400">
                      {withWordmark(t(answer))}
                    </span>
                  </span>
                ))}
              </p>
              <Chips
                label={t("Alerts are sent by")}
                chips={ALERT_CHANNELS.map((c) => ({ ...c, name: t(c.name) }))}
              />
            </div>
            {/* The phone is exactly as tall as this box, which ends at the tile's bottom edge, so its message bar
                always sits on that edge and older messages drop off under its header. */}
            <div className="mt-7 flex h-[25rem] justify-center px-6 sm:mt-8 lg:h-auto lg:min-h-[26rem] lg:flex-1">
              <AlertsPhone locale={locale} />
            </div>
          </article>

          {/* The inspection log: the words at the top, then the spreadsheet and certificate as one group centred in the
              space left below them (padded on the sheet's side, since the sheet hangs off the certificate's edge). */}
          <article
            className={`${wide.tile} ${wide.dark} lg:col-span-7 lg:flex lg:min-h-[47rem] lg:flex-col`}
          >
            <div className={`${COPY} relative z-10`}>
              <h3 className={HEADING}>
                {t("Certified")} {t("inspection log")}
              </h3>
              <p className={`${LINE} text-balance`}>
                {t("Every reading,")}{" "}
                <span className="text-mint-400">
                  {t("certified by natour.")}
                </span>
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <PdfCard locale={locale} />
                <p className={CHIP}>
                  <ShieldCheckIcon
                    aria-hidden
                    className="size-4 text-violet-200"
                    strokeWidth={2.25}
                  />
                  {t("Food Safety Authority compliant")}
                </p>
              </div>
            </div>
            <div className="relative px-6 pt-6 pb-8 sm:pt-9 sm:pb-10 lg:flex lg:flex-1 lg:items-center lg:justify-center lg:pt-6 lg:pe-8 lg:pb-12 lg:ps-48 lg:max-xl:*:scale-[0.9] xl:pe-10 xl:ps-56 xl:*:scale-110">
              <Certificate locale={locale} />
            </div>
          </article>

          <div className="grid gap-4 md:grid-cols-2 lg:col-span-12 lg:gap-5 xl:grid-cols-3">
            <Fact
              title={t("No reply? It moves up your list.")}
              body={t(
                "You decide who gets each alert. If nobody acts on it, it goes to the next person.",
              )}
            >
              <ol className={ROWS}>
                {LADDER.map((step) => (
                  <li
                    key={step.who}
                    className={`${ROW} ${step.reached ? "" : "text-ink-subtle"}`}
                  >
                    <span
                      className={`${ROW_ICON} ${step.reached ? "bg-violet-100 text-violet-700" : "bg-surface text-ink-subtle"}`}
                    >
                      <UserRoundIcon className="size-4" strokeWidth={2.25} />
                    </span>
                    <span className="min-w-0 truncate">
                      {t(step.who)}
                      <span className={ROW_NOTE}>
                        {t(step.by)} ·{" "}
                        <bdi dir="ltr" className="tabular">
                          {step.at}
                        </bdi>
                      </span>
                    </span>
                    <span
                      className={`${ROW_END} ${step.reached ? "text-safe" : "text-ink-muted"}`}
                    >
                      {step.reached && (
                        <CheckIcon className="size-3.5" strokeWidth={3} />
                      )}
                      {t(step.result)}
                    </span>
                  </li>
                ))}
                <li className={`${ROW} text-ink-subtle`}>
                  <span className={`${ROW_ICON} bg-surface text-ink-subtle`}>
                    <UserRoundIcon className="size-4" strokeWidth={2.25} />
                  </span>
                  <span className="min-w-0 truncate">
                    {t("Owner")}
                    <span className={ROW_NOTE}>{t("Next on your list")}</span>
                  </span>
                  <span className={`${ROW_END} text-ink-muted`}>
                    {t("Not needed")}
                  </span>
                </li>
              </ol>
            </Fact>

            <Fact
              title={t("Power cut? Still recording.")}
              body={t(
                "Sensors keep recording on their own. Every reading is uploaded once the connection is back.",
              )}
            >
              <div className={`${ROWS} px-4 pt-3.5 pb-3`}>
                <p className="flex items-center gap-2 text-[12.5px] font-semibold">
                  <WifiOffIcon
                    className="size-4 text-violet-600"
                    strokeWidth={2.25}
                  />
                  {t("Offline")}
                  <bdi
                    dir="ltr"
                    className="tabular font-medium whitespace-nowrap text-ink-muted"
                  >
                    02:10–02:45
                  </bdi>
                  <span className="ms-auto flex items-center gap-1.5 text-safe">
                    <CloudUploadIcon className="size-4" strokeWidth={2.25} />
                    {t("Uploaded")}
                  </span>
                </p>
                {/* One night's readings: the line carries on, dotted, through the stretch with no connection. */}
                <div dir="ltr">
                  <svg
                    viewBox="0 0 320 96"
                    preserveAspectRatio="none"
                    className="mt-2.5 h-24 w-full overflow-visible"
                  >
                    <rect
                      x="118"
                      y="0"
                      width="92"
                      height="96"
                      rx="6"
                      className="fill-violet-50"
                    />
                    <line
                      x1="0"
                      x2="320"
                      y1="20"
                      y2="20"
                      className="stroke-line"
                      strokeDasharray="3 4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <g
                      fill="none"
                      className="stroke-violet-600"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                    >
                      <path
                        d="M0 62C14 58 22 66 36 62S60 56 74 61 100 67 118 62"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M118 62C130 58 142 64 154 59S180 55 192 60 204 64 210 61"
                        strokeDasharray="1 6"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M210 61C224 57 236 65 250 61S276 57 290 62 310 64 320 60"
                        vectorEffect="non-scaling-stroke"
                      />
                    </g>
                  </svg>
                  <p className="tabular mt-1.5 flex justify-between text-[11px] leading-none text-ink-subtle">
                    {["01:30", "02:00", "02:30", "03:00", "03:30"].map(
                      (time) => (
                        <span key={time}>{time}</span>
                      ),
                    )}
                  </p>
                </div>
              </div>
            </Fact>

            <Fact
              className="md:max-xl:col-span-2"
              title={t("All your kitchens, one dashboard.")}
              body={t(
                "Each kitchen has its own base station and package. You see all of them in one place.",
              )}
            >
              <ul className={ROWS}>
                {BRANCHES.map((branch) => (
                  <li key={branch.name} className={ROW}>
                    <span className={`${ROW_ICON} bg-violet-100 text-violet-700`}>
                      <StoreIcon className="size-4" strokeWidth={2.25} />
                    </span>
                    <span className="min-w-0 truncate">
                      {t(branch.name)}
                      <span className={ROW_NOTE}>{t(branch.units)}</span>
                    </span>
                    {branch.alert ? (
                      <span className={`${ROW_END} text-breach`}>
                        <BellRingIcon className="size-3.5" strokeWidth={2.5} />
                        {t(branch.alert.unit)}
                        <bdi dir="ltr" className="tabular">
                          {branch.alert.at}
                        </bdi>
                      </span>
                    ) : (
                      <span className={`${ROW_END} text-safe`}>
                        <span className="size-2 rounded-full bg-safe" />
                        {t("All in range")}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Fact>
          </div>
        </div>
      </div>
    </section>
  );
}
