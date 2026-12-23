import { PlusIcon } from "lucide-react";

import { layout, withWordmark } from "./ui";
import { type Locale, translator } from "@/lib/i18n";

export const QUESTIONS = [
  {
    q: "Is natour recognised by the General Authority for Food Safety?",
    a: "Yes. The General Authority for Food Safety recognises natour as a valid temperature record. Each month natour signs off your inspection log, ready to show an inspector.",
  },
  {
    q: "Do we need to change our equipment?",
    a: "No. The sensors are wireless and sit inside each unit. We install everything in one visit, and nothing is wired into your fridges or freezers.",
  },
  {
    q: "How long do the sensor batteries last?",
    a: "Over a year. When one runs low, we replace it free of charge.",
  },
  {
    q: "What if I have more than one kitchen?",
    a: "Each kitchen needs its own base station, so each one is its own package at QAR 399 per month. All your kitchens show on one dashboard.",
  },
  {
    q: "What if the power or internet goes out?",
    a: "Your sensors keep recording on their own. You are told straight away that natour has lost its connection, and every reading is uploaded once it is back.",
  },
  {
    q: "Who gets the alerts?",
    a: "You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.",
  },
];

export function Questions({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section id="faq" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
        <div
          className={`${layout.pad} grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}
        >
          <h2 className={layout.heading}>
            {t("Commonly asked questions")}
          </h2>
          <div className="border-t border-line">
            {QUESTIONS.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 [&::-webkit-details-marker]:hidden">
                  <span>{withWordmark(t(item.q), "text-violet-700")}</span>
                  <PlusIcon
                    aria-hidden
                    className="size-5 shrink-0 text-violet-600 transition-transform duration-200 group-open:rotate-45"
                    strokeWidth={2}
                  />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">
                  {withWordmark(t(item.a), "text-violet-700")}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
