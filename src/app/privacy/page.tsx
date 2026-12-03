import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy | Natour",
  description: "What Natour collects, why, and what you can ask us to do with it.",
};

const SECTIONS = [
  {
    title: "What we collect",
    body: [
      "When you book a demo: your name, your restaurant, your mobile number and how many branches you have.",
      "When you use Natour: the temperature readings from your sensors, the alerts they raise, and the names and phone numbers of the people you choose to receive those alerts.",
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
      "We do not sell your data. We share it only with the services we need to run Natour, such as WhatsApp and SMS providers for sending alerts, and with authorities when the law requires it.",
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
    body: ["To ask about your data, use the form on our home page or reply to any message from Natour."],
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-paper">
      <header className="bg-violet-950">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
          <Link href="/" aria-label="natour, home" className="-my-2.5 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <Image src="/brand/natour-logo-reverse.svg" alt="natour" width={104} height={24} className="h-6 w-[104px]" />
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-5xl">Privacy policy</h1>
        <p className="mt-3 text-sm text-ink-muted">Last updated 3 December 2026</p>

        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-10 border-t border-line pt-6">
            <h2 className="text-xl font-bold tracking-[-0.01em]">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-ink-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-8 text-sm text-ink-muted sm:px-6">
        <Image src="/brand/natour-logo.svg" alt="natour" width={88} height={20} className="h-5 w-[88px]" />
        <span>© 2026 Natour</span>
      </footer>
    </div>
  );
}
