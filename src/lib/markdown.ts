/**
 * Plain Markdown copies of the public pages, for AI tools (served at /index.md, /privacy.md, /ar/index.md and so on,
 * and listed in /llms.txt).
 *
 * The words are the page's own: the privacy and rules pages share their copy objects, and the home page runs the same
 * English lines its components use through `t()`, so the Arabic follows. Navigation, the footer, forms and the
 * mock-ups (the phone's messages, the dashboard's readings, the sample log, the kitchen picture) are left out: their
 * names and numbers are made-up examples, not facts about natour.
 *
 * When the home page's copy changes, change it here too. `node scripts/check-markdown.mjs` fails when a line here is
 * no longer on the page, or a heading on the page is missing here.
 */
import { ALERT_CHANNELS, ALERT_LINES, DASHBOARD_CHIPS } from "@/components/watch/feature-copy";
import { PRIVACY } from "@/components/watch/privacy-page";
import { QUESTIONS } from "@/components/watch/questions";
import { AUTHORITY_URL, CODE_URL, RULES } from "@/components/watch/rules-page";
import { type Locale, localePath, translator } from "@/lib/i18n";
import { siteDescription } from "@/lib/meta";
import type { PagePath } from "@/lib/pages";
import { EMAIL, PHONE, SITE_URL, whatsappUrl } from "@/lib/site";

/** The facts strip under the hero. A copy of `FACTS` in `new/hero.tsx`, which is a client module. */
const HERO_FACTS = [
  ["Food Safety Authority compliant", "audited logs ready for inspection"],
  ["Real-time monitoring", "from every unit, day and night"],
  ["Easy installation", "nothing wired into your equipment"],
  ["24/7 support", "included in every package"],
] as const;

/** What the package includes. A copy of `INCLUDED` in `new/package.tsx`. */
const INCLUDED = [
  "1 base station + 15 wireless sensors",
  "Same-day installation",
  "24/7 customer support",
];

/** The text with the invisible marks that keep numbers left to right in Arabic taken out. */
const plain = (text: string) => text.replace(/[\u2066-\u2069]/g, "");

/** The home page's address, ready for an anchor: `https://www.natour.tech/`, `https://www.natour.tech/ar`. */
const homeUrl = (locale: Locale) => `${SITE_URL}${localePath(locale, "/")}`;

const join = (blocks: (string | false)[]) =>
  plain(blocks.filter(Boolean).join("\n\n")) + "\n";

function home(locale: Locale) {
  const t = translator(locale);
  const page = homeUrl(locale);
  return join([
    `# ${t("Watching every fridge and freezer in your kitchen, at 3am.")}`,
    `> ${siteDescription(locale)}`,
    HERO_FACTS.map(([title, note]) => `- **${t(title)}**: ${t(note)}`).join("\n"),
    `[${t("Book a demo")}](${page}#demo)`,

    `## ${t("Most kitchens still log temperatures by hand.")} natour ${t("does it for you.")}`,
    t("We put a wireless sensor inside each fridge and freezer. Nothing is wired into your equipment."),
    `### ${t("Wireless sensor")}`,
    t("Fits in any fridge or freezer and checks the temperature every 5 minutes."),
    `### ${t("Base station")}`,
    t("Sends real-time readings from every sensor to your dashboard."),
    `### ${t("See it in 42 seconds.")}`,
    `${t("Watch the temperature log")} ${t("fill itself in.")} [${t("Play the film")}](${SITE_URL}/video)`,

    `## ${t("Every fridge and freezer, watched.")} ${t("Every reading, on file.")}`,
    `### ${t("Live dashboard")}`,
    `${t("All your appliances,")} ${t("on one dashboard.")}`,
    DASHBOARD_CHIPS.map((chip) => `- ${t(chip.name)}`).join("\n"),
    `### ${t("Real-time alerts")}`,
    ALERT_LINES.map(([question, answer]) => `- ${t(question)} ${t(answer)}`).join("\n"),
    `${t("Alerts are sent by")}:\n${ALERT_CHANNELS.map((c) => `- ${t(c.name)}`).join("\n")}`,
    `### ${t("Certified")} ${t("inspection log")}`,
    `${t("Every reading,")} ${t("certified by natour.")}`,
    `- ${t("Food Safety Authority compliant")}`,
    `### ${t("No reply? It moves up your list.")}`,
    t("You decide who gets each alert. If nobody acts on it, it goes to the next person."),
    `### ${t("Power cut? Still recording.")}`,
    t("Sensors keep recording on their own. Every reading is uploaded once the connection is back."),
    `### ${t("All your kitchens, one dashboard.")}`,
    t("Each kitchen has its own base station and package. You see all of them in one place."),

    `## ${t("Our package")}`,
    `**${t("QAR 399")} ${t("/month")}**`,
    t("Zero commitment. Zero setup fees."),
    INCLUDED.map((item) => `- ${t(item)}`).join("\n"),
    t("Additional sensors are QAR\u00a025 per month each"),

    `## ${t("Commonly asked questions")}`,
    ...QUESTIONS.flatMap(({ q, a }) => [`### ${t(q)}`, t(a)]),

    `## ${t("Save your team 15 hours a month.")} ${t("Book a demo now.")}`,
    `[${t("Book a demo")}](${page}#demo)`,
    `${t("Prefer to talk?")}`,
    `- ${PHONE}\n- [${t("WhatsApp")}](${whatsappUrl(locale)})\n- [${EMAIL}](mailto:${EMAIL})`,
  ]);
}

function privacy(locale: Locale) {
  const copy = PRIVACY[locale];
  return join([
    `# ${copy.title}`,
    copy.note,
    ...copy.sections.flatMap((section) => [`## ${section.title}`, ...section.body]),
  ]);
}

function rules(locale: Locale) {
  const copy = RULES[locale];
  const link = ([before, text, after]: [string, string, string], url: string) =>
    `${before}[${text}](${url})${after}`;
  return join([
    `# ${copy.title}`,
    copy.note,
    copy.intro,
    `## ${copy.limitsTitle}`,
    copy.limits.map(([what, limit]) => `- ${what}: **${limit}**`).join("\n"),
    ...copy.sections.flatMap((section) => [
      `## ${section.title}`,
      section.items.map((item) => `- ${item}`).join("\n"),
    ]),
    `## ${copy.sourceTitle}`,
    link(copy.source, CODE_URL),
    link(copy.authority, AUTHORITY_URL),
    copy.disclaimer,
    `## ${copy.helpTitle}`,
    copy.help,
    `[${copy.cta}](${homeUrl(locale)}#demo)`,
  ]);
}

const BUILDERS: Record<PagePath, (locale: Locale) => string> = {
  "/": home,
  "/privacy": privacy,
  "/food-temperature-rules": rules,
};

/** The Markdown copy of one page in one language. */
export const pageMarkdown = (locale: Locale, path: PagePath) =>
  BUILDERS[path](locale);
