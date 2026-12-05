import {
  Caveat,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Montserrat,
} from "next/font/google";

import { cn } from "@/lib/utils";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

/** Arabic text falls through to this family; Latin letters and digits stay in Montserrat. */
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

/** Handwriting, for the signature and date on the certificate. */
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

/** The classes every page's <html> carries, in either language. */
export const htmlClasses = cn(
  "h-full antialiased font-sans",
  montserrat.variable,
  plexArabic.variable,
  jetbrains.variable,
  caveat.variable,
);
