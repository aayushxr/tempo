import { Analytics } from "@vercel/analytics/next";

import "../globals.css";
import { htmlClasses } from "../fonts";
import { siteMetadata } from "@/lib/meta";

export const metadata = siteMetadata("ar");

/** The Arabic pages, under /ar: right to left, with the Arabic rules in globals.css switched on by `lang`. */
export default function ArabicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={htmlClasses}>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
