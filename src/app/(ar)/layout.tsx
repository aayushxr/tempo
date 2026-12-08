import type { Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";

import "../globals.css";
import { htmlClasses } from "../fonts";
import { translator } from "@/lib/i18n";
import { siteMetadata } from "@/lib/meta";

export const metadata = siteMetadata("ar");

/** The colour of the browser bar on phones: the top of every page is the dark violet. */
export const viewport: Viewport = { themeColor: "#22104f" };

/** The Arabic pages, under /ar: right to left, with the Arabic rules in globals.css switched on by `lang`. */
export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={htmlClasses}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only rounded-lg bg-paper px-4 py-2.5 font-semibold text-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:outline-2 focus:outline-violet-600"
        >
          {translator("ar")("Skip to content")}
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
