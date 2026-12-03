import Image from "next/image";
import Link from "next/link";

import { DemoForm } from "./demo-form";
import { layout } from "./ui";

export function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
       <div className={`${layout.panel} ${layout.pad} bg-violet-950 text-white`}>
        <div className="mx-auto max-w-[25rem]">
        <h2 id="demo-title" className={`${layout.heading} mb-6 text-center`}>
          Contact us now
        </h2>
        <DemoForm />
        </div>
       </div>
      </div>

      <footer>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-8 text-sm text-ink-muted sm:px-6">
          <Image src="/brand/natour-logo.svg" alt="natour" width={88} height={20} className="h-5 w-[88px]" />
          <span className="flex items-center gap-5">
            <Link href="/privacy" className="-my-3 py-3 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-violet-600">
              Privacy policy
            </Link>
            © 2026 Natour
          </span>
        </div>
      </footer>
    </section>
  );
}
