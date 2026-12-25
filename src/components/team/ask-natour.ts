"use server";

import { after } from "next/server";
import nodemailer from "nodemailer";

import { findAnswer } from "@/lib/answers";
import { EMAIL } from "@/lib/site";
import { findPerson } from "@/lib/team";

/** At most this many question emails an hour from one server, so a script can't flood the inbox. Answers never stop. */
const HOURLY_LIMIT = 60;
let sent: number[] = [];

/** Answers a question asked on someone's profile page, and tells the team what was asked. */
export async function askNatour(slug: string, text: string): Promise<{ answer: string | null }> {
  const question = String(text ?? "").replace(/\s+/g, " ").trim().slice(0, 300);
  const person = findPerson(String(slug));
  if (!question || !person) return { answer: null };
  const answer = findAnswer(question);
  // The visitor gets the answer at once; the email goes out afterwards.
  after(() => report(person.name, question, answer));
  return { answer };
}

async function report(person: string, question: string, answer: string | null) {
  const { DEMO_SMTP_HOST: host, DEMO_SMTP_USER: user, DEMO_SMTP_PASSWORD: pass } = process.env;
  if (!host || !user || !pass) {
    console.info("Profile question (not emailed: no mail server is set)", { person, question, answered: Boolean(answer) });
    return;
  }
  const hourAgo = Date.now() - 3_600_000;
  sent = sent.filter((time) => time > hourAgo);
  if (sent.length >= HOURLY_LIMIT) return;
  sent.push(Date.now());
  const inbox = process.env.DEMO_REQUEST_TO || EMAIL;
  try {
    const mailer = nodemailer.createTransport({ host, port: 465, secure: true, auth: { user, pass }, connectionTimeout: 8000, socketTimeout: 8000 });
    await mailer.sendMail({
      from: { name: "natour website", address: inbox },
      to: inbox,
      subject: `${answer ? "Question" : "Unanswered question"} on ${person}'s page`,
      text: [`Asked: ${question}`, "", answer ? `The page answered: ${answer}` : "The page had no confirmed answer and offered WhatsApp.", "", "The visitor is anonymous."].join("\n"),
    });
  } catch (error) {
    console.error("Profile question could not be emailed", error);
  }
}
