#!/usr/bin/env node
/**
 * Checks the Markdown copies of the public pages against the pages themselves, on a running server:
 *
 *   node scripts/check-markdown.mjs                 # http://localhost:3000
 *   node scripts/check-markdown.mjs http://127.0.0.1:3007
 *
 * - /llms.txt answers, as text, and every link in it answers 200.
 * - Each page's .md answers as text/markdown with a canonical Link header and the site's security headers, and the
 *   page itself returns the same Markdown when asked with `Accept: text/markdown`. A browser still gets HTML.
 * - The HTML names its Markdown copy (`<link rel="alternate" type="text/markdown">`), and both answers say
 *   `Vary: Accept` (on the HTML only a warning: see below).
 * - Nothing new in the copy: every sentence in the .md is in the page's HTML (its text, labels or description).
 * - Nothing missing: every heading (h1 to h3) on the page is in the .md.
 * - None of the mock-ups' made-up names and readings got in.
 *
 * Exits 1 on any failure.
 */
const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");

const PAGES = [
  ["/", "/index.md"],
  ["/food-temperature-rules", "/food-temperature-rules.md"],
  ["/privacy", "/privacy.md"],
  ["/ar", "/ar/index.md"],
  ["/ar/food-temperature-rules", "/ar/food-temperature-rules.md"],
  ["/ar/privacy", "/ar/privacy.md"],
];

/** Sample values that only the mock-ups show (branches, alert times, readings, people). None may reach the Markdown. */
const MOCKUP_VALUES = ["West Bay", "The Pearl", "Lusail", "02:14", "02:24", "16.4", "Chef on shift", "Kitchen manager"];

const BROWSER_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";

let failures = 0;
const fail = (message) => {
  failures++;
  console.log(`  ✗ ${message}`);
};
const pass = (message) => console.log(`  ✓ ${message}`);
const check = (ok, message) => (ok ? pass(message) : fail(message));

const get = async (path, accept = BROWSER_ACCEPT) => {
  const response = await fetch(BASE + path, { headers: { accept }, redirect: "manual" });
  return { status: response.status, headers: response.headers, body: await response.text() };
};

// ---- Text out of HTML, with no parser to install ----

const VOID = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
/** Never read: code, and parts of the page that are not its content. */
const SKIP = new Set(["script", "style", "template", "noscript", "svg", "nav", "footer", "header", "dialog", "form"]);
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (whole, code) =>
    code[0] === "#"
      ? String.fromCodePoint(code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1)))
      : (ENTITIES[code.toLowerCase()] ?? whole),
  );

/** One line, no bidi marks, single spaces: how both sides are compared. */
const normal = (text) =>
  text
    .replace(/[\u2066-\u2069\u200e\u200f]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const attribute = (attrs, name) => {
  const match = attrs.match(new RegExp(`\\s${name}="([^"]*)"`));
  return match ? decode(match[1]) : null;
};

/**
 * The page as a reader gets it: its visible text (minus anything `aria-hidden`, the bar, the footer, forms and
 * dialogs), the labels and descriptions it carries, and its h1 to h3 headings.
 */
function readHtml(html) {
  const tokens = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g;
  const stack = [];
  let text = "";
  const labels = [];
  const headings = [];
  let heading = null;
  const description = html.match(/<meta name="description" content="([^"]*)"/);
  if (description) labels.push(decode(description[1]));

  for (const [, closing, rawName, attrs = "", selfClosing, chunk] of html.matchAll(tokens)) {
    const skipping = stack.some((entry) => entry.skip);
    if (chunk !== undefined) {
      if (skipping) continue;
      const piece = decode(chunk);
      text += piece;
      if (heading) heading.text += piece;
      continue;
    }
    if (!rawName) continue; // a comment
    const name = rawName.toLowerCase();
    if (closing) {
      const at = stack.findLastIndex((entry) => entry.name === name);
      if (at === -1) continue;
      const [entry] = stack.splice(at);
      if (entry.heading) {
        headings.push(normal(entry.heading.text));
        heading = null;
      }
      if (entry.block) text += " ";
      continue;
    }
    if (!skipping) {
      for (const label of ["aria-label", "alt"]) {
        const value = attribute(attrs, label);
        if (value) labels.push(value);
      }
    }
    if (VOID.has(name) || selfClosing) continue;
    const entry = {
      name,
      skip: SKIP.has(name) || /\saria-hidden="true"/.test(attrs),
      block: /^(p|li|div|h\d|section|article|dt|dd|summary|ul|ol|br|main)$/.test(name),
    };
    if (/^h[1-3]$/.test(name) && !skipping && !entry.skip) {
      heading = { text: "" };
      entry.heading = heading;
    }
    stack.push(entry);
  }
  return { corpus: normal([text, ...labels].join(" ")), headings };
}

