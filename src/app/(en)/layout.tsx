import { Analytics } from "@vercel/analytics/next";

import "../globals.css";
import { htmlClasses } from "../fonts";
import { siteMetadata } from "@/lib/meta";

export const metadata = siteMetadata("en");

/** The English pages. The Arabic pages have their own root layout in `(ar)`, so each sets its own language and direction. */
export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={htmlClasses}>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
