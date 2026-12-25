import { PHONE, PHONE_HREF, SITE_URL } from "@/lib/site";
import { type Person, profilePath } from "@/lib/team";

const FONT = "font-family:Montserrat,'Segoe UI',Helvetica,Arial,sans-serif";

/**
 * A person's email signature. Mail apps drop stylesheets, SVG and most modern CSS, so it is a table with inline
 * styles and two hosted pictures. `base` is where the pictures and the profile live: the live site in a real
 * signature, or "" to preview from this server.
 */
export function signatureHtml(person: Person, base: string = SITE_URL) {
  const profile = `${base}${profilePath(person)}?utm_source=email&amp;utm_medium=signature`;
  const line = `${FONT};font-size:13px;line-height:20px;color:#5f5a73`;
  const plain = "color:#5f5a73;text-decoration:none";
  return `<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;background:#ffffff"><tr>
<td valign="top" style="padding:0 20px 0 0"><a href="${profile}"><img src="${base}/signature/natour-watch-1.gif" width="124" height="124" alt="natour sensor" style="display:block;border:0;border-radius:16px"></a></td>
<td valign="top" style="padding:0">
<div style="${FONT};font-size:17px;line-height:22px;font-weight:700;color:#16112b">${person.name}</div>
<div style="${line}">${person.role}, natour</div>
<div style="${line};padding-top:6px"><a href="${PHONE_HREF}" style="${plain}">${PHONE}</a></div>
<div style="${line}"><a href="mailto:${person.email}" style="${plain}">${person.email}</a></div>
<div style="${FONT};font-size:13px;line-height:20px;padding-top:8px"><a href="${profile}" style="color:#5426d2;font-weight:700;text-decoration:underline">Ask me anything about natour</a></div>
</td></tr></table>`;
}
