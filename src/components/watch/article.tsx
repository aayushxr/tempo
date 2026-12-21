import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { type Locale, localePath, translator } from "@/lib/i18n";
import { pageData } from "@/lib/structured-data";

/**
 * The frame of a plain reading page (privacy policy, temperature rules): the logo bar, one narrow column and a
 * small footer. `path` is the page's own address without the language, so the bar can link to the other language.
 */
export function Article({
  locale,
  path,
  title,
  description,
  note,
  modified,
  article,
  children,
}: {
  locale: Locale;
  path: string;
  title: string;
  /** The page's one-line summary, as in its meta description. */
  description: string;
  /** The small line under the title, such as when the page was last updated. */
  note: string;
  /** The date in `note`, as YYYY-MM-DD, for search engines. */
  modified: string;
  /** A page written to be read and cited (the rules), rather than a plain page (privacy). */
  article?: boolean;
  children: ReactNode;
}) {
  const other: Locale = locale === "ar" ? "en" : "ar";
  const t = translator(locale);
  return (
    <div className="flex min-h-full flex-1 flex-col bg-paper">
      <script
        type="application/ld+json"
        // `<` is escaped so no text in the data can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            pageData({ locale, path, title, description, modified, article }),
          ).replace(/</g, "\\u003c"),
        }}
      />
      <header className="bg-violet-950">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href={localePath(locale, "/")}
            aria-label={locale === "ar" ? "natour، الرئيسية" : "natour, home"}
            className="-my-2.5 shrink-0 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src="/brand/natour-logo-reverse.svg"
              alt="natour"
              width={104}
              height={24}
              className="h-6 w-[104px] shrink-0"
            />
          </Link>
          <div className="flex items-center gap-4 sm:gap-5">
            {/* A plain link, not next/link: the other language has its own root layout, so it is a full page load. */}
            <a
              href={localePath(other, path)}
              lang={other}
              className="-my-3 py-3 text-sm font-semibold text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {other === "ar" ? "العربية" : "English"}
            </a>
            {/* Straight to the details form on the home page. */}
            <Link
              href={`${localePath(locale, "/")}#demo`}
              className="inline-flex h-11 items-center rounded-[var(--radius-button)] bg-violet-600 px-4 text-[15px] font-semibold whitespace-nowrap text-white ring-1 ring-white/15 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-10"
            >
              {t("Book a demo")}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-ink-muted">{note}</p>
        {children}
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-8 text-sm text-ink-muted sm:px-6">
        <Image
          src="/brand/natour-logo.svg"
          alt="natour"
          width={88}
          height={20}
          className="h-5 w-[88px]"
        />
        <span dir="ltr">© 2026 natour</span>
      </footer>
    </div>
  );
}

/** One titled part of a reading page, ruled off from the one above. */
export function ArticleSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 border-t border-line pt-6">
      <h2 className="text-xl font-bold tracking-[-0.01em]">{title}</h2>
      {children}
    </section>
  );
}
