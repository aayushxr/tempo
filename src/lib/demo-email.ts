/** What a demo request holds by the time it is emailed to the team. `phone` has its country code (+97455512345). */
export type DemoEmailRequest = {
  name: string;
  restaurant: string;
  phone: string;
  branches: string;
  language: string;
  source: string;
  receivedAt: string;
};

/** A bare web address, such as indexdomain.pro. Usually a script, sometimes a restaurant's real name. */
const ADDRESS = /\b[a-z0-9-]+\.(com|net|org|pro|io|co|tech|xyz|info|biz|site|online|top|ru)\b/i;

/** The utm_source values on natour's own links, as people say them. Anything else is shown as it came. */
const SOURCES = new Map([["ig", "Instagram"], ["instagram", "Instagram"], ["fb", "Facebook"], ["facebook", "Facebook"], ["linkedin", "LinkedIn"], ["whatsapp", "WhatsApp"], ["google", "Google"]]);

/** One line each, so nothing typed into the form can add a header or a second subject. */
const line = (text: string) => text.replace(/\s+/g, " ").trim();

/**
 * For the subject and the plain text, which can't carry a direction: an invisible left-to-right mark after an Arabic
 * name, or the branches and the phone number that follow it are shown back to front.
 */
const plain = (text: string) => (/[\u0590-\u08FF\uFB1D-\uFEFC]/.test(text) ? `${text}\u200E` : text);

/** Everything typed into the form goes through this before it reaches the HTML. */
const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const branchCount = (branches: string) =>
  branches === "1" ? "1 branch" : branches === "not given" ? "branches not given" : `${branches} branches`;

/** A Qatar number in two groups of four, the way it is read out. Other countries' numbers stay as they are. */
const spaced = (phone: string) => phone.replace(/^\+974(\d{4})(\d{4})$/, "+974 $1 $2");

/**
 * The email the team gets for each demo request: who it is, then a button to WhatsApp them and one to call them.
 * The links are buttons because Outlook rewrites every address it sees written out into several lines of its own.
 * Styles are inline and the layout is tables, which is what mail apps understand.
 */
export function demoEmail(request: DemoEmailRequest): { subject: string; text: string; html: string } {
  const name = line(request.name);
  const restaurant = line(request.restaurant);
  const source = line(request.source);
  const from = SOURCES.get(source.toLowerCase()) ?? source;
  const phone = spaced(request.phone);
  const branches = branchCount(request.branches);
  const whatsapp = `https://wa.me/${request.phone.replace(/\D/g, "")}`;
  const maybeSpam = ADDRESS.test(`${name} ${restaurant}`);
  const sent = `${new Date(request.receivedAt).toLocaleString("en-GB", { timeZone: "Asia/Qatar", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}, Doha time`;

  const details: [string, string][] = [
    ["Language", request.language],
    // Left out when the visit didn't come from one of natour's own links: "not known" helps nobody.
    ...(from ? [["Came from", from] as [string, string]] : []),
    ["Sent", sent],
  ];

  const font = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;";
  const button = `display:block;padding:15px 8px;border-radius:12px;font-size:16px;line-height:20px;font-weight:600;text-align:center;text-decoration:none;${font}`;
  const row = ([label, value]: [string, string]) =>
    `<tr><td style="padding:11px 16px 11px 0;border-top:1px solid #E6E3EF;font-size:15px;line-height:20px;color:#5F5A73;white-space:nowrap;${font}">${label}</td>` +
    `<td align="right" style="padding:11px 0;border-top:1px solid #E6E3EF;font-size:15px;line-height:20px;color:#16112B;${font}">${escape(value)}</td></tr>`;

  return {
    // The whole lead in the subject, so the phone's notification is enough to call back from.
    subject: `${maybeSpam ? "Possible spam, demo request" : "Demo request"}: ${plain(restaurant)} · ${branches} · ${plain(name)} · ${phone}`,
    text: [
      restaurant,
      `${plain(name)} · ${branches}`,
      "",
      `Phone: ${phone}`,
      `WhatsApp: ${whatsapp}`,
      "",
      ...details.map(([label, value]) => `${label}: ${value}`),
    ].join("\n"),
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>Demo request</title>
</head>
<body style="margin:0;padding:0;background-color:#FFFFFF;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:24px 20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:480px;">
<tr><td style="font-size:26px;line-height:32px;font-weight:700;color:#16112B;${font}"><bdi>${escape(restaurant)}</bdi></td></tr>
<tr><td style="padding-top:6px;font-size:17px;line-height:24px;color:#5F5A73;${font}"><bdi>${escape(name)}</bdi> · ${escape(branches)}</td></tr>
${maybeSpam ? `<tr><td style="padding-top:12px;font-size:15px;line-height:20px;color:#9A6400;${font}">Possible spam: there is a web address in the name.</td></tr>\n` : ""}<tr><td style="padding-top:20px;font-size:22px;line-height:28px;font-weight:600;${font}"><a href="tel:${request.phone}" dir="ltr" style="color:#16112B;text-decoration:none;white-space:nowrap;">${phone}</a></td></tr>
<tr><td style="padding:14px 0 24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="49%" bgcolor="#6634EE" style="border-radius:12px;"><a href="${whatsapp}" style="${button}color:#FFFFFF;">WhatsApp</a></td>
<td width="2%" style="font-size:0;line-height:0;">&nbsp;</td>
<td width="49%" bgcolor="#EAE4FF" style="border-radius:12px;"><a href="tel:${request.phone}" style="${button}color:#4521AA;">Call</a></td>
</tr></table>
</td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${details.map(row).join("\n")}
</table></td></tr>
</table>
</td></tr></table>
</body>
</html>`,
  };
}
