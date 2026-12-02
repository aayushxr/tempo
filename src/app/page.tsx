import Image from "next/image";
import Link from "next/link";

// Temporary holding page: the real landing page comes next.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-24 text-center">
      <Image src="/brand/natour-logo.svg" alt="Natour" width={221} height={51} priority />
      <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
        Always on watch.
      </h1>
      <p lang="ar" dir="rtl" className="font-arabic text-2xl text-ink-muted">
        ناطور مطبخك، ليل نهار.
      </p>
      <Link
        href="/brand"
        className="rounded-[var(--radius-button)] bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700"
      >
        View the brand kit
      </Link>
    </main>
  );
}
