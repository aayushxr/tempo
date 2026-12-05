"use server";

export type DemoField = "name" | "restaurant" | "phone" | "email";
export type DemoValues = Record<DemoField | "country" | "branches" | "message", string>;

export type DemoRequestState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<DemoField, string>>; values: DemoValues }
  | { status: "failed"; values: DemoValues }
  /** `at` changes with every request, so the confirmation opens again for a second one. */
  | { status: "sent"; at: number };

export async function requestDemo(_previous: DemoRequestState, formData: FormData): Promise<DemoRequestState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();
  const values: DemoValues = { name: field("name"), restaurant: field("restaurant"), phone: field("phone"), email: field("email"), country: field("country") || "974", branches: field("branches"), message: field("message").slice(0, 1000) };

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

  // Requests are forwarded to whatever is listening at DEMO_REQUEST_WEBHOOK_URL
  // (a CRM, a Slack or WhatsApp relay, an email service).
  const destination = process.env.DEMO_REQUEST_WEBHOOK_URL;
  if (!destination) {
    // Without a destination nothing reaches the team. The preview still shows the
    // confirmation so it can be reviewed; a live site reports the failure instead of
    // telling a customer their request was forwarded when it was not.
    if (process.env.NODE_ENV === "production") return { status: "failed", values };
    console.info("Demo request (not forwarded: DEMO_REQUEST_WEBHOOK_URL is not set)", request);
    return { status: "sent", at: Date.now() };
  }

  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { status: "failed", values };
  } catch {
    return { status: "failed", values };
  }
  return { status: "sent", at: Date.now() };
}
