import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { htmlClasses } from "./fonts";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Page not found | natour",
};

/**
 * Shown for any address that is not a page. The site has one root layout per language, so this stands on its
 * own outside both and brings its own document, styles and fonts. It is in English for every address.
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
          <Link
            href="/"
            className="mt-8 inline-flex h-12 items-center rounded-[var(--radius-button)] bg-violet-600 px-5 text-base font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}