/** The Markdown as plain sentences, syntax taken out: each one must be on the page. */
function sentences(markdown) {
  return markdown
    .split("\n")
    .flatMap((line) => {
      const bare = line
        .replace(/^#+\s+|^>\s+|^-\s+/, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
      // A bold lead-in ("**MOPH compliant**: …") and what follows are separate on the page.
      return bare.split(/\*\*(.+?)\*\*/);
    })
    .flatMap((piece) => piece.split(/(?<=[.?!؟])\s+/))
    .map((piece) => normal(piece).replace(/^[:：]\s*|[:：]$/g, "").trim())
    .filter((piece) => piece.length > 0 && !/^[.:,]+$/.test(piece));
}

const plainMarkdown = (markdown) =>
  normal(markdown.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[#*>]/g, " ").replace(/^- /gm, " "));

// ---- The checks ----

console.log(`Checking ${BASE}\n\n/llms.txt`);
const llms = await get("/llms.txt");
check(llms.status === 200, `answers 200 (got ${llms.status})`);
check(llms.headers.get("content-type")?.startsWith("text/plain"), `is text/plain (${llms.headers.get("content-type")})`);
check(llms.body.startsWith("# natour\n") && /\n> .+/.test(llms.body), "starts with the name and a summary");
for (const [, md] of PAGES) check(llms.body.includes(`https://www.natour.tech${md})`), `links ${md}`);

for (const [page, md] of PAGES) {
  console.log(`\n${page}  ↔  ${md}`);

  const markdown = await get(md, "*/*");
  check(markdown.status === 200, `${md} answers 200 (got ${markdown.status})`);
  check(
    markdown.headers.get("content-type") === "text/markdown; charset=utf-8",
    `${md} is text/markdown; charset=utf-8 (${markdown.headers.get("content-type")})`,
  );
  const canonical = `<https://www.natour.tech${page === "/" ? "" : page}>; rel="canonical"`;
  check(markdown.headers.get("link") === canonical, `${md} names its canonical page (${markdown.headers.get("link")})`);
  check(markdown.headers.has("content-security-policy"), `${md} keeps the security headers`);

  const negotiated = await get(page, "text/markdown");
  check(
    negotiated.status === 200 && negotiated.body === markdown.body &&
      negotiated.headers.get("content-type")?.startsWith("text/markdown"),
    `${page} with Accept: text/markdown returns the same Markdown`,
  );

  const html = await get(page);
  check(html.status === 200 && html.headers.get("content-type")?.startsWith("text/html"), `${page} still serves HTML to a browser`);
  // `next start` serves prerendered pages with its own Vary, so this is only a warning: Vercel adds next.config's
  // header at its edge, and the proxy runs ahead of Vercel's cache either way, so the two copies never mix there.
  if (/(^|,\s*)accept(\s*,|$)/i.test(html.headers.get("vary") ?? "")) pass(`${page} says Vary: Accept`);
  else console.log(`  ! ${page} has no Vary: Accept here (expected on next start; check on the deployment)`);
  check(/(^|,\s*)accept(\s*,|$)/i.test(negotiated.headers.get("vary") ?? ""), `${page} Markdown answer says Vary: Accept`);
  const alternate = html.body.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/);
  check(
    alternate && new URL(alternate[1], BASE).pathname === md,
    `${page} links its Markdown copy (${alternate?.[1] ?? "none"})`,
  );

  const { corpus, headings } = readHtml(html.body);
  const missing = sentences(markdown.body).filter((sentence) => !corpus.includes(sentence));
  check(missing.length === 0, "every sentence in the .md is on the page");
  for (const sentence of missing) console.log(`      not on the page: “${sentence}”`);

  const flat = plainMarkdown(markdown.body);
  const absent = headings.filter((heading) => heading && !flat.includes(heading));
  check(headings.length > 0 && absent.length === 0, `every heading on the page is in the .md (${headings.length} headings)`);
  for (const heading of absent) console.log(`      not in the .md: “${heading}”`);

  const leaked = MOCKUP_VALUES.filter((value) => markdown.body.includes(value));
  check(leaked.length === 0, "no mock-up sample values");
  for (const value of leaked) console.log(`      mock-up value: “${value}”`);
}

console.log("\nEdge cases");
const preferHtml = await get("/privacy", "text/html, text/markdown;q=0.5");
check(preferHtml.headers.get("content-type")?.startsWith("text/html"), "HTML preferred over Markdown gets HTML");
const unknown = await get("/nope.md", "*/*");
check(unknown.status === 404, `an unknown .md is a 404 (got ${unknown.status})`);
const hidden = await get("/brand.md", "*/*");
check(hidden.status === 404, `a page kept out of search has no .md (got ${hidden.status})`);
const direct = await get("/md/nope", "*/*");
check(direct.status === 404, `/md/ with an unknown page is a 404 (got ${direct.status})`);

console.log(failures ? `\n${failures} failed` : "\nAll passed");
process.exit(failures ? 1 : 0);
