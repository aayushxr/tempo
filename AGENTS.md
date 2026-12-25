# natour

## What natour is

natour (ناطور, natour.tech) sells wireless temperature monitoring to commercial kitchens in Qatar, starting with Doha. A small sensor sits inside each fridge, freezer and cold room (cold units only, never hot-holding). One base station per kitchen sends the readings to a live dashboard. Alerts go out by WhatsApp, SMS and phone call, and natour signs off a monthly inspection log for MOPH inspectors. The price is QAR 399 a month per kitchen for 1 base station and 15 sensors, with extra sensors at QAR 25 a month (a premium package, 2 base stations and 20 sensors, is QAR 599 but is not on the website), no commitment and no setup fee. The team is Salim (sales, marketing, finance), Aayush (platform, hardware supply) and Abir (installation, support).

**The website is final and is the source of truth** for the product, the offer and the price. Business documents follow it, not the other way round.

## Where things are

- `founder/`: the business files. Start with `founder/README.md`, then `idea.md` (what natour is), `pitch.md`, `product-facts.md` (what we may and may not claim in public), `pricing.md` and `competitors.md`. The founder skills in `.claude/skills/` read and write these by name, so keep the names.
- `founder/business-plan.md`: ownership, budget and cash plan. Private and in `.gitignore`: never commit it, and never copy partner shares or investment figures into a tracked file.
- `founder/archive/`: superseded work (the old QAR 569 offer, board vote, buyer panels). Don't treat it as current.
- `docs/brand-guidelines.md`: the brand. `docs/research/`: competitor research.
- `src/`: the website (Next.js). Its rules are below.
- **Older videos, images and documents are on OneDrive**, in `Archive/natour-vps/`. A daily job moves anything in `~/Downloads`, `~/android-lab` and the video folders of `~/natour-workspace` there once nothing in it has changed for 30 days. **If a file isn't where it used to be, look there before saying it's gone:** `onedrive-archive list <words>` finds it and `onedrive-archive get <words>` puts it back in its old place. `onedrive-archive plan` shows what moves next and what never moves.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Website

## Landing page layout rules

