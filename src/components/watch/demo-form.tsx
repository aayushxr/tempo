"use client";

import { track } from "@vercel/analytics";
import { CheckIcon } from "lucide-react";
import {
  type ReactNode,
  useActionState,
  useEffect,
  useId,
  useRef,
} from "react";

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
const legend = "text-sm font-semibold text-ink";

function Optional({ locale }: { locale: Locale }) {
  return (
    <span className="text-ink-subtle">
      {translator(locale)(" (optional)")}
    </span>
  );
}

type Props = {
  /** Goes above the fields. */
  header?: ReactNode;
  submit?: string;
  className?: string;
  locale?: Locale;
};

/** The details form. It appears more than once on the page, so its ids are its own. */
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
  const errors: Partial<Record<DemoField, string>> =
    state.status === "invalid" ? state.errors : {};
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
        // The browser's own "fill out this field" bubble is in the browser's language, not the page's.
        noValidate
        className={cn("flex flex-col gap-4 text-ink", className)}
      >
        {header}
        {/* A trap for bots: people never see or reach this box, so anything in it marks the request as spam. */}
        <div aria-hidden className="absolute size-px overflow-hidden opacity-0">
          <label>
            Leave this empty
            <input name="referral_code" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {/* In the wide pop-up the short fields go in pairs, so no box is stretched across it. */}
        <div className="grid gap-4 sm:grid-cols-2">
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
            <div className="relative">
              <input
                id={`${uid}-restaurant`}
                name="restaurant"
                required
                maxLength={120}
                autoComplete="organization"
                placeholder={t("Restaurant name")}
                defaultValue={values?.restaurant}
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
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

          <div>
            <div className="relative">
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                spellCheck={false}
                inputMode="email"
                maxLength={254}
                autoComplete="email"
                placeholder={t("Email")}
                dir="ltr"
                defaultValue={values?.email}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describedBy("email")}
                className={`${input} rtl:text-right`}
              />
              <label htmlFor={`${uid}-email`} className={floating}>
                {t("Email")}
                <Optional locale={locale} />
              </label>
            </div>
            {error("email")}
          </div>
        </div>

        <fieldset>
          <legend className={legend}>{t("Number of branches")}</legend>
          <div className="mt-1.5 flex gap-2">
            {BRANCHES.map((option, index) => (
              <label
                key={option}
                className="flex h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-line text-[13px] font-medium whitespace-nowrap sm:text-sm text-ink-muted transition-colors hover:border-ink/25 has-checked:border-violet-600 has-checked:font-semibold has-checked:text-ink has-checked:shadow-[inset_0_0_0_1.5px_var(--color-violet-600)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-violet-600"
              >
                <input
                  type="radio"
                  name="branches"
                  value={option}
                  defaultChecked={
                    values ? values.branches === option : index === 0
                  }
                  className="sr-only"
                />
                {t(option)}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="relative">
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={3}
            maxLength={1000}
            placeholder={t("Leave us a message")}
            defaultValue={values?.message}
            className={`peer block w-full resize-none px-3.5 pt-6 pb-2.5 text-[15px] leading-snug text-ink placeholder:text-transparent ${box} ${focusRing}`}
          />
          {/* In a taller box the empty label sits near the top, where the first line of text will go. */}
          <label
            htmlFor={`${uid}-message`}
            className={`${floating} peer-placeholder-shown:top-[1.45rem] peer-focus:top-1.5 peer-focus:translate-y-0`}
          >
            {t("Leave us a message")}
            <Optional locale={locale} />
          </label>
        </div>

        {state.status === "failed" && (
          <p
            role="alert"
            className="rounded-lg bg-breach/10 px-3.5 py-3 text-sm leading-snug font-medium text-breach"
          >
            {t("We couldn’t send your details. Please try again in a moment.")}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className={`${buttons.primary} mt-1 w-full rounded-lg text-[15px]`}
        >
          {pending ? t("Sending…") : (submit ?? t("Send"))}
        </button>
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
