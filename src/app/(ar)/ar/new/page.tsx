import type { Metadata } from "next";

import { HomeNew } from "@/components/watch/new/home";

/** The wide home page, kept beside the current one for comparison. Search engines are told to leave it out. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function ArabicNewHomePage() {
  return <HomeNew locale="ar" />;
}
