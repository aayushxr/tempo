import {
  CheckIcon,
  DownloadIcon,
  FileTextIcon,
  ShieldCheckIcon,
} from "lucide-react";
import Image from "next/image";

import { layout, temp } from "./ui";
import { type Locale, translator } from "@/lib/i18n";

/** Each unit on the certificate and the limit it was held to. */
const UNITS = [
  { name: "Walk-in chiller", limit: "≤ 4°C" },
  { name: "Main fridge", limit: "≤ 4°C" },
  { name: "Freezer", limit: "≤ −18°C" },
  { name: "Hot-hold", limit: "> 64°C" },
];

function Signature({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 34" className={className}>
      <path
        d="M4 26c8-14 14-22 18-20 5 2-8 22-4 23 5 1 12-16 17-15 4 1-3 13 1 14 4 0 7-9 11-9 3 0 0 8 4 8 5 0 6-12 11-12 4 0 0 12 5 12 6 0 10-8 16-9 8-1 18 3 33-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A rubber stamp in ink: a rough-edged double box, slightly faded. */
function RubberStamp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 64" className={className}>
      <defs>
        <filter id="stamp-rough">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="3"
          />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25" />
          <feComposite in="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter="url(#stamp-rough)" fill="currentColor">
        <rect
          x="3"
          y="3"
          width="144"
          height="58"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <rect
          x="10"
          y="10"
          width="130"
          height="44"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <text
          x="75"
          y="31"
          textAnchor="middle"
          fontSize="17"
          fontWeight="900"
          letterSpacing="2"
        >
          VERIFIED
        </text>
        <text
          x="75"
          y="46"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.5"
        >
          NATOUR · 02 JAN 2027
        </text>
      </g>
    </svg>
  );
}

/**
 * The month's certificate as a printed document: a double-ruled frame, signed and dated,
 * stamped by natour, on top of a second sheet; with the PDF the customer downloads beside it.
 */
/** The readings behind the certificate: one night, every 5 minutes, all four units (as in the sample PDF). */
const READINGS: [string, number, number, number, number][] = [
  ["02:00", 3.2, 3.7, -18.6, 71.4],
  ["02:05", 3.1, 3.6, -18.5, 71.2],
  ["02:10", 3.1, 3.6, -18.4, 71.3],
  ["02:15", 3.0, 3.7, -18.6, 71.5],
  ["02:20", 3.0, 3.8, -18.7, 71.2],
  ["02:25", 3.1, 3.7, -18.5, 71.0],
  ["02:30", 3.2, 3.6, -18.3, 71.3],
  ["02:35", 3.1, 3.6, -18.1, 71.4],
  ["02:40", 3.0, 3.7, -18.2, 71.2],
  ["02:45", 3.0, 3.7, -18.4, 71.3],
  ["02:50", 3.1, 3.6, -18.6, 71.5],
];
const SHEET_COLUMNS = [
  "Time",
  "Walk-in °C",
  "Main fridge °C",
  "Freezer °C",
  "Hot-hold °C",
];

/** The supporting evidence: the spreadsheet of readings the certificate is drawn from, as it opens in Excel. */
function ReadingsSheet({
  className,
  locale,
}: {
  className?: string;
  locale: Locale;
}) {
  const t = translator(locale);
  return (
    <div
      aria-hidden
      dir="ltr"
      className={`w-[19rem] overflow-hidden rounded-md bg-white text-ink shadow-[0_24px_50px_-18px_rgb(0_0_0/0.6)] ring-1 ring-black/10 ${className ?? ""}`}
    >
      <div className="border-b border-[#e1e1e1] bg-[#f7f7f7] px-2.5 py-1.5 text-[10px] font-semibold text-ink">
        readings-dec-2026.xlsx
      </div>
      <table className="tabular w-full border-collapse text-[9.5px] leading-none">
        <thead>
          <tr className="bg-[#f3f3f3] text-[8.5px] text-ink-subtle">
            <th className="w-5 border border-[#e1e1e1] py-0.5 font-normal" />
            {["A", "B", "C", "D", "E"].map((col) => (
              <th
                key={col}
                className="border border-[#e1e1e1] py-0.5 font-normal"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-[#e1e1e1] bg-[#f3f3f3] text-center text-[8.5px] text-ink-subtle">
              1
            </td>
            {SHEET_COLUMNS.map((col) => (
              <td
                key={col}
                className="border border-[#e1e1e1] px-1.5 py-1 font-bold whitespace-nowrap"
              >
                {t(col)}
              </td>
            ))}
          </tr>
          {READINGS.map(([time, ...values], i) => (
            <tr key={time}>
              <td className="border border-[#e1e1e1] bg-[#f3f3f3] text-center text-[8.5px] text-ink-subtle">
                {i + 2}
              </td>
              <td className="border border-[#e1e1e1] px-1.5 py-1">{time}</td>
              {values.map((value, j) => (
                <td
                  key={j}
                  className="border border-[#e1e1e1] px-1.5 py-1 text-right"
                >
                  {temp(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* One tab per day of the month; the row runs off the edge of the sheet. */}
      <div className="flex gap-px overflow-hidden bg-[#f3f3f3] px-2 pt-1 text-[9px] whitespace-nowrap">
        <span className="shrink-0 rounded-t-sm bg-white px-2 py-0.5 font-semibold text-ink">
          3 Dec
        </span>
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} className="shrink-0 px-2 py-0.5 text-ink-subtle">
            {i + 4} Dec
          </span>
        ))}
      </div>
    </div>
  );
}

export function Certificate({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <div
      role="img"
      aria-label={t(
        "An example certificate of temperature compliance for December 2026: walk-in chiller, main fridge, freezer and hot-hold each held within its limit, signed and stamped verified by natour, and downloadable as a signed PDF.",
      )}
      className="relative mx-auto w-full max-w-[21rem] max-[699px]:me-0 max-[699px]:[zoom:0.66] min-[700px]:w-[21rem] min-[700px]:max-w-none"
    >
      {/* The spreadsheet of readings behind the certificate, fanned out to its side. On a phone the certificate is
          smaller and pushed to the far edge, so the sheet shows beside it; between 700 and 1024px there is no room. */}
      <ReadingsSheet
        locale={locale}
        className="absolute top-8 -left-38 -rotate-3 min-[700px]:max-lg:hidden lg:top-10 lg:-left-52 lg:-rotate-6 rtl:-right-38 rtl:left-auto rtl:rotate-3 rtl:lg:-right-52 rtl:lg:rotate-6"
      />
      <div aria-hidden className="relative -rotate-2">
        <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-3 rounded-sm bg-[#efeaf9]" />
        <div className="relative rounded-sm bg-[#fdfcf8] p-2.5 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
          {/* Double rule frame, as on a printed certificate. */}
          <div className="border-[3px] border-double border-violet-900/70 px-5 pt-5 pb-4 text-center">
            <Image
              src="/brand/natour-logo.svg"
              alt=""
              width={70}
              height={16}
              className="mx-auto h-4 w-[70px]"
            />
            <p className="mt-3 text-[14px] leading-tight font-medium text-violet-950/70">
              {t("Certificate of")}
            </p>
            <p className="mt-1 text-[18px] leading-tight font-extrabold tracking-[-0.02em] whitespace-nowrap text-violet-950">
              {t("Temperature Compliance")}
            </p>
            <p className="mt-2 text-[11px] text-ink-muted">
              {t(
                "This certifies that every unit below was held within its limit",
              )}
            </p>
            <p className="text-[11px] font-semibold">
              {t("1 to 31 December 2026")}
            </p>
            <ul className="mt-3 border-t border-violet-900/20 text-start">
              {UNITS.map((u) => (
                <li
                  key={u.name}
                  className="flex items-center gap-2 border-b border-violet-900/10 py-1"
                >
                  <CheckIcon className="size-3 text-safe" strokeWidth={3.5} />
                  <span className="flex-1 text-[12px] font-semibold">
                    {t(u.name)}
                  </span>
                  <span
                    dir="ltr"
                    className="tabular text-[11px] text-ink-muted"
                  >
                    {u.limit}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3 text-start">
              <div className="min-w-0">
                <Signature className="h-6 w-20 text-violet-800" />
                <p className="border-t border-ink/40 pe-2 pt-0.5 text-[9px] text-ink-muted">
                  {t("Food safety officer, natour")}
                </p>
              </div>
              <div className="text-end">
                <p className="font-hand text-lg leading-none text-violet-900">
                  {t("2 Jan 2027")}
                </p>
                <p className="ms-auto border-t border-ink/40 ps-2 pt-0.5 text-[9px] whitespace-nowrap text-ink-muted">
                  {t("Date issued")}
                </p>
              </div>
            </div>
            <p className="tabular mt-4 text-start text-[9px] tracking-[0.2em] text-ink-subtle">
              CERT. NO. NT-2612-0148
            </p>
          </div>
          <RubberStamp className="absolute right-6 bottom-3 rtl:right-auto rtl:left-6 w-24 rotate-[-10deg] text-violet-600/80 mix-blend-multiply" />
        </div>
      </div>
    </div>
  );
}

/** The file itself, as the customer gets it. */
/** A sample month's log, so visitors can see what they'd get. */
const SAMPLE_PDF = "/samples/natour-inspection-log-dec-2026.pdf";

export function PdfCard({ locale }: { locale: Locale }) {
  const t = translator(locale);
  return (
    <a
      href={SAMPLE_PDF}
      download="Inspection-log-Dec-2026.pdf"
      aria-label={t("Download a sample inspection log (PDF)")}
      className="inline-flex items-center gap-3 rounded-xl bg-white p-2.5 pe-3.5 text-ink shadow-[0_20px_40px_-12px_rgb(0_0_0/0.55)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-lg bg-breach/10 text-breach"
      >
        <FileTextIcon className="size-5" strokeWidth={2} />
      </span>
      <span className="leading-tight">
        <span className="block text-[12px] font-bold">
          Inspection-log-Dec-2026.pdf
        </span>
        <span className="block text-xs text-ink-muted">
          {t("Signed · 7 pages · 154 KB")}
        </span>
      </span>
      <DownloadIcon
        aria-hidden
        className="ms-1 size-4 text-violet-600"
        strokeWidth={2.5}
      />
    </a>
  );
}

/** The certified inspection log: words on the left, the certificate on the right. */
export function LogSection({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section id="log" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
        <div
          className={`${layout.panel} relative grid bg-violet-950 text-white min-[700px]:min-h-[25.5rem] min-[700px]:grid-cols-[1.15fr_1fr]`}
        >
          <div className="px-6 pt-7 sm:px-10 sm:pt-9 min-[700px]:self-center min-[700px]:py-9 min-[700px]:pe-2 lg:px-14 lg:py-11">
            <h2 className={layout.heading}>
              {t("Certified")}
              <br />
              {t("inspection log")}
            </h2>
            <p className="mt-4 max-w-md text-xl text-balance sm:mt-6 leading-snug font-bold sm:text-2xl">
              {t("Every reading,")}{" "}
              <span className="text-mint-400">{t("certified by natour.")}</span>
            </p>
            {/* The log file first, flush with the heading, and the MOPH tag under it. */}
            <div className="mt-3.5 flex flex-col items-start gap-3 sm:mt-7">
              <PdfCard locale={locale} />
              <p className="inline-flex items-center gap-2 rounded-lg bg-white/10 py-2 ps-3 pe-3.5 text-sm font-semibold">
                <ShieldCheckIcon
                  aria-hidden
                  className="size-4 text-violet-200"
                  strokeWidth={2.25}
                />
                {t("MOPH-compliant")}
              </p>
            </div>
          </div>

          {/* The certificate sits centred near the top of its column (positioned, so the words still set the panel's height;
              the column only asks for enough room to show the whole sheet). */}
          <div className="relative px-6 pt-3 pb-7 sm:pt-8 sm:pb-10 min-[700px]:p-0">
            <div className="min-[700px]:absolute min-[700px]:inset-0 min-[700px]:grid min-[700px]:place-items-center min-[700px]:px-8 min-[700px]:[&>*]:scale-[0.66] lg:translate-x-10 lg:[&>*]:scale-[0.84] rtl:lg:-translate-x-10">
              <Certificate locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
