import { PlusIcon } from "lucide-react";

import { layout } from "./ui";

const QUESTIONS = [
  {
    q: "Is Natour recognised by MOPH?",
    a: "Yes. MOPH recognises Natour as a valid temperature record. Each month Natour signs off your temperature log to confirm your kitchen kept to MOPH requirements.",
  },
  {
    q: "What do we get for QAR 399 a month?",
    a: "A base station, 15 wireless sensors, free installation by our team, WhatsApp alerts, your dashboard and 24/7 support. Additional sensors are QAR 15 per month each.",
  },
  {
    q: "Do we need to change our equipment?",
    a: "No. The sensors are wireless and sit inside each unit. We install everything, and nothing is wired into your fridges or freezers.",
  },
  {
    q: "What can Natour monitor?",
    a: "Fridges, freezers, walk-in chillers, cold rooms and hot-holds.",
  },
  {
    q: "Who gets the alerts?",
    a: "You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.",
  },
];

export function Questions() {
  return (
    <section id="faq" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
       <div className={`${layout.pad} grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
        <h2 className={layout.heading}>Commonly asked questions</h2>
        <div className="border-t border-line">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 [&::-webkit-details-marker]:hidden">
                {item.q}
                <PlusIcon aria-hidden className="size-5 shrink-0 text-violet-600 transition-transform duration-200 group-open:rotate-45" strokeWidth={2} />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
       </div>
      </div>
    </section>
  );
}
