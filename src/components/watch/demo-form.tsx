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
const floatingBase =
  "pointer-events-none absolute start-3.5 top-1.5 text-[11.5px] font-medium transition-[top,translate,font-size,color] duration-150 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[11.5px] peer-focus:font-medium";
const floating = `${floatingBase} text-ink-muted peer-focus:text-violet-700`;
const messageLabel =
  "peer-placeholder-shown:top-[1.45rem] peer-focus:top-1.5 peer-focus:translate-y-0";

/** On the dark ground: the boxes are faint glass, the focus and the button are mint. */
const darkBox =
  "rounded-lg border border-white/15 bg-white/[0.06] transition-colors hover:border-white/30 aria-invalid:border-red-400";
const darkFocus =
  "focus-visible:border-mint-400 focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-mint-400/20";
const darkFloating = `${floatingBase} text-violet-200/80 peer-focus:text-mint-400`;

/** Every class the form's parts take, for each look. */
const LOOKS = {
  card: {
    form: "gap-4",
    pair: "grid gap-4 sm:grid-cols-2",
    field: "relative",
    input,
    label: floating,
    phoneBox: cn(
      "flex has-[input[type=tel]:focus-visible]:border-violet-600 has-[input[type=tel]:focus-visible]:outline-3 has-[input[type=tel]:focus-visible]:outline-violet-600/20",
      box,
    ),
    phoneInner: "relative min-w-0 flex-1 border-l border-line",
    phoneInput:
      "peer tabular h-[3rem] w-full rounded-r-lg bg-transparent px-3.5 pt-[1.125rem] pb-1 text-base text-ink outline-none sm:text-[15px] placeholder:text-transparent rtl:text-right",
    phoneLabel: `${floating} whitespace-nowrap`,
    fieldset: "",
    legend: "text-sm font-semibold text-ink",
    radios: "mt-1.5 flex gap-2",
    radio:
      "flex h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-line text-[13px] font-medium whitespace-nowrap sm:text-sm text-ink-muted transition-colors hover:border-ink/25 has-checked:border-violet-600 has-checked:font-semibold has-checked:text-ink has-checked:shadow-[inset_0_0_0_1.5px_var(--color-violet-600)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-violet-600",
    messageField: "relative",
    textarea: `peer block w-full resize-none px-3.5 pt-6 pb-2.5 text-[15px] leading-snug text-ink placeholder:text-transparent ${box} ${focusRing}`,
    messageLabel: `${floating} ${messageLabel}`,
    optional: "text-ink-subtle",
    error: "text-breach",
    failed: "bg-breach/10 text-breach",
    submit: `${buttons.primary} mt-1 w-full rounded-lg text-[15px]`,
    privacy: "-mt-3 -mb-3 text-ink-muted [&_a:hover]:text-ink",
    dark: false,
  },
  dark: {
    form: "gap-4",
    pair: "grid gap-4 sm:grid-cols-2",
    field: "relative",
    input: `peer h-[3.125rem] w-full px-3.5 pt-[1.125rem] pb-1 text-base text-white placeholder:text-transparent sm:text-[15px] ${darkBox} ${darkFocus}`,
    label: darkFloating,
    phoneBox: cn(
      "flex has-[input[type=tel]:focus-visible]:border-mint-400 has-[input[type=tel]:focus-visible]:outline-3 has-[input[type=tel]:focus-visible]:outline-mint-400/20",
      darkBox,
    ),
    phoneInner: "relative min-w-0 flex-1 border-l border-white/15",
    phoneInput:
      "peer tabular h-[3rem] w-full rounded-r-lg bg-transparent px-3.5 pt-[1.125rem] pb-1 text-base text-white outline-none sm:text-[15px] placeholder:text-transparent rtl:text-right",
    phoneLabel: `${darkFloating} whitespace-nowrap`,
    fieldset: "",
    legend: "text-sm font-semibold text-white",
    radios: "mt-2 flex gap-2",
    radio:
      "flex h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-[13px] font-medium whitespace-nowrap text-violet-200 transition-colors hover:border-white/30 has-checked:border-mint-400 has-checked:bg-mint-400/10 has-checked:font-semibold has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-mint-400 sm:text-sm",
    messageField: "relative",
    textarea: `peer block w-full resize-none px-3.5 pt-6 pb-2.5 text-[15px] leading-snug text-white placeholder:text-transparent ${darkBox} ${darkFocus}`,
    messageLabel: `${darkFloating} ${messageLabel}`,
    optional: "text-violet-200/55",
    error: "text-red-300",
    failed: "bg-red-500/15 text-red-200",
    submit:
      "mt-2 inline-flex h-13 w-full items-center justify-center rounded-lg bg-mint-400 text-[15px] font-semibold text-violet-950 transition-[filter,scale] duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
    privacy: "-mt-3 -mb-3 text-violet-200/70 [&_a:hover]:text-white",
    dark: true,
  },
};

