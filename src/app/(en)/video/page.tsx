import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FilmPlayer } from "@/components/watch/film-player";
import { buttons } from "@/components/watch/new/ui";
import { PHONE, PHONE_HREF, SITE_URL, whatsappUrl } from "@/lib/site";

const TITLE = "natour: how it works, in 42 seconds";
const DESCRIPTION =
  "A small wireless sensor in each fridge and freezer. The log fills itself in, and you get a WhatsApp as soon as something's wrong, even at 3am.";

/**
 * The product film on a page of its own: the link we send by email and WhatsApp. English only, like the film,
 * and kept out of search: the home page says the same and is the page to find.
 */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: "/video", languages: {}, types: {} },
  openGraph: {
    type: "video.other",
    siteName: "natour",
    title: TITLE,
    description: DESCRIPTION,
    url: "/video",
    images: [{ url: "/video/natour-film-poster.jpg", width: 864, height: 1080, alt: "A paper fridge temperature log, filled in by hand." }],
    videos: [{ url: `${SITE_URL}/video/natour-film.mp4`, type: "video/mp4", width: 1080, height: 1350 }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/video/natour-film-poster.jpg"] },
};

export default function Page() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">
      <header className="bg-violet-950">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            aria-label="natour, home"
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
          <Link
            href="/#demo"
            className="inline-flex h-11 items-center rounded-[var(--radius-button)] bg-violet-600 px-4 text-[15px] font-semibold whitespace-nowrap text-white ring-1 ring-white/15 transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book a demo
          </Link>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-x-14 gap-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[auto_1fr]"
      >
        {/* As wide as the window's height allows, so the whole film and its controls fit on one screen. */}
        <FilmPlayer
          label="natour, how it works: a 42-second film with captions in English."
          play="Play the film"
          className="w-full max-w-[min(30rem,(100svh-9rem)*0.8)] justify-self-center shadow-[0_30px_70px_-30px_rgb(34_16_79/0.55)] lg:w-[min(30rem,(100svh-9rem)*0.8)]"
        />
        <div className="max-w-xl text-center max-lg:justify-self-center lg:text-start">
          <h1 className="text-4xl leading-[1.04] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl">
            Watching every fridge and freezer in your kitchen, at 3am.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-ink-muted">
            A small wireless sensor sits in each fridge and freezer. The log fills itself in, and you get a
            WhatsApp as soon as something&rsquo;s wrong.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href="/#demo" className={buttons.primary}>
              Book a demo
            </Link>
            <a href={whatsappUrl("en")} className={`${buttons.line} h-13 px-5.5 text-base`}>
              WhatsApp us
            </a>
          </div>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-8 text-sm text-ink-muted sm:px-6">
        <a href={PHONE_HREF} dir="ltr" className="font-semibold hover:text-ink">
          {PHONE}
        </a>
        <span dir="ltr">© 2026 natour</span>
      </footer>
    </div>
  );
}
