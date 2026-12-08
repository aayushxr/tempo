import {
  Caveat,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Montserrat,
} from "next/font/google";

import { cn } from "@/lib/utils";

/** The one Latin face: headings, the wordmark, body text, labels, buttons and forms. */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  // No automatic stand-in font. It is Arial, which has Arabic letters of its own: sitting ahead of the Arabic
  // family in the list, it drew every Arabic word on Macs, iPhones and Windows.
  adjustFontFallback: false,
});

/**
 * Arabic text falls through to this family; Latin letters and digits stay in Montserrat.
 * The build keeps one list of fonts to fetch ahead for the whole site (a copy for the Arabic pages only was
 * tried and still landed on everyone's list), so it is left off that list; see `preload` below.
 */
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  // Not fetched ahead: it was four files (about 140 KB) at top priority on every English page too, which held
  // back the hero headline on phones. Arabic pages fetch it as soon as the styles ask for it.
  preload: false,
});

/** Handwriting, for the date on the certificate, far down the page. */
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
  montserrat.variable,
  plexArabic.variable,
  jetbrains.variable,
  caveat.variable,
);
