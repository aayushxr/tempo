import { QUESTIONS } from "@/components/watch/questions";

/**
 * What a profile page can answer. Every answer is a line from the website or founder/product-facts.md, so the page
 * can never claim something natour hasn't confirmed. A question that matches nothing goes to a person instead.
 */
type Topic = { id: string; answer: string; match: RegExp };

const faq = (start: string) => {
  const item = QUESTIONS.find(({ q }) => q.startsWith(start));
  if (!item) throw new Error(`No website question starts with "${start}"`);
  return item.a;
};

/** Checked from the top: the first topic that matches answers, so narrow subjects sit above broad ones. */
const TOPICS: Topic[] = [
  {
    id: "hot",
    answer: "No. natour watches cold units only: fridges, freezers and cold rooms.",
    match: /\b(hot|warm|oven|bain|heated)\b|ساخن|حار|فرن/i,
  },
  {
    id: "extra",
    answer: "Yes. You can add sensors and base stations to the package at an extra charge. Tell us how many units you have and we will give you a price.",
    match: /\b(extra|additional|more|add)\b.*\b(sensors?|base|stations?|fridges?|freezers?|units?)\b|(إضافي|اضافي|إضافة|اضافة|أكثر من 15).*(حساس|محط|ثلاج|فريزر)|حساسات? (إضافي|اضافي)/i,
  },
  {
    id: "kitchens",
    answer: faq("What if I have more than one kitchen"),
    match: /\b(kitchens|branch(es)?|locations?|sites|outlets?|multiple|chain)\b|فروع|فرع|مطابخ|أكثر من مطبخ/i,
  },
  {
    id: "outage",
    answer: faq("What if the power"),
    match: /\b(outage|power (cut|goes|is|fails?|failure)|electricity|offline|internet|disconnect(ed)?|connection)\b|كهرباء|انقط|إنترنت|انترنت/i,
  },
  {
    id: "battery",
    answer: faq("How long do the sensor batteries"),
    match: /\bbatter(y|ies)\b|بطاري/i,
  },
  {
    id: "authority",
    answer: faq("Is natour recognised"),
    match: /\b(gafs|moph|authority|ministry|inspect\w*|complian\w*|recogni[sz]ed?|approved|certif\w*|logs?|haccp|audits?)\b|هيئة|وزارة|مفتش|تفتيش|معتمد|سجل/i,
  },
  {
    id: "commitment",
    answer: "There is no commitment and no setup fee. You pay by the month.",
    match: /\b(contracts?|commit(ment)?|cancel\w*|setup fees?|minimum|lock(ed)?)\b|عقد|التزام|إلغاء|الغاء|رسوم/i,
  },
  {
    id: "alerts",
    answer: "The moment a unit goes out of range, by WhatsApp, SMS or phone call. You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.",
    match: /\b(alert\w*|alarms?|notif\w*|sms|text message|call me|whatsapp|warn\w*)\b|تنبيه|إنذار|انذار|إشعار|اشعار|واتساب/i,
  },
  {
    id: "wifi",
    answer: "Each kitchen gets one base station. It connects to your Wi-Fi and sends the sensor readings to your dashboard.",
    match: /\b(wi-?fi|network|base station|gateway|sim)\b|واي ?فاي|شبكة|المحطة/i,
  },
  {
    id: "dashboard",
    answer: "You see every unit on one live dashboard. It syncs every 5 minutes and can email you reports on a schedule.",
    match: /\b(dashboard|app|reports?|history|online|remote(ly)?|see (the|my)|readings?)\b|لوحة|تطبيق|تقرير|تقارير|قراءات/i,
  },
  {
    id: "price",
    answer: "QAR 399 a month per kitchen. That includes 1 base station, 15 wireless sensors, same-day installation and 24/7 customer support, with no setup fee.",
    match: /\b(price|prices|pricing|cost|costs|how much|fee|fees|pay|expensive|qar|package|monthly|subscription)\b|سعر|أسعار|اسعار|تكلف|بكم|كم (يكلف|السعر)|باقة|اشتراك/i,
  },
  {
    id: "install",
    answer: "We install everything in one visit, the same day. The sensors are wireless and sit inside each unit, and nothing is wired into your fridges or freezers.",
    match: /\b(install\w*|set ?up|equipment|wir(e|ed|ing)|drill\w*)\b|تركيب|معدات|أسلاك|اسلاك/i,
  },
  {
    id: "support",
    answer: "Support is included 24/7, in Arabic and English, from a local team in Doha.",
    match: /\b(support|help|arabic|maintenance|broken|doha|based|language)\b|دعم|مساعدة|صيانة|الدوحة|العربية/i,
  },
  {
    id: "demo",
    answer: "You can book a demo on our home page, or message us on WhatsApp and we will arrange a time.",
    match: /\b(demo|meet(ing)?|visit|book|appointment|start|sign up|buy|order)\b|عرض توضيحي|موعد|اجتماع|حجز|احجز|أبدأ|ابدأ/i,
  },
  {
    id: "what",
    answer: "natour puts a wireless sensor in every fridge, freezer and cold room in your kitchen and checks the temperature every 5 minutes. If a unit goes out of range, you are told straight away.",
    // Only the general question. "How accurate are the sensors?" must reach a person, not this answer.
    match: /\b(what (is|does|do|are) (natour|it|this|you)\b|how (does|do) (natour|it|this|the sensors?|you) works?|what you do|tell me (more )?about (natour|it|this))|ما هو natour|ما هو ناطور|ماذا (يفعل|تفعلون|تقدمون)|كيف يعمل/i,
  },
];

export const SUGGESTIONS = [
  "What does natour do?",
  "How much does it cost?",
  "How are we alerted?",
  "Is natour recognised by the General Authority for Food Safety?",
];

/** The confirmed answer to a question (in English, for `t()`), or null when there isn't one. */
export function findAnswer(question: string): string | null {
  return TOPICS.find(({ match }) => match.test(question))?.answer ?? null;
}
