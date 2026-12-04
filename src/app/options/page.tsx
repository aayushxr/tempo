import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Natour | Design options", robots: { index: false } };

const OPTIONS = [
  { href: "/options/a", name: "A", title: "After Arkani", photo: "/photos/pass.jpg", note: "Full-screen kitchen photo with the product floating on it, pale framed canvas, one dark band." },
  { href: "/options/b", name: "B", title: "Field report", photo: "/photos/range.jpg", note: "Light editorial page led by photographs, captions under every picture, hairlines instead of cards." },
  { href: "/options/c", name: "C", title: "Control room", photo: "/photos/night.jpg", note: "Dark violet panel led by a live dashboard, readings in mono, wide photo bands between sections." },
];

export default function Options() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6">
      <Image src="/brand/natour-logo.svg" alt="natour" width={96} height={22} className="h-[22px] w-[96px]" />
      <h1 className="mt-10 text-4xl font-semibold tracking-[-0.035em]">Three design options</h1>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {OPTIONS.map((option) => (
          <li key={option.href}>
            <Link href={option.href} className="group block rounded-2xl ring-1 ring-line transition-shadow hover:shadow-[0_20px_50px_-25px_rgb(34_16_79/0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-t-2xl">
                <Image src={option.photo} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </span>
              <span className="block p-5">
                <span className="font-mono text-sm text-violet-600">Option {option.name}</span>
                <span className="mt-1 block text-xl font-semibold">{option.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-muted">{option.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
