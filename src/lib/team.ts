import { EMAIL } from "@/lib/site";

export type Person = {
  /** Their address on the site: /team/<slug>. */
  slug: string;
  name: string;
  /** What they do, in English; the Arabic is in i18n.ts. */
  role: string;
  /** Their own natour.tech mailbox, or the shared one until they have one. */
  email: string;
};

/** The people with an email signature and a profile page. Add a person here and both appear. */
export const TEAM: Person[] = [
  { slug: "salim", name: "Salim Houbby", role: "Sales and marketing", email: "salim@natour.tech" },
  { slug: "rory", name: "Rory", role: "Client accounts", email: EMAIL },
  { slug: "aayush", name: "Aayush", role: "Platform", email: EMAIL },
  { slug: "abir", name: "Abir", role: "Installation and support", email: EMAIL },
];

export const findPerson = (slug: string) => TEAM.find((person) => person.slug === slug);
export const firstName = (person: Person) => person.name.split(" ")[0];
export const profilePath = (person: Person) => `/team/${person.slug}`;
