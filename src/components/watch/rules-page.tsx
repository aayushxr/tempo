import Link from "next/link";

import { Article, ArticleSection } from "./article";
import { buttons } from "./ui";
import { type Locale, localePath } from "@/lib/i18n";

/** The Ministry of Public Health's code this page summarises. Every figure below is taken from it. */
const CODE_URL =
  "https://www.moph.gov.qa/_layouts/15/download.aspx?SourceUrl=%2FAdmin%2FLists%2FPublicationsAttachments%2FAttachments%2F140%2FFood-service-establishment-Guidelines-English.pdf";
const AUTHORITY_URL =
  "https://qna.org.qa/en/News-Area/News/2026-11/4/hh-the-amir-issues-amiri-decision-establishing-general-authority-for-food-safety";

type Copy = {
  title: string;
  description: string;
  note: string;
  intro: string;
  limitsTitle: string;
  /** What is being kept, and the temperature for it. Temperatures stay in °C in both languages, as inspectors write them. */
  limits: [string, string][];
  sections: { title: string; items: string[] }[];
  sourceTitle: string;
  source: [string, string, string];
  authority: [string, string, string];
  disclaimer: string;
  helpTitle: string;
  help: string;
  cta: string;
};

/**
 * Only figures found in the code itself are stated here. Nothing is said about how long logs must be kept or
 * whether electronic records are accepted, because the code does not say.
 */
export const RULES: Record<Locale, Copy> = {
  en: {
    title: "Food temperature rules for kitchens in Qatar",
    description:
      "The temperatures Qatar’s Ministry of Public Health asks restaurants to keep: chilled, frozen and hot food, how often to check, and when food has to be thrown away.",
    note: "Last checked 5 December 2026",
    intro:
      "The temperatures Qatar’s Ministry of Public Health asks restaurants and other food businesses to keep, in one place.",
    limitsTitle: "The limits",
    limits: [
      ["Chilled food", "4°C or colder"],
      ["Frozen food", "−18°C or colder"],
      ["Hot food kept for serving", "Above 64°C"],
      ["Danger zone", "5°C to 64°C"],
      ["Reheated food", "75°C or hotter at the centre"],
      ["Cooling cooked food", "Down to 5°C within 2 hours"],
    ],
    sections: [
      {
        title: "How often to check",
        items: [
          "Fridges: check and record the temperature at least twice a day.",
          "Freezers: at least once a day.",
          "Food on display: 30 minutes after loading, then every 4 hours for chilled food and every 2 hours for hot food.",
          "Use a calibrated thermometer.",
          "Keep the records where an inspector can see them.",
        ],
      },
      {
        title: "When food has to go",
        items: [
          "Hot food that has been below 64°C for more than 2 hours is thrown away.",
          "Food displayed at room temperature is thrown away after 4 hours.",
        ],
      },
      {
        title: "On delivery",
        items: [
          "Chilled food arrives below 4°C.",
          "Frozen food arrives colder than −18°C.",
          "Cooked hot food arrives above 64°C.",
        ],
      },
    ],
    sourceTitle: "Where this comes from",
    source: [
      "Every figure on this page is from the Ministry of Public Health’s ",
      "Food Safety Code of Practice for Food Services",
      " (2020). The code is the ministry’s guidance, not the law itself.",
    ],
    authority: [
      "In November 2026 Qatar set up a ",
      "General Authority for Food Safety",
      " to take over food safety from the ministry, and a new food law was issued. The rules may change, so check with your inspector.",
    ],
    disclaimer: "This page is a summary, not legal advice.",
    helpTitle: "Checking without the clipboard",
    help: "A natour sensor in each fridge, freezer and hot-hold takes a reading every 5 minutes, alerts you when one goes past its limit, and keeps the log for you.",
    cta: "Book a demo",
  },
  ar: {
    title: "قواعد درجات حرارة الأغذية لمطابخ قطر",
    description:
      "درجات الحرارة التي تطلبها وزارة الصحة العامة في قطر من المطاعم: الأغذية المبرّدة والمجمّدة والساخنة، وعدد مرات الفحص، ومتى يجب التخلص من الطعام.",
    note: "آخر مراجعة: 5 ديسمبر 2026",
    intro:
      "درجات الحرارة التي تطلبها وزارة الصحة العامة في قطر من المطاعم والمنشآت الغذائية، في صفحة واحدة.",
    limitsTitle: "الحدود",
    limits: [
      ["الأغذية المبرّدة", "4°C أو أقل"],
      ["الأغذية المجمّدة", "−18°C أو أقل"],
      ["الأغذية الساخنة المحفوظة للتقديم", "أعلى من 64°C"],
      ["منطقة الخطر", "من 5°C إلى 64°C"],
      ["إعادة التسخين", "75°C أو أكثر في وسط الطعام"],
      ["تبريد الطعام المطبوخ", "إلى 5°C خلال ساعتين"],
    ],
    sections: [
      {
        title: "عدد مرات الفحص",
        items: [
          "الثلاجات: تُفحص الحرارة وتُسجَّل مرتين يومياً على الأقل.",
          "الفريزرات: مرة يومياً على الأقل.",
          "الأغذية المعروضة: بعد 30 دقيقة من وضعها، ثم كل 4 ساعات للمبرّدة وكل ساعتين للساخنة.",
          "استخدم ميزان حرارة معايَراً.",
          "احفظ السجلات في مكان يستطيع المفتش الاطلاع عليها.",
        ],
      },
      {
        title: "متى يجب التخلص من الطعام",
        items: [
          "الطعام الساخن الذي بقي أقل من 64°C لأكثر من ساعتين يُتلف.",
          "الطعام المعروض في حرارة الغرفة يُتلف بعد 4 ساعات.",
        ],
      },
      {
        title: "عند الاستلام",
        items: [
          "الأغذية المبرّدة تصل بأقل من 4°C.",
          "الأغذية المجمّدة تصل بأبرد من −18°C.",
          "الأغذية المطبوخة الساخنة تصل بأعلى من 64°C.",
        ],
      },
    ],
    sourceTitle: "مصدر هذه المعلومات",
    source: [
      "كل رقم في هذه الصفحة مأخوذ من ",
      "دليل ممارسات سلامة الغذاء لمنشآت الخدمات الغذائية",
      " الصادر عن وزارة الصحة العامة (2020). الدليل إرشادات من الوزارة وليس نص القانون.",
    ],
    authority: [
      "في نوفمبر 2026 أنشأت قطر ",
      "الهيئة العامة لسلامة الغذاء",
      " لتتولى سلامة الغذاء بدلاً من الوزارة، وصدر قانون جديد للغذاء. قد تتغير القواعد، فراجع مفتشك.",
    ],
    disclaimer: "هذه الصفحة ملخّص وليست استشارة قانونية.",
    helpTitle: "فحص بلا ورقة وقلم",
    help: "حسّاس natour في كل ثلاجة وفريزر وحافظة تسخين يقرأ الحرارة كل 5 دقائق، وينبّهك عند تجاوز الحد، ويحفظ السجل عنك.",
    cta: "احجز عرضاً",
  },
};

