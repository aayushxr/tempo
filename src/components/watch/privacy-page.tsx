import { Article, ArticleSection } from "./article";
import type { Locale } from "@/lib/i18n";

type Copy = {
  title: string;
  description: string;
  note: string;
  sections: { title: string; body: string[] }[];
};

/** The privacy policy in each language. The Arabic is a translation of the English; the English is the reference. */
export const PRIVACY: Record<Locale, Copy> = {
  en: {
    title: "Privacy policy",
    description:
      "What natour collects, why, and what you can ask us to do with it.",
    note: "Last updated 3 December 2026",
    sections: [
      {
        title: "What we collect",
        body: [
          "When you book a demo: your name, your restaurant, your mobile number and how many branches you have.",
          "When you use natour: the temperature readings from your sensors, the alerts they raise, and the names and phone numbers of the people you choose to receive those alerts.",
        ],
      },
      {
        title: "Why we collect it",
        body: [
          "We use your demo request only to contact you about a demo.",
          "We use sensor readings to show your dashboard, send alerts and produce your monthly temperature log. We use alert contacts only to send alerts by WhatsApp, SMS or phone call.",
        ],
      },
      {
        title: "Who we share it with",
        body: [
          "We do not sell your data. We share it only with the services we need to run natour, such as WhatsApp and SMS providers for sending alerts, and with authorities when the law requires it.",
        ],
      },
      {
        title: "How long we keep it",
        body: [
          "We keep demo requests while we are in touch with you. We keep your temperature records for as long as you are a customer, so you can show them at an inspection.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "You can ask us to show you, correct or delete the data we hold about you. We handle personal data in line with Qatar’s Law No. 13 of 2016 on Personal Data Privacy Protection.",
        ],
      },
      {
        title: "Contact",
        body: [
          "To ask about your data, use the form on our home page or reply to any message from natour.",
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    description: "ما الذي يجمعه natour، ولماذا، وما الذي يمكنك أن تطلبه منا.",
    note: "آخر تحديث: 3 ديسمبر 2026",
    sections: [
      {
        title: "ما الذي نجمعه",
        body: [
          "عند حجز عرض: اسمك، واسم مطعمك، ورقم جوالك، وعدد فروعك.",
          "عند استخدام natour: قراءات الحرارة من حسّاساتك، والتنبيهات الصادرة عنها، وأسماء وأرقام هواتف الأشخاص الذين تختارهم لاستلام التنبيهات.",
        ],
      },
      {
        title: "لماذا نجمعه",
        body: [
          "نستخدم طلب العرض للتواصل معك بشأن العرض فقط.",
          "نستخدم قراءات الحسّاسات لعرض لوحة المتابعة وإرسال التنبيهات وإعداد سجل الحرارة الشهري. ونستخدم جهات اتصال التنبيهات لإرسال التنبيهات فقط، عبر واتساب أو رسالة نصية أو اتصال هاتفي.",
        ],
      },
      {
        title: "مع من نشاركه",
        body: [
          "لا نبيع بياناتك. نشاركها فقط مع الخدمات اللازمة لتشغيل natour، مثل مزوّدي واتساب والرسائل النصية لإرسال التنبيهات، ومع الجهات الرسمية عندما يوجب القانون ذلك.",
        ],
      },
      {
        title: "مدة الاحتفاظ",
        body: [
          "نحتفظ بطلبات العرض ما دمنا على تواصل معك. ونحتفظ بسجلات الحرارة ما دمت عميلاً لدينا، لتتمكن من إبرازها عند التفتيش.",
        ],
      },
      {
        title: "حقوقك",
        body: [
          "يمكنك أن تطلب منا الاطلاع على بياناتك أو تصحيحها أو حذفها. نتعامل مع البيانات الشخصية وفق القانون القطري رقم 13 لسنة 2016 بشأن حماية خصوصية البيانات الشخصية.",
        ],
      },
      {
        title: "التواصل",
        body: [
          "للاستفسار عن بياناتك، استخدم النموذج في صفحتنا الرئيسية أو ردّ على أي رسالة من natour.",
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
      note={copy.note}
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
