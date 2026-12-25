import { Article, ArticleSection } from "./article";
import type { Locale } from "@/lib/i18n";
import { EMAIL, PHONE } from "@/lib/site";
import { pageModified } from "@/lib/pages";

type Copy = {
  title: string;
  description: string;
  note: string;
  sections: { title: string; body: string[] }[];
};

/** The phone number reads left to right inside an Arabic sentence too. */
const PHONE_LTR = `⁦${PHONE}⁩`;

/** The privacy policy in each language. The Arabic is a translation of the English; the English is the reference. */
export const PRIVACY: Record<Locale, Copy> = {
  en: {
    title: "Privacy policy",
    description:
      "What natour collects, why, and what you can ask us to do with it.",
    note: "Last updated 25 December 2026",
    sections: [
      {
        title: "What we collect",
        body: [
          "When you request a demo: your name, your restaurant, your mobile number with its country code, how many branches you have, the language you used and, if you followed one of our links, where it was posted (Instagram, for example).",
          "When you call us or message us on WhatsApp: your number and what you tell us.",
          "When you visit this site: anonymous counts of which pages are opened, from which country and kind of device, and whether the form or the WhatsApp button was used. We set no cookies and the counts do not identify you.",
          "When you use natour: the temperature readings from your sensors, the alerts they raise, and the names and phone numbers of the people you choose to receive those alerts.",
        ],
      },
      {
        title: "Why we collect it",
        body: [
          "We use your demo request, call or message only to contact you about natour.",
          "We use the visit counts to see which parts of the site are useful.",
          "We use sensor readings to show your dashboard, send alerts and produce your monthly temperature log. We use alert contacts only to send alerts by WhatsApp, SMS or phone call.",
        ],
      },
      {
        title: "Who we share it with",
        body: [
          "We do not sell your data. We share it only with the services we need to run natour: Vercel, which hosts this site and counts visits; the tools we use to receive and follow up demo requests; WhatsApp and SMS providers for sending alerts; and authorities when the law requires it.",
          "Some of these services keep data on servers outside Qatar.",
        ],
      },
      {
        title: "How long we keep it",
        body: [
          "We keep a demo request for up to 12 months after we last spoke, then delete it. We keep your temperature records for as long as you are a customer, so you can show them at an inspection.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "You can ask us to show you, correct or delete the data we hold about you. We handle personal data in line with Qatar’s Law No. (13) of 2016 on the Protection of Personal Data Privacy.",
        ],
      },
      {
        title: "Contact",
        body: [
          `To ask about your data, call or WhatsApp us on ${PHONE} or email ${EMAIL}.`,
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    description: "ما البيانات التي يجمعها natour، ولماذا، وما الذي يمكنك أن تطلبه منا بشأنها.",
    note: "آخر تحديث: 25 ديسمبر 2026",
    sections: [
      {
        title: "البيانات التي نجمعها",
        body: [
          "عند طلب عرض توضيحي: اسمك، واسم مطعمك، ورقم جوالك مع رمز الدولة، وعدد فروعك، واللغة التي استخدمتها، والمكان الذي نُشر فيه الرابط (مثل إنستغرام) إن وصلت إلينا عبر أحد روابطنا.",
          "عند الاتصال بنا أو مراسلتنا على واتساب: رقمك وما تخبرنا به.",
          "عند زيارة هذا الموقع: إحصاءات مجهولة الهوية عن الصفحات التي تُفتح، والدولة ونوع الجهاز الذي تُفتح منه، وما إذا استُخدم النموذج أو زر واتساب. لا نضع ملفات تعريف الارتباط، ولا تكشف هذه الإحصاءات هويتك.",
          "عند استخدام natour: قراءات درجات الحرارة من حساساتك، والتنبيهات التي تصدرها، وأسماء الأشخاص الذين تختارهم لاستلام هذه التنبيهات وأرقام هواتفهم.",
        ],
      },
      {
        title: "سبب جمعها",
        body: [
          "نستخدم طلب العرض التوضيحي أو المكالمة أو الرسالة للتواصل معك بشأن natour فقط.",
          "نستخدم إحصاءات الزيارات لمعرفة أجزاء الموقع المفيدة.",
          "نستخدم قراءات الحساسات لعرض لوحة المتابعة وإرسال التنبيهات وإعداد سجل درجات الحرارة الشهري. ونستخدم جهات اتصال التنبيهات لإرسال التنبيهات فقط، عبر واتساب أو رسالة نصية أو مكالمة هاتفية.",
        ],
      },
      {
        title: "الجهات التي نشاركها معها",
        body: [
          "لا نبيع بياناتك. ولا نشاركها إلا مع الخدمات التي نحتاجها لتشغيل natour: شركة Vercel التي تستضيف هذا الموقع وتحصي الزيارات، والأدوات التي نستخدمها لاستلام طلبات العروض التوضيحية ومتابعتها، ومزودي خدمات واتساب والرسائل النصية لإرسال التنبيهات، والجهات الرسمية عندما يقتضي القانون ذلك.",
          "تحتفظ بعض هذه الخدمات بالبيانات على خوادم خارج قطر.",
        ],
      },
      {
        title: "مدة الاحتفاظ بها",
        body: [
          "نحتفظ بطلب العرض التوضيحي لمدة تصل إلى 12 شهرًا من آخر تواصل بيننا، ثم نحذفه. ونحتفظ بسجلات درجات الحرارة طوال فترة اشتراكك، لتتمكن من عرضها عند التفتيش.",
        ],
      },
      {
        title: "حقوقك",
        body: [
          "يمكنك أن تطلب منا عرض البيانات التي نحتفظ بها عنك أو تصحيحها أو حذفها. ونتعامل مع البيانات الشخصية وفقًا للقانون رقم (13) لسنة 2016 بشأن حماية خصوصية البيانات الشخصية.",
        ],
      },
      {
        title: "تواصل معنا",
        body: [
          `للاستفسار عن بياناتك، اتصل بنا أو راسلنا عبر واتساب على الرقم ${PHONE_LTR}، أو بالبريد الإلكتروني على ⁦${EMAIL}⁩.`,
        ],
      },
    ],
  },
};

export function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = PRIVACY[locale];
  return (
    <Article
      locale={locale}
      path="/privacy"
      title={copy.title}
      description={copy.description}
      note={copy.note}
      modified={pageModified("/privacy")}
    >
      {copy.sections.map((section) => (
        <ArticleSection key={section.title} title={section.title}>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-ink-muted">
              {paragraph}
            </p>
          ))}
        </ArticleSection>
      ))}
    </Article>
  );
}