- **Panels size to their content.** A section panel is only as tall as its words (plus padding). Never give a panel a fixed height, and never let a device mock-up (phone, laptop, inspection log) set the height. Put the device in `DeviceSlot` from `src/components/watch/ui.tsx`: it hangs from the top of its column and the panel's bottom edge crops it. When copy or a mock-up changes, the panel follows on its own; check the dark panels (alerts, dashboard, log) still line up at 1440, 1024, 760 and 390 px wide.
- **The dark feature panels share one shape of copy.** A big heading, one bold line whose ending is in mint, then a row of small chips (`bg-white/10`, violet-200 icon). The user asked for this so the three panels read as a set; don't give one panel a different format (icon columns, lists). The wording differs: the two-question lines belong to the alerts panel only; the dashboard and log panels use a single statement. Panels share the dark violet frame and alternate sides. The dashboard and log panels share a `25.5rem` minimum height so they line up on desktop. A document mock-up (like the inspection log) may sit centred in its column instead of hanging from the top, as long as it is positioned absolutely so the words still set the height.
- **A cropped device never shows half a message.** When a panel's height changes, the phone or laptop contents must still put the newest item fully in view above the crop. Do this with layout, not measuring: give the device `DeviceSlot`'s `fill` so it runs exactly to the panel's bottom edge, lay the screen out as a column (header, a `flex-1 min-h-0 overflow-hidden` content area, then the last row such as the message bar), and pin the items to the bottom of the content area (an absolutely positioned stack at `bottom-0`), so extra items drop off the top. The alerts phone in `whatsapp-alerts.tsx` is the reference. Don't size device contents with JavaScript measurements: they go stale when fonts load or copy changes (that is what left a gap under the phone on the user's Mac). After any change, check at 1440, 1024, 760 and 390 px that the newest item is whole, including with a late font swap.
- **No empty screen inside a device.** The visible part of a cropped device is filled edge to edge: the phone's message bar sits right on the panel's bottom edge (no bare screen under it), and the header has no empty strip above it. Never cap a device's content height, and keep enough items rendered (`SHOWN`) to fill the tallest panel.

## Two languages

- **English at `/`, Arabic at `/ar`.** Each has its own root layout (`src/app/(en)`, `src/app/(ar)`), so Arabic pages get `lang="ar" dir="rtl"`. A link between the two languages is a plain `<a>`, not `next/link`. The 404 page is `src/app/global-not-found.tsx`.
- **Every visible string goes through `t()`** from `src/lib/i18n.ts`, keyed by the English line. When you add or change English copy in a section, add the Arabic line in the same change. Long pages (privacy, temperature rules) keep both languages side by side in their own file.
- **Use logical classes** (`ps-`, `pe-`, `ms-`, `start-`, `end-`, `text-start`), never `pl-`/`left-` for things that should mirror. Mock-ups whose picture is not mirrored (kitchen, dashboard screen, phone-number box) stay `dir="ltr"`.
- **Numbers with a sign or unit sit in `dir="ltr"`** (`≤ 5°C`, `−18°C`, phone numbers), or the sign lands on the wrong side in Arabic.
- The Arabic copy is a draft in plain standard Arabic and has not been checked by a native speaker.

## The home page (the wide design)

- **The wide design is the home page at `/` and `/ar`** (chosen by the user on 9 Dec 2026). It was previewed at `/new`; `/new` and `/ar/new` now redirect home (`next.config.ts`). The first home page and the sections only it used were deleted on 21 Dec 2026 (the user asked); its search data lives in `src/lib/structured-data.ts`.
- **Its sections live in `src/components/watch/new/`.** It reuses pieces of the first page: the phone (`AlertsPhone`), the dashboard screen (`DashboardScreen`), the certificate and PDF card, the kitchen (`KitchenSensors`), the details form, and the alerts and dashboard copy in `feature-copy.ts`. A change to any of those also shows in the demo pop-up and other pages that use them.
- **Layout there is a 12-column grid up to 1560px** (`wide` in `new/ui.ts`), with the features as tiles: the dashboard across the top, alerts and the inspection log under it, then three light tiles. The device rules above still hold inside the tiles. The words and a minimum height set a tile's size, the phone fills its box down to the tile's bottom edge, and the certificate is positioned so it never sets the height.
- **The kitchen sits beside its two cards, and the three light tiles go three across, only from 1280px.** Below that they stack. Check 1440, 1024, 760 and 390 px, in both languages.
- The hero's strip of four facts carries `data-whatsapp-clear`: the round WhatsApp button hides while anything with that attribute is on screen.

## Markdown copies for AI tools

- **Every public page has a Markdown copy** at its address plus `.md` (`/privacy.md`, `/ar/privacy.md`, `/index.md` and `/ar/index.md` for the home pages), also served when a page is asked for with `Accept: text/markdown`. `/llms.txt` lists them all. Each HTML page names its copy with `<link rel="alternate" type="text/markdown">` (set in `src/lib/meta.ts`).
- **The copy is built in `src/lib/markdown.ts`.** Privacy and the temperature rules read their copy objects, so they follow on their own. The home page's lines are repeated there and run through `t()`: **when you change, add or remove home-page copy, change `markdown.ts` in the same commit.** Mock-ups (phone messages, dashboard readings, the sample log, the kitchen) stay out: their names and numbers are examples, not facts.
- **The public pages are listed once, in `src/lib/pages.ts`** (the sitemap, `/llms.txt` and the `.md` routes read it). A new public page also needs a builder in `markdown.ts`, its addresses in the matcher in `src/proxy.ts`, and the `Vary` list in `next.config.ts`.
- **Check with `node scripts/check-markdown.mjs [base URL]`** against a running server after any copy change: it fails when a line in a `.md` is no longer on its page, a heading on the page is missing from the `.md`, or a mock-up value slipped in.

## Search engines

- **Search data (JSON-LD) is in `src/lib/structured-data.ts`**: the company, the site, the package and the questions on the home page, and a dated page with breadcrumbs on the rules and privacy pages. The dates come from `modified` in `src/lib/pages.ts`, which must match the date each page shows.
- **Share cards:** `src/app/opengraph-image.png` for English and `public/opengraph-image-ar.png` for Arabic (chosen in `src/lib/meta.ts`). If the headline or the kit picture changes, redo both.
- **After a deploy that changes copy, run `node scripts/indexnow.mjs`** so Bing (and through it ChatGPT search and Copilot) recrawls the pages. The key file in `public/` must stay.
- **`Vary: Accept` does not reach the HTML pages:** Next.js replaces the header, from `next.config.ts` and from the proxy alike. Vercel's own cache keeps HTML and Markdown apart, so this is known and left.

