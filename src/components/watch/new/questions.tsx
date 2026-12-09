import { PhoneIcon, PlusIcon } from "lucide-react";

import { type Locale, translator } from "@/lib/i18n";
import { PHONE, PHONE_HREF } from "@/lib/site";

import { WhatsAppGlyph, WhatsAppLink } from "../contact";
import { QUESTIONS } from "../questions";
import { withWordmark } from "../ui";
import { buttons, wide } from "./ui";

/** The questions, with two ways to ask one that isn't here. */
export function Questions({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-16 bg-paper"
    >
      <div
        className={`${wide.wrap} ${wide.section} grid gap-x-5 gap-y-9 sm:pt-16 lg:grid-cols-12 lg:pt-20`}
      >
        <div className="lg:col-span-5">
          <h2
            id="faq-title"
            // The column is narrow on small laptops; a step smaller keeps the heading to two lines.
            className={`${wide.title} lg:max-xl:text-[2.625rem]`}
          >
            {t("Commonly asked questions")}
          </h2>
          {/* From tablet width up: the line and the two contact buttons. On a phone the round WhatsApp button does this job. */}
          <p className={`${wide.lead} mt-5 max-sm:hidden`}>
            {t("Something we haven’t covered? Ask us.")}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 max-sm:hidden">
            <WhatsAppLink locale={locale} className={buttons.line}>
              <WhatsAppGlyph className="size-4 text-[#1da851]" />
              {t("WhatsApp")}
            </WhatsAppLink>
            <a href={PHONE_HREF} className={`${buttons.line} tabular`}>
              <PhoneIcon
                aria-hidden
                className="size-4 text-violet-600"
                strokeWidth={2.25}
              />
              <bdi dir="ltr">{PHONE}</bdi>
            </a>
          </div>
        </div>

        {/* From tablet width the floating WhatsApp button hides over the questions (it would sit on a "+", and the same
            button is right beside them). On a phone those buttons are gone, so it stays. */}
        <div
          data-whatsapp-clear="sm"
          className="border-t border-line lg:col-span-7 lg:col-start-6"
        >
          {QUESTIONS.map((item) => (
            <details
              key={item.q}
              className="group border-b border-line"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-1 py-5 text-lg leading-snug font-semibold tracking-[-0.01em] group-open:pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:py-[1.375rem] sm:group-open:pb-2.5 sm:text-[1.1875rem] [&::-webkit-details-marker]:hidden">
                <span>{withWordmark(t(item.q), "text-violet-700")}</span>
                <span className="grid size-8.5 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-600 transition-[rotate,background-color,color] duration-200 group-open:rotate-45 group-open:bg-violet-600 group-open:text-white">
                  <PlusIcon aria-hidden className="size-[1.125rem]" strokeWidth={2} />
                </span>
              </summary>
              <p className="max-w-[44em] px-1 pb-6 text-[1.0625rem] leading-relaxed text-ink-muted">
                {withWordmark(t(item.a), "text-violet-700")}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
