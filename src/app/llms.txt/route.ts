import { PRIVACY } from "@/components/watch/privacy-page";
import { RULES } from "@/components/watch/rules-page";
import { type Locale, localePath } from "@/lib/i18n";
import { siteDescription } from "@/lib/meta";
import { absoluteUrl, markdownPath, PAGES, type PagePath } from "@/lib/pages";
import { PHONE, whatsappUrl } from "@/lib/site";

/**
 * The index for AI tools (https://llmstxt.org): what natour is, and a link to the Markdown copy of every public
 * page in both languages. Titles and descriptions are the pages' own.
 */
const HOME_TITLE = { en: "Home page", ar: "الصفحة الرئيسية" };

function about(locale: Locale, path: PagePath) {
  if (path === "/") return { title: HOME_TITLE[locale], description: siteDescription(locale) };
  const copy = path === "/privacy" ? PRIVACY[locale] : RULES[locale];
  return { title: copy.title, description: copy.description };
}

/**
 * Facts an AI tool should get right when it describes natour. Each one is said on the site itself (the package,
 * the questions, the features); keep them in step with it and with founder/product-facts.md.
 */
const KEY_FACTS = [
  "Serves commercial kitchens in Doha, Qatar: fridges, freezers and cold rooms (cold units only).",
  "A wireless sensor sits inside each fridge and freezer and checks the temperature every 5 minutes. One base station per kitchen sends the readings to a live dashboard.",
  "Alerts go out by WhatsApp, SMS and phone call the minute a unit goes out of range.",
  "Each month natour signs off the kitchen's temperature inspection log, ready to show a General Authority for Food Safety inspector.",
  "Price: QAR 399 per month per kitchen, for 1 base station and 15 wireless sensors. Additional sensors are QAR 25 per month each.",
  "No commitment and no setup fees. Everything is installed in one visit; nothing is wired into the fridges or freezers.",
];

const markdownLinks = (locale: Locale) =>
  PAGES.map(({ path }) => {
    const { title, description } = about(locale, path);
    return `- [${title}](${absoluteUrl(markdownPath(locale, path))}): ${description}`;
  }).join("\n");

const htmlLinks = () =>
  (["en", "ar"] as const)
    .flatMap((locale) =>
      PAGES.map(({ path }) => `- [${about(locale, path).title} (HTML)](${absoluteUrl(localePath(locale, path))})`),
    )
    .join("\n");

export function GET() {
  const body = [
    "# natour",
    `> Temperature monitoring for kitchens in Qatar. ${siteDescription("en")}`,
    "The site is in English (/) and Arabic (/ar). Every page has a plain Markdown copy: add `.md` to its address (`/index.md` for a home page), or request the page with `Accept: text/markdown`.",
    "## Key facts",
    KEY_FACTS.map((fact) => `- ${fact}`).join("\n"),
    "## Contact",
    `- Phone: ${PHONE}\n- WhatsApp: ${whatsappUrl("en").split("?")[0]}\n- Book a demo: ${absoluteUrl("/")}/#demo`,
    "## English",
    markdownLinks("en"),
    "## العربية",
    markdownLinks("ar"),
    "## Optional",
    htmlLinks(),
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
