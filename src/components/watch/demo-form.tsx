"use client";

import { CheckIcon } from "lucide-react";
import { type ReactNode, useActionState, useEffect, useId, useRef } from "react";

import { requestDemo, type DemoField, type DemoRequestState } from "./request-demo";
import { buttons } from "./ui";

const INITIAL: DemoRequestState = { status: "idle" };
const BRANCHES = ["1", "2 to 5", "6 or more"];

const input =
  "h-13 w-full rounded-[var(--radius-button)] border border-line bg-paper px-4 text-base text-ink placeholder:text-ink-subtle focus-visible:border-violet-600 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-violet-600/30 aria-invalid:border-breach";

/** The form appears twice, in the pop-up and at the foot of the page, so its ids are its own. `header` goes above the fields. */
export function DemoForm({ header }: { header?: ReactNode }) {
  const uid = useId();
  const [state, action, pending] = useActionState(requestDemo, INITIAL);
  const confirmation = useRef<HTMLDialogElement>(null);
  const errors: Partial<Record<DemoField, string>> = state.status === "invalid" ? state.errors : {};
  // After a request that didn't go through, the form keeps what was typed.
  const values = state.status === "invalid" || state.status === "failed" ? state.values : undefined;

  useEffect(() => {
    if (state.status === "sent") confirmation.current?.showModal();
  }, [state]);

  const describedBy = (name: DemoField, hint?: string) => [errors[name] && `${uid}-${name}-error`, hint].filter(Boolean).join(" ") || undefined;
  const error = (name: DemoField) =>
    errors[name] && (
      <p id={`${uid}-${name}-error`} className="mt-1.5 text-sm font-medium text-breach">
        {errors[name]}
      </p>
    );

  return (
    <>
      <form action={action} className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-paper p-6 text-ink shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] sm:p-8">
        {header}
        <div>
          <label htmlFor={`${uid}-name`} className="text-sm font-semibold">
            Your name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            required
            autoComplete="name"
            defaultValue={values?.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={`${input} mt-1.5`}
          />
          {error("name")}
        </div>

        <div>
          <label htmlFor={`${uid}-restaurant`} className="text-sm font-semibold">
            Restaurant
          </label>
          <input
            id={`${uid}-restaurant`}
            name="restaurant"
            required
            autoComplete="organization"
            defaultValue={values?.restaurant}
            aria-invalid={errors.restaurant ? true : undefined}
            aria-describedby={describedBy("restaurant")}
            className={`${input} mt-1.5`}
          />
          {error("restaurant")}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="text-sm font-semibold">
            Mobile number
          </label>
          <div className="relative mt-1.5">
            <span aria-hidden className="tabular pointer-events-none absolute inset-y-0 left-4 flex items-center font-mono text-base text-ink-muted">
              +974
            </span>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              minLength={8}
              autoComplete="tel-national"
              defaultValue={values?.phone}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy("phone", `${uid}-phone-hint`)}
              className={`${input} tabular pl-[4.25rem] font-mono`}
            />
          </div>
          {error("phone") || (
            <p id={`${uid}-phone-hint`} className="mt-1.5 text-sm text-ink-muted">
              We’ll call or WhatsApp you on this number.
            </p>
          )}
        </div>

        <fieldset>
          <legend className="text-sm font-semibold">Branches</legend>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {BRANCHES.map((option, index) => (
              <label
                key={option}
                className="flex h-12 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border border-line text-sm font-semibold text-ink-muted transition-colors has-checked:border-violet-600 has-checked:bg-violet-50 has-checked:text-violet-800 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-violet-600"
              >
                <input
                  type="radio"
                  name="branches"
                  value={option}
                  defaultChecked={values ? values.branches === option : index === 0}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        {state.status === "failed" && (
          <p role="alert" className="rounded-lg bg-breach/10 px-3.5 py-3 text-sm leading-snug font-medium text-breach">
            We couldn’t send your request. Please try again in a moment.
          </p>
        )}

        <button type="submit" disabled={pending} className={`${buttons.primary} h-13 w-full`}>
          {pending ? "Sending…" : "Book a demo"}
        </button>
        <p className="-mt-1 text-center text-sm text-ink-muted">We’ll be in touch within 24 hours.</p>
      </form>

      <dialog
        ref={confirmation}
        aria-labelledby={`${uid}-sent`}
        // In the pop-up, closing the confirmation closes the pop-up too.
        onClose={(event) => event.currentTarget.parentElement?.closest("dialog")?.close()}
        className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-[var(--radius-card)] bg-paper p-8 text-center text-ink shadow-2xl backdrop:bg-violet-950/60 backdrop:backdrop-blur-sm"
      >
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-mint-100">
          <span className="grid size-10 place-items-center rounded-full bg-mint-400 text-white">
            <CheckIcon aria-hidden className="size-6" strokeWidth={3} />
          </span>
        </span>
        <h3 id={`${uid}-sent`} className="mt-5 text-2xl font-bold tracking-[-0.02em]">
          Request sent
        </h3>
        <p className="mt-2 leading-relaxed text-ink-muted">
          Your request has been forwarded to the team. They’ll be in touch with you within 24 hours.
        </p>
        <form method="dialog" className="mt-6">
          <button className={`${buttons.primary} w-full`}>Done</button>
        </form>
      </dialog>
    </>
  );
}
