/** The live address of the site. Canonical links, link previews, the sitemap and structured data all use it. */
export const SITE_URL = "https://www.natour.tech";

export const PHONE = "+974 5205 8491";
export const PHONE_HREF = "tel:+97452058491";

const WHATSAPP_MESSAGE = {
  en: "Hello, I'm interested in natour. Please can we set up a meeting?",
  ar: "مرحبًا، أود معرفة المزيد عن natour. هل يمكننا تحديد موعد لاجتماع؟",
};
/** A WhatsApp chat with the team, with a greeting already typed in the page's language. */
export const whatsappUrl = (locale: "en" | "ar") =>
  `https://wa.me/97452058491?text=${encodeURIComponent(WHATSAPP_MESSAGE[locale])}`;