const LINK =
  "font-semibold text-violet-700 underline underline-offset-4 hover:text-violet-900 focus-visible:outline-2 focus-visible:outline-violet-600";

/**
 * Temperatures are written Latin-style (−18°C) inside Arabic sentences; each one is set left to right on its own
 * so the minus sign stays in front of the number.
 */
function withTemps(text: string) {
  return text.split(/(−?\d+°C)/).map((part, i) =>
    i % 2 ? (
      <bdi key={i} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  );
}

export function RulesPage({ locale }: { locale: Locale }) {
  const copy = RULES[locale];
  return (
    <Article
      locale={locale}
      path="/food-temperature-rules"
      title={copy.title}
      note={copy.note}
    >
      <p className="mt-8 text-lg leading-relaxed text-ink">{copy.intro}</p>

      <ArticleSection title={copy.limitsTitle}>
        <dl className="mt-4 divide-y divide-line">
          {copy.limits.map(([what, limit]) => (
            <div
              key={what}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
            >
              <dt className="text-ink-muted">{what}</dt>
              <dd className="font-bold text-ink">{withTemps(limit)}</dd>
            </div>
          ))}
        </dl>
      </ArticleSection>

      {copy.sections.map((section) => (
        <ArticleSection key={section.title} title={section.title}>
          <ul className="mt-4 list-disc space-y-2 ps-5 leading-relaxed text-ink-muted marker:text-violet-600">
            {section.items.map((item) => (
              <li key={item}>{withTemps(item)}</li>
            ))}
          </ul>
        </ArticleSection>
      ))}

      <ArticleSection title={copy.sourceTitle}>
        <p className="mt-3 leading-relaxed text-ink-muted">
          {copy.source[0]}
          <a href={CODE_URL} rel="noopener" className={LINK}>
            {copy.source[1]}
          </a>
          {copy.source[2]}
        </p>
        <p className="mt-3 leading-relaxed text-ink-muted">
          {copy.authority[0]}
          <a href={AUTHORITY_URL} rel="noopener" className={LINK}>
            {copy.authority[1]}
          </a>
          {copy.authority[2]}
        </p>
        <p className="mt-3 leading-relaxed text-ink-muted">{copy.disclaimer}</p>
      </ArticleSection>

      <section className="mt-10 rounded-2xl bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-bold tracking-[-0.01em]">
          {copy.helpTitle}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-muted">{copy.help}</p>
        <Link
          href={`${localePath(locale, "/")}#demo`}
          className={`${buttons.primary} mt-5`}
        >
          {copy.cta}
        </Link>
      </section>
    </Article>
  );
}
