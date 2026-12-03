import Image from "next/image";

import { DemoForm } from "./demo-form";
import { layout } from "./ui";

export function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="scroll-mt-20 bg-paper">
      <div className={layout.wrap}>
       <div className={`${layout.panel} ${layout.pad} bg-violet-950 text-white`}>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_100%,rgb(102_52_238/0.7),transparent_70%)]" />
        <div className="mx-auto max-w-lg">
        <h2 id="demo-title" className={`${layout.heading} mb-8 text-center`}>
          Contact us now
        </h2>
        <DemoForm />
        </div>
       </div>
      </div>

      <footer>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-8 text-sm text-ink-muted sm:px-6">
          <Image src="/brand/natour-logo.svg" alt="natour" width={88} height={20} className="h-5 w-[88px]" />
          <span>© 2026 Natour</span>
        </div>
      </footer>
    </section>
  );
}
