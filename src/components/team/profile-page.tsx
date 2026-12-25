import { MailIcon, PhoneIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { WhatsAppGlyph, WhatsAppLink } from "@/components/watch/contact";
import { buttons } from "@/components/watch/new/ui";
import { Wordmark } from "@/components/watch/ui";
import { type Locale, localePath, translator } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";
import { PHONE_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";
import { findPerson, firstName, profilePath, TEAM } from "@/lib/team";

import { AskBox } from "./ask-box";

export type ProfileProps = { params: Promise<{ person: string }> };

export const profileParams = () => TEAM.map(({ slug }) => ({ person: slug }));

/** Reached from an email signature, so it stays out of search and has no Markdown copy. */
export async function profileMetadata(locale: Locale, { params }: ProfileProps): Promise<Metadata> {
  const person = findPerson((await params).person);
  if (!person) return {};
  const t = translator(locale);
  const base = pageMetadata(locale, profilePath(person), person.name, `${t(person.role)}, natour`);
  return { ...base, robots: { index: false, follow: true }, alternates: { ...base.alternates, types: {} } };
}

/** One person at natour: who they are, how to reach them, and a box that answers questions about natour. */
export async function ProfilePage({ locale, params }: ProfileProps & { locale: Locale }) {
  const person = findPerson((await params).person);
  if (!person) notFound();
  const t = translator(locale);
  const other = locale === "ar" ? "en" : "ar";

  return (
    <div className="flex min-h-dvh flex-col bg-violet-950 text-white">
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href={localePath(locale, "/")} className="rounded-lg text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Wordmark />
        </Link>
        {/* A plain link: each language has its own root layout. */}
        <a
          href={localePath(other, profilePath(person))}
          lang={other}
          className="-me-3 grid h-11 place-items-center rounded-lg px-3 text-[15px] font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
        >
          {other === "ar" ? "العربية" : "English"}
        </a>
      </header>

      <main id="main" className="mx-auto w-full max-w-2xl flex-1 px-5 pt-6 pb-16 sm:px-8 sm:pt-12">
        <span aria-hidden className="relative block size-28 sm:size-36">
          <span className="absolute inset-0 animate-turn bg-[url(/photos/sensor-plain.webp)] bg-size-[9000%_100%] bg-no-repeat motion-reduce:animate-none" />
          <span className="absolute inset-0 animate-turn-blink bg-[url(/photos/sensor-plain-led.webp)] bg-size-[9000%_100%] bg-no-repeat motion-reduce:animate-none" />
        </span>
        <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">
          <bdi>{person.name}</bdi>
        </h1>
        <p className="mt-2 text-lg text-violet-200">{t(person.role)}</p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <WhatsAppLink locale={locale} className={cn(buttons.glass, "h-11 px-4 text-[15px]")}>
            <WhatsAppGlyph className="size-4" />
            {t("WhatsApp")}
          </WhatsAppLink>
          <a href={PHONE_HREF} className={cn(buttons.glass, "h-11 px-4 text-[15px]")}>
            <PhoneIcon aria-hidden className="size-4" strokeWidth={2.25} />
            {t("Call")}
          </a>
          <a href={`mailto:${person.email}`} className={cn(buttons.glass, "h-11 px-4 text-[15px]")}>
            <MailIcon aria-hidden className="size-4" strokeWidth={2.25} />
            {t("Email")}
          </a>
        </div>

        <section aria-labelledby="ask-title" className="mt-12">
          <h2 id="ask-title" className="mb-4 text-2xl font-bold tracking-[-0.02em]">
            {locale === "ar" ? t("What would you like to know?") : `Ask ${firstName(person)}’s page about natour`}
          </h2>
          <AskBox slug={person.slug} locale={locale} />
          <p className="mt-5 text-sm leading-relaxed text-violet-200">
            {t("Automatic answers, from facts natour has confirmed. The team sees the questions but not who asked, so please leave out personal details.")}{" "}
            <Link href={localePath(locale, "/privacy")} className="underline underline-offset-4 hover:text-white">
              {t("Privacy policy")}
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
