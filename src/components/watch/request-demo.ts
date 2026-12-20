"use server";

import nodemailer from "nodemailer";

export type DemoField = "name" | "restaurant" | "phone" | "email";
export type DemoValues = Record<DemoField | "country" | "branches" | "message", string>;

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
  const values: DemoValues = { name: field("name", 100), restaurant: field("restaurant", 120), phone: field("phone", 24), email: field("email", 254), country: field("country", 6) || "974", branches: BRANCHES.includes(branches) ? branches : BRANCHES[0], message: field("message", 1000) };

  // A box people never see. Only a script fills it in, and it is told the request went through so it does not try again.
  if (field("referral_code", 200)) return { status: "sent", at: Date.now() };
  // Scripts that skip the hidden box give themselves away in what they type: a link where a name goes
  // ("Hello http://natour.tech/… Admin"), or an address made to look like ours (domains@search-natour.tech).
  // Treated the same way: told it went through, and nothing is sent.
  if (isSpam(values)) return { status: "sent", at: Date.now() };

  // The country code comes from the dropdown (Qatar by default), unless the number was typed with its own.
  const country = values.country.replace(/\D/g, "") || "974";
  const international = /^(\+|00)/.test(values.phone);
  const digits = values.phone.replace(/\D/g, "").replace(/^00/, "");
  const local = digits.replace(/^0+/, "");

  const errors: Partial<Record<DemoField, string>> = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.restaurant) errors.restaurant = "Enter your restaurant name.";
  if ((international ? digits : local).length < (country === "974" && !international ? 8 : 6)) errors.phone = "Enter a mobile number we can call or WhatsApp.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email address, like name@business.com.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const request = {
    ...values,
    phone: international ? `+${digits}` : `+${country}${local}`,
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

/** A link or web address: "http", "www." or a word.word ending such as natour.tech or indexdomain.pro. */
const LINK = /https?:|www\.|\b[a-z0-9-]+\.(com|net|org|pro|io|co|tech|xyz|info|biz|site|online|top|ru)\b/i;

function isSpam(values: DemoValues) {
  if (LINK.test(values.name) || LINK.test(values.restaurant)) return true;
  // Only natour itself writes from natour.tech, and nobody else's address has "natour" in its domain.
  const domain = values.email.split("@")[1]?.toLowerCase() ?? "";
  return domain.includes("natour");
}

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
        // Replying to the email answers the person who asked, when they left an address.
        replyTo: request.email ? { name: line(request.name), address: request.email } : undefined,
        subject: line(`Demo request: ${request.restaurant}`),
        text: [
          `Name: ${line(request.name)}`,
          `Restaurant: ${line(request.restaurant)}`,
          `Phone: ${request.phone}`,
          `WhatsApp: https://wa.me/${request.phone.replace(/\D/g, "")}`,
          `Email: ${request.email || "not given"}`,
          `Branches: ${request.branches}`,
          "",
          request.message ? `Message:\n${request.message}` : "No message.",
          "",
          `Sent from the website at ${request.receivedAt}`,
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
