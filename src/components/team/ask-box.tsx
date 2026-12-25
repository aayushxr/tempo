"use client";

import { ArrowUpIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { WhatsAppGlyph } from "@/components/watch/contact";
import { withWordmark } from "@/components/watch/ui";
import { SUGGESTIONS } from "@/lib/answers";
import { type Locale, translator } from "@/lib/i18n";

import { askNatour } from "./ask-natour";

/** `answer` is undefined while waiting, null when there is no confirmed answer (or the request `failed`). */
type Turn = { id: number; question: string; answer?: string | null; failed?: boolean };

/** Ask a question about natour and get the confirmed answer, or a WhatsApp chat with the question already typed. */
export function AskBox({ slug, locale }: { slug: string; locale: Locale }) {
  const t = translator(locale);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  // Waiting while any question has no answer yet.
  const pending = turns.some((turn) => turn.answer === undefined);
  const last = useRef<HTMLLIElement>(null);

  useEffect(() => {
    last.current?.scrollIntoView({ block: "nearest" });
  }, [turns]);

  async function ask(raw: string) {
    const question = raw.trim();
    if (!question || pending) return;
    const id = Date.now();
    setText("");
    setTurns((all) => [...all, { id, question }]);
    let result: Partial<Turn>;
    try {
      result = await askNatour(slug, question);
    } catch {
      result = { answer: null, failed: true };
    }
    setTurns((all) => all.map((turn) => (turn.id === id ? { ...turn, ...result } : turn)));
  }

  const asked = new Set(turns.map((turn) => turn.question));
  const left = SUGGESTIONS.filter((line) => !asked.has(t(line)));

  return (
    <div>
      <ol aria-live="polite" className="space-y-5 empty:hidden">
        {turns.map((turn, i) => (
          <li key={turn.id} ref={i === turns.length - 1 ? last : undefined} className="scroll-mb-40 space-y-2.5">
            <p className="ms-auto w-fit max-w-[85%] rounded-2xl rounded-ee-md bg-violet-600 px-4 py-2.5 break-words text-white" dir="auto">
              {turn.question}
            </p>
            <div className="w-fit max-w-[92%] rounded-2xl rounded-es-md bg-white px-4 py-3 leading-relaxed text-ink">
              {turn.answer === undefined ? (
                <span className="text-ink-muted">{t("One moment…")}</span>
              ) : turn.answer ? (
                withWordmark(t(turn.answer), "text-violet-700")
              ) : (
                <>
                  <p>
                    {t(turn.failed ? "That didn’t go through. Ask us on WhatsApp instead." : "I don’t have a confirmed answer to that. Ask us on WhatsApp and a person will reply.")}
                  </p>
                  <a
                    href={`https://wa.me/97466850961?text=${encodeURIComponent(turn.question)}`}
                    target="_blank"
                    rel="noopener"
                    className="mt-2.5 inline-flex h-11 items-center gap-2 rounded-[var(--radius-button)] px-4 text-[15px] font-semibold ring-1 ring-line ring-inset hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet-600"
                  >
                    <WhatsAppGlyph className="size-4 text-[#1da851]" />
                    {t("Send this question")}
                  </a>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(text);
        }}
        className={`flex items-center gap-2 rounded-2xl bg-white p-2 ps-4 focus-within:ring-3 focus-within:ring-violet-400 ${turns.length ? "mt-6" : ""}`}
      >
        <label htmlFor="ask" className="sr-only">
          {t("Ask anything about natour")}
        </label>
        <input
          id="ask"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={300}
          autoComplete="off"
          enterKeyHint="send"
          placeholder={t("Ask anything about natour")}
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted"
        />
        <button
          type="submit"
          disabled={!text.trim() || pending}
          aria-label={t("Ask")}
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-600 text-white transition-colors hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:bg-violet-100 disabled:text-violet-700"
        >
          <ArrowUpIcon aria-hidden className="size-5" strokeWidth={2.25} />
        </button>
      </form>

      {left.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {left.map((line) => (
            <li key={line}>
              <button
                type="button"
                disabled={pending}
                onClick={() => ask(t(line))}
                className="min-h-11 rounded-2xl bg-white/10 px-4 py-2 text-start text-[15px] font-medium text-white transition-colors hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-white"
              >
                {t(line)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
