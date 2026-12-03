"use client";

import { XIcon } from "lucide-react";

import { DemoForm } from "./demo-form";

const ID = "demo-dialog";

/**
 * Opens the demo form as a pop-up. Used as the click handler of a link to `#demo`,
 * so the link still leads to the form at the foot of the page if the pop-up is unavailable.
 */
export function openDemo(event: { preventDefault(): void }) {
  const dialog = document.getElementById(ID);
  if (!(dialog instanceof HTMLDialogElement)) return;
  event.preventDefault();
  dialog.showModal();
}

export function DemoDialog() {
  return (
    <dialog
      id={ID}
      aria-labelledby="demo-dialog-title"
      // A click on the backdrop lands on the dialog itself; a click on the form does not.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(25rem,calc(100vw-2rem))] overflow-y-auto rounded-[1.75rem] bg-transparent p-0 backdrop:bg-violet-950/70 backdrop:backdrop-blur-sm"
    >
      <DemoForm
        header={
          <div className="flex items-center justify-between gap-4">
            <h2 id="demo-dialog-title" className="text-[1.75rem] leading-none font-extrabold tracking-[-0.035em]">
              Book a demo
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={(event) => event.currentTarget.closest("dialog")?.close()}
              className="-my-1 -mr-1.5 grid size-11 place-items-center rounded-full bg-surface text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-violet-600"
            >
              <XIcon aria-hidden className="size-4" strokeWidth={2.5} />
            </button>
          </div>
        }
      />
    </dialog>
  );
}
