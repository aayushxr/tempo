import type { Metadata } from "next";
import Image from "next/image";

import { htmlClasses } from "./fonts";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Page not found | الصفحة غير موجودة | natour",
};

const BUTTON =
  "inline-flex h-12 items-center rounded-[var(--radius-button)] bg-violet-600 px-5 text-base font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * Shown for any address that is not a page. The site has one root layout per language, so this stands on its
 * own outside both and brings its own document, styles and fonts. It cannot tell which language the visitor
 * was reading, so it says the same thing in both.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={htmlClasses}>
      <body className="flex min-h-full flex-col">
        <main
          data-dark-page
          className="flex flex-1 flex-col items-center justify-center bg-violet-950 px-6 py-24 text-center text-white"
        >
          <Image
            src="/brand/natour-logo-reverse.svg"
            alt="natour"
            width={104}
            height={24}
            priority
            className="h-6 w-[104px]"
          />
          <h1 className="mt-12 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 max-w-md text-lg text-violet-200">
            This page doesn’t exist, or it has moved.
          </p>
          {/* Plain links: each language has its own root layout, and this page has a third, so these are full page loads. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className={`${BUTTON} mt-8`}>
            Back to home
          </a>
          <div lang="ar" dir="rtl" className="mt-12 flex flex-col items-center border-t border-white/15 pt-12">
            <h2 className="text-3xl font-bold sm:text-4xl">الصفحة غير موجودة</h2>
            <p className="mt-3 max-w-md text-lg text-violet-200">
              هذه الصفحة غير موجودة أو نُقلت.
            </p>
            <a href="/ar" className={`${BUTTON} mt-7`}>
              العودة إلى الرئيسية
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
