"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";

import { buttons } from "@/components/watch/new/ui";
import { cn } from "@/lib/utils";

/** Copies a signature as formatted content, ready to paste into a mail app's signature box. */
export function CopySignature({ html, text, name }: { html: string; text: string; name: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  function copy() {
    // The older copy command, because the newer clipboard API is off on plain http (the Tailscale preview).
    const fill = (event: ClipboardEvent) => {
      event.preventDefault();
      event.clipboardData?.setData("text/html", html);
      event.clipboardData?.setData("text/plain", text);
    };
    document.addEventListener("copy", fill, { once: true });
    const ok = document.execCommand("copy");
    document.removeEventListener("copy", fill);
    setState(ok ? "copied" : "failed");
    setTimeout(() => setState("idle"), 2500);
  }

  const Icon = state === "copied" ? CheckIcon : CopyIcon;
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${name}’s signature`} className={cn(buttons.primary, "h-11 px-4 text-[15px]")}>
      <Icon aria-hidden className="size-4" strokeWidth={2.25} />
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Couldn’t copy" : "Copy signature"}</span>
    </button>
  );
}