function Optional({
  locale,
  className,
}: {
  locale: Locale;
  className: string;
}) {
  return <span className={className}>{translator(locale)(" (optional)")}</span>;
}

type Props = {
  /** Goes above the fields. */
  header?: ReactNode;
  submit?: string;
  className?: string;
  locale?: Locale;
  /** card: boxes on a white card (the default, used in the pop-up). dark: glass boxes straight on the dark ground. */
  look?: "card" | "dark";
};

/** The details form. It appears more than once on the page, so its ids are its own. */
export function DemoForm({
  header,
  submit,
  className,
  locale = "en",
  look = "card",
}: Props) {
  const t = translator(locale);
  const l = LOOKS[look];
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
        className={cn("mt-1.5 text-sm font-medium", l.error)}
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
        className={cn("flex flex-col text-ink", l.form, className)}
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
        <div className={l.pair}>
          <div>
            <div className={l.field}>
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
                className={l.input}
              />
              <label htmlFor={`${uid}-name`} className={l.label}>
                {t("Your name")}
              </label>
            </div>
            {error("name")}
          </div>

          <div>
            <div className={l.field}>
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
                className={l.input}
              />
              <label htmlFor={`${uid}-restaurant`} className={l.label}>
                {t("Restaurant name")}
              </label>
            </div>
            {error("restaurant")}
          </div>
        </div>

        <div className={l.pair}>
          <div>
            {/* One box: the country code, a thin divider, then the number. */}
            <div
              dir="ltr"
              className={l.phoneBox}
              aria-invalid={errors.phone ? true : undefined}
            >
              <CountryCode
                name="country"
                defaultValue={values?.country}
                label={t("Country code")}
                locale={locale}
                bare
                dark={l.dark}
              />
              <div
                dir={locale === "ar" ? "rtl" : undefined}
                className={l.phoneInner}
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
                  className={l.phoneInput}
                />
                {/* On a phone the box is too narrow for both words on one line. */}
                <label htmlFor={`${uid}-phone`} className={l.phoneLabel}>
                  {t("Mobile")}
                  <span className="max-sm:hidden">{t(" number")}</span>
                </label>
              </div>
            </div>
            {error("phone")}
          </div>

          <div>
            <div className={l.field}>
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
                className={cn(l.input, "rtl:text-right")}
              />
              <label htmlFor={`${uid}-email`} className={l.label}>
                {t("Email")}
                <Optional locale={locale} className={l.optional} />
              </label>
            </div>
            {error("email")}
          </div>
        </div>

        <fieldset className={l.fieldset}>
          <legend className={l.legend}>{t("Number of branches")}</legend>
          <div className={l.radios}>
            {BRANCHES.map((option, index) => (
              <label key={option} className={l.radio}>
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

        <div className={l.messageField}>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={3}
            maxLength={1000}
            placeholder={t("Leave us a message")}
            defaultValue={values?.message}
            className={l.textarea}
          />
          {/* In a taller box the empty label sits near the top, where the first line of text will go. */}
          <label htmlFor={`${uid}-message`} className={l.messageLabel}>
            {t("Leave us a message")}
            <Optional locale={locale} className={l.optional} />
          </label>
        </div>

        {state.status === "failed" && (
          <p
            role="alert"
            className={cn(
              "rounded-lg px-3.5 py-3 text-sm leading-snug font-medium",
              l.failed,
            )}
          >
            {t("We couldn’t send your details. Please try again in a moment.")}
          </p>
        )}

        <button type="submit" disabled={pending} className={l.submit}>
          {pending ? t("Sending…") : (submit ?? t("Send"))}
        </button>
        <p className={cn("text-end text-[13px]", l.privacy)}>
          <a
            href={localePath(locale, "/privacy")}
            target="_blank"
            className="inline-flex min-h-11 items-center underline underline-offset-2"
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
