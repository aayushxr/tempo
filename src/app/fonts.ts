import {
  Caveat,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Montserrat,
  Onest,
} from "next/font/google";

import { cn } from "@/lib/utils";

/** Body text, labels, buttons and forms. Fetched ahead of the page along with Montserrat. */
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  // No automatic stand-in font: it is Arial, whose own Arabic letters would draw every Arabic word (see below).
  adjustFontFallback: false,
});

/** Headings and the wordmark. */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  // No automatic stand-in font. It is Arial, which has Arabic letters of its own: sitting ahead of the Arabic
  // family in the list, it drew every Arabic word on Macs, iPhones and Windows.
  adjustFontFallback: false,
});

/**
 * Arabic text falls through to this family; Latin letters and digits stay in Onest (or Montserrat in headings).
 * It is fetched ahead on every page, English ones too: the build keeps one list of fonts to fetch ahead for the
 * whole site, so a second copy for the Arabic pages only (tried) still ends up on that list for everyone.
 */
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

/** Handwriting, for the signature and date on the certificate, far down the page. */
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  preload: false,
});

/** Only the brand page uses it. */
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  preload: false,
});

/** The classes every page's <html> carries, in either language. */
export const htmlClasses = cn(
  "h-full antialiased font-sans",
  onest.variable,
  montserrat.variable,
  plexArabic.variable,
  jetbrains.variable,
  caveat.variable,
);
