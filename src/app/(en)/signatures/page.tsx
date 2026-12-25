import type { Metadata } from "next";
import Link from "next/link";

import { CopySignature } from "@/components/team/copy-signature";
import { buttons } from "@/components/watch/new/ui";
import { signatureHtml } from "@/lib/signature";
import { PHONE } from "@/lib/site";
import { profilePath, TEAM } from "@/lib/team";

/** An internal page for the team, like /brand: kept out of search. */
export const metadata: Metadata = {
  title: "natour email signatures",
  robots: { index: false, follow: false },
  alternates: { canonical: "/signatures", languages: {} },
};

const STEPS = [
  ["Gmail", "Settings, See all settings, General, Signature. Create one, paste, then choose it for new emails and replies. Save changes."],
  ["Outlook", "Settings, Accounts, Signatures. Create one, paste and save."],
  ["Apple Mail", "Mail, Settings, Signatures. Add one, turn off “Always match my default message font”, then paste."],
];

export default function Page() {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="text-4xl font-extrabold tracking-[-0.03em]">Email signatures</h1>
      <p className="mt-3 text-lg leading-relaxed text-ink-muted">Copy yours and paste it into your mail app. It links to your profile page.</p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {TEAM.map((person) => (
          <li key={person.slug} className="py-8">
            <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: signatureHtml(person, "") }} />
            <div className="mt-5 flex flex-wrap gap-2.5">
              <CopySignature name={person.name} html={signatureHtml(person)} text={`${person.name}\n${person.role}, natour\n${PHONE}\n${person.email}`} />
              <Link href={profilePath(person)} className={buttons.line}>
                View profile
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-bold tracking-[-0.02em]">Where to paste it</h2>
      <dl className="mt-4 space-y-4">
        {STEPS.map(([app, how]) => (
          <div key={app}>
            <dt className="font-semibold">{app}</dt>
            <dd className="leading-relaxed text-ink-muted">{how}</dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
