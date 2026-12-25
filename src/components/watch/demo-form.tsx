"use client";

import { track } from "@vercel/analytics";
import { ArrowLeftIcon, CheckIcon } from "lucide-react";
import {
  type FormEvent,
  type ReactNode,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/utils";

import { CountryCode } from "./country-code";
import {
  requestDemo,
  type DemoField,
  type DemoRequestState,
} from "./request-demo";
import { buttons } from "./ui";
import { type Locale, translator, localePath } from "@/lib/i18n";

const INITIAL: DemoRequestState = { status: "idle" };
const BRANCHES = ["1", "2 to 5", "6 or more"];
/** The questions, asked one at a time: how many branches, which restaurant, whom to contact. */
const STEPS = 3;

/** The box. The label sits inside it, so the text goes in the lower part. */
const box =
  "rounded-lg border border-line bg-paper transition-colors hover:border-ink/25 aria-invalid:border-breach";
const focusRing =
  "focus-visible:border-violet-600 focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-violet-600/20";
const input = `peer h-[3.125rem] w-full px-3.5 pt-[1.125rem] pb-1 text-base text-ink placeholder:text-transparent sm:text-[15px] ${box} ${focusRing}`;

/**
 * A label inside the box. It sits in the middle while the box is empty, like a placeholder, and moves up
 * and shrinks once you type in it, so you never lose sight of which box is which.
 * It must come straight after its input (the input is the `peer`).
 */
const floating =
  "pointer-events-none absolute start-3.5 top-1.5 text-[11.5px] font-medium text-ink-muted transition-[top,translate,font-size,color] duration-150 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[11.5px] peer-focus:font-medium peer-focus:text-violet-700";
const question =
  "text-xl leading-tight font-bold tracking-[-0.02em] text-ink rtl:leading-snug rtl:tracking-normal";

type Props = {
  /** Goes above the fields. */
  header?: ReactNode;
  submit?: string;
  className?: string;
  locale?: Locale;
};

/**
 * The details form: three short questions, one at a time, so nobody meets a wall of boxes. The first is a tap.
 * Every question stays in the form, stacked in one place with only the current one visible: answers survive going
 * back, they are all sent together, and the card is as tall as the tallest question, so it never jumps.
 * It appears more than once on the page, so its ids are its own.
 */
export function DemoForm({
  header,
  submit,
  className,
  locale = "en",
}: Props) {
  const t = translator(locale);
  const uid = useId();
  const [state, action, pending] = useActionState(requestDemo, INITIAL);
  const confirmation = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  /** The send already confirmed, so coming back to the page doesn't confirm it (or count it) a second time. */
  const confirmed = useRef(0);
  const [step, setStep] = useState(1);
  const [branches, setBranches] = useState("");
  /** The restaurant is checked when leaving its question, before anything is sent. */
  const [noRestaurant, setNoRestaurant] = useState(false);
  const [handled, setHandled] = useState(state);
  if (handled !== state) {
    setHandled(state);
    // Back to the question that needs correcting, or to the start once everything has gone through.
    if (state.status === "invalid") setStep(state.errors.restaurant ? 2 : 3);
    if (state.status === "sent") {
      setStep(1);
      setBranches("");
    }
  }
  const errors: Partial<Record<DemoField, string>> =
    state.status === "invalid" ? { ...state.errors } : {};
  if (noRestaurant) errors.restaurant = "Enter your restaurant name.";
  // After a request that didn't go through, the form keeps what was typed.
  const values =
    state.status === "invalid" || state.status === "failed"
      ? state.values
      : undefined;

  useEffect(() => {
    if (state.status === "invalid") {
      // Straight to the first box that needs correcting; its message is read out as an alert.
      form.current?.querySelector<HTMLElement>("input[aria-invalid]")?.focus();
      return;
    }
    if (state.status !== "sent" || confirmed.current === state.at) return;
    confirmed.current = state.at;
    confirmation.current?.showModal();
    // Custom events show in Vercel Web Analytics on the Pro plan; on Hobby they are dropped.
    track("Details sent");
  }, [state]);

  /** The furthest question reached, so going back and forth isn't counted twice. */
  const furthest = useRef(1);
  /** Where the visit came from (the utm_source on natour's own links, such as /ig), sent along with the request. */
  const source = useRef<HTMLInputElement>(null);

  /** Shows a question and puts the cursor in it. Done within the tap itself, or an iPhone won't open its keyboard. */
  function go(to: number) {
    flushSync(() => setStep(to));
    const shown = form.current?.querySelector(`[data-step="${to}"]`);
    (
      shown?.querySelector<HTMLElement>("[aria-pressed=true]") ??
      shown?.querySelector<HTMLElement>("input:not([type=hidden]), button")
    )?.focus();
    // Which question people stop at. Like "Details sent", it shows on the Pro plan only.
    if (to > furthest.current) {
      furthest.current = to;
      track("Demo question", { question: to });
    }
  }

  /** Enter and the Continue button both land here; only the last question sends the form. */
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (step === STEPS) {
      // Enter pressed again while it is on its way would send the same request twice.
      if (pending) event.preventDefault();
      else if (source.current)
        source.current.value =
          new URLSearchParams(window.location.search).get("utm_source") ?? "";
      return;
    }
    event.preventDefault();
    if (step === 1) {
      if (branches) go(2);
      return;
    }
    const box = event.currentTarget.elements.namedItem("restaurant");
    if (box instanceof HTMLInputElement && !box.value.trim()) {
      setNoRestaurant(true);
      box.focus();
      return;
    }
    go(3);
  }

  /** The questions share one grid cell. A hidden one can't be tabbed to or read out. */
  const stepClass = (n: number) =>
    cn("col-start-1 row-start-1 min-w-0", step !== n && "invisible");

  const describedBy = (name: DemoField) =>
    errors[name] ? `${uid}-${name}-error` : undefined;
  const error = (name: DemoField) =>
    errors[name] && (
      <p
        id={`${uid}-${name}-error`}
        role="alert"
        className="mt-1.5 text-sm font-medium text-breach"
      >
        {t(errors[name] ?? "")}
      </p>
    );

  return (
    <>
      <form
        ref={form}
        action={action}
        onSubmit={onSubmit}
        // The browser's own "fill out this field" bubble is in the browser's language, not the page's.
        noValidate
        className={cn(
          "flex flex-col gap-5 text-ink",
          // The pop-up crops what runs past it, so it grows to make room for the open list of countries.
          "[dialog_&]:has-[[role=listbox]]:pb-60",
          className,
        )}
      >
        {header}
        {/* A trap for bots: people never see or reach this box, so anything in it marks the request as spam. */}
        <div aria-hidden className="absolute size-px overflow-hidden opacity-0">
          <label>
            Leave this empty
            <input name="referral_code" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <input type="hidden" name="language" value={locale} />
        <input ref={source} type="hidden" name="source" />

        <div>
          <div className="flex min-h-11 items-center justify-between gap-4">
            <p className="text-sm font-medium text-ink-muted">
              {t(`Question ${step} of ${STEPS}`)}
            </p>
            {step > 1 && (
              <button
                type="button"
                onClick={() => go(step - 1)}
                className="-me-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-violet-600"
              >
                <ArrowLeftIcon
                  aria-hidden
                  className="size-4 rtl:rotate-180"
                  strokeWidth={2.25}
                />
                {t("Back")}
              </button>
            )}
          </div>
          <div aria-hidden className="mt-1 flex gap-1.5">
            {Array.from({ length: STEPS }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors duration-300",
                  i < step ? "bg-violet-600" : "bg-line",
                )}
              />
            ))}
          </div>
        </div>

        <div className="grid">
          <fieldset data-step={1} className={stepClass(1)}>
            <legend className={question}>
              {t("How many branches do you have?")}
            </legend>
            <input type="hidden" name="branches" value={branches} />
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {BRANCHES.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={branches === option}
                  onClick={() => {
                    setBranches(option);
                    go(2);
                  }}
                  className="flex h-13 items-center rounded-lg border border-line px-4 text-base font-semibold text-ink transition-colors hover:border-violet-600 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 aria-pressed:border-violet-600 aria-pressed:shadow-[inset_0_0_0_1.5px_var(--color-violet-600)] sm:h-24 sm:justify-center sm:text-lg"
                >
                  {t(option)}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset data-step={2} className={stepClass(2)}>
            <legend className={question}>
              {t("What’s your restaurant called?")}
            </legend>
            <div className="mt-4">
              <div className="relative">
                <input
                  id={`${uid}-restaurant`}
                  name="restaurant"
                  required
                  maxLength={120}
                  autoComplete="organization"
                  placeholder={t("Restaurant name")}
                  defaultValue={values?.restaurant}
                  onChange={() => setNoRestaurant(false)}
                  aria-invalid={errors.restaurant ? true : undefined}
                  aria-describedby={describedBy("restaurant")}
                  className={input}
                />
                <label htmlFor={`${uid}-restaurant`} className={floating}>
                  {t("Restaurant name")}
                </label>
              </div>
              {error("restaurant")}
            </div>
            <button
              type="submit"
              className={`${buttons.primary} mt-4 w-full rounded-lg text-[15px]`}
            >
              {t("Continue")}
            </button>
          </fieldset>

          <fieldset data-step={3} className={stepClass(3)}>
            <legend className={question}>{t("Who should we contact?")}</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <div className="relative">
                  <input
                    id={`${uid}-name`}
                    name="name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder={t("Your name")}
                    defaultValue={values?.name}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describedBy("name")}
                    className={input}
                  />
                  <label htmlFor={`${uid}-name`} className={floating}>
                    {t("Your name")}
                  </label>
                </div>
                {error("name")}
              </div>

              <div>
                {/* One box: the country code, a thin divider, then the number. */}
                <div
                  dir="ltr"
                  className={cn(
                    "flex has-[input[type=tel]:focus-visible]:border-violet-600 has-[input[type=tel]:focus-visible]:outline-3 has-[input[type=tel]:focus-visible]:outline-violet-600/20",
                    box,
                  )}
                  aria-invalid={errors.phone ? true : undefined}
                >
                  <CountryCode
                    name="country"
                    defaultValue={values?.country}
                    label={t("Country code")}
                    locale={locale}
                    bare
                  />
                  <div
                    dir={locale === "ar" ? "rtl" : undefined}
                    className="relative min-w-0 flex-1 border-l border-line"
                  >
                    <input
                      id={`${uid}-phone`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      maxLength={24}
                      autoComplete="tel-national"
                      placeholder={t("Mobile number")}
                      dir="ltr"
                      defaultValue={values?.phone}
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={describedBy("phone")}
                      className="peer tabular h-[3rem] w-full rounded-r-lg bg-transparent px-3.5 pt-[1.125rem] pb-1 text-base text-ink outline-none sm:text-[15px] placeholder:text-transparent rtl:text-right"
                    />
                    {/* On a phone the box is too narrow for both words on one line. */}
                    <label
                      htmlFor={`${uid}-phone`}
                      className={`${floating} whitespace-nowrap`}
                    >
                      {t("Mobile")}
                      <span className="max-sm:hidden">{t(" number")}</span>
                    </label>
                  </div>
                </div>
                {error("phone")}
              </div>
            </div>
            {state.status === "failed" && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-breach/10 px-3.5 py-3 text-sm leading-snug font-medium text-breach"
              >
                {t("We couldn’t send your details. Please try again in a moment.")}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className={`${buttons.primary} mt-4 w-full rounded-lg text-[15px]`}
            >
              {pending ? t("Sending…") : (submit ?? t("Send"))}
            </button>
          </fieldset>
        </div>
        <p className="-mt-3 -mb-3 text-end text-[13px] text-ink-muted">
          <a
            href={localePath(locale, "/privacy")}
            target="_blank"
            className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-ink"
          >
            {t("Privacy policy")}
          </a>
        </p>
      </form>

      <dialog
        ref={confirmation}
        aria-labelledby={`${uid}-sent`}
        // In a pop-up, closing the confirmation closes the pop-up too.
        onClose={(event) =>
          event.currentTarget.parentElement?.closest("dialog")?.close()
        }
        className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-2xl bg-paper p-8 text-center text-ink shadow-2xl backdrop:bg-violet-950/60 backdrop:backdrop-blur-sm"
      >
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-mint-400 text-white">
          <CheckIcon aria-hidden className="size-6" strokeWidth={3} />
        </span>
        <h3
          id={`${uid}-sent`}
          className="mt-5 text-2xl font-bold tracking-[-0.02em]"
        >
          {t("Details received")}
        </h3>
        <p className="mt-2 leading-relaxed text-ink-muted">
          {t("We’ll be in touch within 24 hours.")}
        </p>
        <form method="dialog" className="mt-6">
          <button className={`${buttons.primary} w-full rounded-lg`}>
            {t("Done")}
          </button>
        </form>
      </dialog>
    </>
  );
}
