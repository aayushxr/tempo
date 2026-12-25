"use server";

import nodemailer from "nodemailer";

export type DemoField = "name" | "restaurant" | "phone";
export type DemoValues = Record<DemoField | "country" | "branches" | "language" | "source", string>;

export type DemoRequestState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<DemoField, string>>; values: DemoValues }
  | { status: "failed"; values: DemoValues }
  /** `at` changes with every request, so the confirmation opens again for a second one. */
  | { status: "sent"; at: number };

const BRANCHES = ["1", "2 to 5", "6 or more"];

export async function requestDemo(_previous: DemoRequestState, formData: FormData): Promise<DemoRequestState> {
  // Nothing typed into the form is forwarded at more than these lengths.
  const field = (key: string, max: number) => String(formData.get(key) ?? "").trim().slice(0, max);
  const branches = field("branches", 20);
  const values: DemoValues = { name: field("name", 100), restaurant: field("restaurant", 120), phone: field("phone", 24), country: field("country", 6) || "974", branches: BRANCHES.includes(branches) ? branches : "not given", language: field("language", 2) === "ar" ? "Arabic" : "English", source: field("source", 60) };

  // A box people never see. Only a script fills it in, and it is told the request went through so it does not try again.
  if (field("referral_code", 200)) return { status: "sent", at: Date.now() };
  // Scripts that skip the hidden box give themselves away in what they type: a link where a name goes
  // ("Hello http://natour.tech/… Admin"). A bare "Eat.co" may be a real restaurant, so that is sent, marked for a look.
  // Treated the same way: told it went through, and nothing is sent.
  if (isSpam(values)) return { status: "sent", at: Date.now() };

  // The country code comes from the dropdown (Qatar by default), unless the number was typed with its own.
  const phone = fullNumber(values.phone, values.country.replace(/\D/g, "") || "974");

  const errors: Partial<Record<DemoField, string>> = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.restaurant) errors.restaurant = "Enter your restaurant name.";
  if (!phone) errors.phone = "Enter a mobile number we can call or WhatsApp.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const request = {
    ...values,
    phone,
    receivedAt: new Date().toISOString(),
  };

  const delivered = await deliver(request);
  if (delivered === "nowhere") {
    // Without a destination nothing reaches the team. The preview still shows the
    // confirmation so it can be reviewed; a live site reports the failure instead of
    // telling a customer their request was forwarded when it was not.
    if (process.env.NODE_ENV === "production") {
      console.error("Demo request lost: no mail server or webhook is set", { receivedAt: request.receivedAt });
      return { status: "failed", values };
    }
    console.info("Demo request (not forwarded: no mail server or webhook is set)", request);
    return { status: "sent", at: Date.now() };
  }
  if (!delivered) return { status: "failed", values };
  return { status: "sent", at: Date.now() };
}

/**
 * The number with its country code (+97455512345), or "" when it can't be a real one. Arabic digits count, and so does
 * the country code typed again in front of the number. A Qatar number has exactly 8 digits; no number has more than 15.
 */
function fullNumber(typed: string, country: string) {
  const latin = typed
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  let digits = latin.replace(/\D/g, "");
  if (/^\s*(\+|00)/.test(latin)) digits = digits.replace(/^00/, "");
  else {
    const local = digits.replace(/^0+/, "");
    const repeated = country.length === 3 && local.startsWith(country) && local.length >= country.length + 8;
    digits = repeated ? local : country + local;
  }
  const valid = digits.startsWith("974") ? digits.length === 11 : digits.length >= 8 && digits.length <= 15;
  return valid ? `+${digits}` : "";
}

/** A link: only scripts put one where a name goes. */
const LINK = /https?:|www\./i;
/** A bare web address, such as indexdomain.pro. Usually a script, sometimes a restaurant's real name. */
const ADDRESS = /\b[a-z0-9-]+\.(com|net|org|pro|io|co|tech|xyz|info|biz|site|online|top|ru)\b/i;

function isSpam(values: DemoValues) {
  return LINK.test(values.name) || LINK.test(values.restaurant);
}

/** "3 branches"-style wording for the email's subject. */
const branchCount = (branches: string) =>
  branches === "1" ? "1 branch" : branches === "not given" ? "branches not given" : `${branches} branches`;

type DemoRequest = DemoValues & { receivedAt: string };

/**
 * Hands a request to the team. It is emailed to the team's inbox through natour's own mail server when
 * DEMO_SMTP_HOST, DEMO_SMTP_USER and DEMO_SMTP_PASSWORD are set; otherwise it is posted to DEMO_REQUEST_WEBHOOK_URL
 * (a CRM or a chat relay). "nowhere" means neither is set.
 */
async function deliver(request: DemoRequest): Promise<boolean | "nowhere"> {
  const { DEMO_SMTP_HOST: host, DEMO_SMTP_USER: user, DEMO_SMTP_PASSWORD: pass, DEMO_REQUEST_WEBHOOK_URL: webhook } = process.env;
  try {
    if (host && user && pass) {
      const inbox = process.env.DEMO_REQUEST_TO || "info@natour.tech";
      const mailer = nodemailer.createTransport({ host, port: 465, secure: true, auth: { user, pass }, connectionTimeout: 8000, socketTimeout: 8000 });
      // One line each, so nothing typed into the form can add a header or a second subject.
      const line = (text: string) => text.replace(/\s+/g, " ").trim();
      await mailer.sendMail({
        from: { name: "natour website", address: inbox },
        to: inbox,
        // The whole lead in the subject, so the phone's notification is enough to call back from.
        subject: line(`${ADDRESS.test(`${request.name} ${request.restaurant}`) ? "Possible spam, demo request" : "Demo request"}: ${request.restaurant} · ${branchCount(request.branches)} · ${request.name} · ${request.phone}`),
        text: [
          `Name: ${line(request.name)}`,
          `Restaurant: ${line(request.restaurant)}`,
          `Phone: ${request.phone}`,
          `WhatsApp: https://wa.me/${request.phone.replace(/\D/g, "")}`,
          `Branches: ${request.branches}`,
          `Language: ${request.language}`,
          `Came from: ${request.source ? line(request.source) : "not known"}`,
          "",
          `Sent from the website on ${new Date(request.receivedAt).toLocaleString("en-GB", { timeZone: "Asia/Qatar", dateStyle: "medium", timeStyle: "short" })}, Doha time`,
        ].join("\n"),
      });
      return true;
    }
    if (webhook) {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) console.error("Demo request lost: the webhook answered", response.status, { receivedAt: request.receivedAt });
      return response.ok;
    }
    return "nowhere";
  } catch (error) {
    console.error("Demo request lost: it could not be handed over", error, { receivedAt: request.receivedAt });
    return false;
  }
}
