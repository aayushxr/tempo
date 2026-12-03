"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * The logo, fixed to the top of the window. Over the hero it sits on nothing;
 * once the hero has scrolled away it gets a dark bar behind it, so it stays
 * readable over the light sections.
 */
export function TopBar() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero");
      setSolid(window.scrollY > (hero ? hero.offsetHeight - 72 : 0));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      data-solid={solid}
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-300 data-[solid=true]:bg-violet-950"
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center px-4 transition-[height] duration-300 in-data-[solid=true]:h-14 sm:px-6">
        <a href="#" aria-label="natour, back to top" className="-my-2.5 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <Image src="/brand/natour-logo-reverse.svg" alt="natour" width={104} height={24} priority className="h-6 w-[104px]" />
        </a>
      </div>
    </header>
  );
}
