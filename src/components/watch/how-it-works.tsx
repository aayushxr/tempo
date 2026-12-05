import Image from "next/image";

import { layout, Wordmark } from "./ui";

const KIT = [
  { title: "Wireless sensors", body: "One goes inside each fridge, freezer and hot-hold." },
  { title: "Base station", body: "One per kitchen. It sends every reading to your dashboard." },
];

/** What you get from them. Not steps: each is there all the time. */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 bg-paper">
      <div className={`${layout.wrap} pt-8 lg:pt-10`}>
        <div className={`${layout.panel} ${layout.pad} bg-surface`}>
          <h2 id="how-title" className={layout.heading}>
            How <Wordmark className="text-violet-600" /> works
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
            Continuous temperature readings across every appliance, with instant notifications.
          </p>

          {/* The hardware: what goes in the kitchen. */}
          <div className="mt-8 rounded-2xl bg-gradient-to-b from-violet-50 to-paper p-6 ring-1 ring-line sm:p-8">
            <Image
              src="/photos/kit.png"
              alt="Round white wireless sensors marked with the natour n, beside a white base station with a short antenna."
              width={1000}
              height={483}
              sizes="(min-width: 1152px) 960px, 90vw"
              className="mx-auto w-full max-w-2xl"
            />
            <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-10">
              {KIT.map((part, i) => (
                <div key={part.title} className={i ? "sm:text-right" : ""}>
                  <h3 className="text-xl leading-tight font-extrabold tracking-[-0.02em]">{part.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-muted">{part.body}</p>
                </div>
              ))}
            </div>

            {/* The price, with what it covers. Extra sensors are in the questions. */}
            <div id="pricing" className="mt-7 flex scroll-mt-24 flex-col gap-x-6 gap-y-2 border-t border-line pt-6 sm:flex-row sm:items-center">
              <p className="text-4xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-violet-600 sm:text-5xl">
                QAR 399<span className="text-[0.45em] tracking-[-0.02em] text-ink">/month</span>
              </p>
              <p className="leading-snug text-ink-muted sm:text-lg">
                <span className="font-semibold text-ink">15 sensors and a base station.</span>
                <br />
                Free installation. 24/7 support.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
