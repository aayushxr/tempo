# natour

## What natour is

natour (ناطور, natour.tech) sells wireless temperature monitoring to commercial kitchens in Qatar, starting with Doha. A small sensor sits inside each fridge, freezer and cold room (cold units only, never hot-holding). One base station per kitchen sends the readings to a live dashboard. Alerts go out by WhatsApp, SMS and phone call, and natour signs off a monthly inspection log for food safety inspectors (the General Authority for Food Safety, GAFS). The price is QAR 399 a month per kitchen for 1 base station and 15 sensors, with extra sensors at QAR 25 a month (a premium package, 2 base stations and 20 sensors, is QAR 599 but is not on the website), no commitment and no setup fee. The team is Salim (sales, marketing, finance), Rory (closing deals, account management, hardware ordering, finance), Aayush (platform, hardware supply) and Abir (installation, support).

**Why it matters: natour turns a very manual job into a fully digital one.** Restaurants usually have staff walk round, read each fridge and freezer, and write the temperature on a paper sheet. natour does it automatically: the sensors take the readings, the log fills itself in, and the right person is told when something is wrong. Lead with this in sales, outreach and marketing.

**The website is final and is the source of truth** for the product, the offer and the price. Business documents follow it, not the other way round.

## Where things are

- `founder/`: the business files. Start with `founder/README.md`, then `idea.md` (what natour is), `pitch.md`, `product-facts.md` (what we may and may not claim in public), `pricing.md` and `competitors.md`. The founder skills in `.claude/skills/` read and write these by name, so keep the names.
- `founder/business-plan.md`: who does what, budget and cash plan (ownership is still to be discussed). Private and in `.gitignore`: never commit it, and never copy partner shares or investment figures into a tracked file.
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

# Working with Salim

- **Keep replies short and in plain words.** Do what is clear and say what was done. Don't re-argue a decision Salim has made or ask again about something already answered.
- **Go above and beyond on the work, not on the explanation.** Do the research first (real examples, the experts in that field, top-rated tools), then build.
- **Keep it simple.** When unsure, take things out. The usual feedback is that something is too complicated or says more than we know.
- **Nothing should look or read like AI made it.** Use realistic sample data with a few real-looking flags, and plain wording.
- **Show the actual thing before it goes out**: the real email, WhatsApp, post or page, with a link or a test send. Sending to customers, approving drafts and posting wait for Salim's yes.
- **Everything runs on the server**, not Salim's Mac. Leave finished files there and give a link.
- When asking questions to test a plan, ask one at a time.

# Sales and outreach

## Messages

- **The first email is chosen; use it word for word**, changing only the business name: "Does {name} still write down fridge temperatures by hand? We make that automatic…". It offers a free sample log with their name on it.
- **Name only WhatsApp as the alert channel** in emails and WhatsApp messages. SMS and phone calls are real and stay on the website; leaving them out keeps the message simple.
- Say "as soon as something's wrong, even at 3am". Never write "out of range" in outreach, and never say how alerts are decided.
- No price in the first message. The follow-up gives it: QAR 399 a month per kitchen, 15 sensors, no commitment, no setup fee.
- Use the short everyday business name, in English letters inside an English email.
- Never claim to know how a restaurant works today, never invent customers, numbers, fines or incidents, and never say where a contact came from.

## Follow-ups: a long, polite funnel

- **Keep following up, one short idea per email.** The plan is 8 emails over about 3 months, and it stops at any reply, booking or opt-out.
- **Days 0, 3, 10 and 21, from Salim:** the first email; the backup person and the price; "now or not right now?"; "I may have missed the mark" with four numbered answers to pick from.
- **Days 45, 52, 66 and 90, from Rory:** a different person takes over ("Salim wrote to you a few weeks ago, I'm checking in"), with a QAR 100 Carrefour gift card for a 15-minute demo. Not live until Rory agrees, has a natour.tech mailbox, and the gift card budget is set.
- The second sender is always a real person on the team. Never write "this isn't automated" or "sent from my iPhone" on an automated email.

## Volume and channels

- Start at 5 a day and add 1 a day, up to 50. Every email waits for approval. One person per business at a time, and only checked addresses.
- WhatsApp goes through Kapso (the official API), not wacli. WhatsApp allows a business to message only people who have agreed to it.
- Outreach is managed from the Outreach page in admin.natour.tech.

# Reports, sample logs and videos

- **Reports show data only.** Unit, limit, lowest, highest, average, when it was above the limit and for how long. No causes, actions, food checks or staff names: we don't know the reason or the context.
- Look at real temperature reports from the industry before designing one, and keep ours as simple.
- A sample log (the PDF) says SAMPLE on every page. Never say its readings are the restaurant's own. **Videos carry no "sample" or "example" label** (Salim, 26 Dec 2026).
- When the report changes, update the website's sample PDFs in English and Arabic too, and any video or mock-up that shows it.
- **Videos have real background music**, a recorded track from the first second, not generated tones. Use tracks that are free for commercial use and keep the licence note with the files.
- **What Salim likes in our videos** (25 Dec 2026): the pen-and-paper log turning automatic, the 3am freezer with the WhatsApp messages, and the sensor going on the shelf and the door closing. **Make it clear what natour is, and don't end abruptly.** **End on just the natour logo with its mint dot ("natour.", as in `public/bimi.svg`) on a full violet screen**: no phone number, no offer line, no "Put the pen down." scene (Salim found it weird). **The ending is a bang, above all in the music**: the logo lands on the track's own final hit, never a fade-out. For the inspector scene, use the website's certificate, with its CERTIFIED stamp. Captions are plain, everyday English ("It's 3am. The freezer door was left open.").
- **Details Salim checks in a video:** the words match what is on screen (don't say "fridge" over a list that has a freezer and a walk-in); names on the paper log are Arabic names, not initials; doors and hands move the way real ones do; new log rows are clearly green, each lands with the same sound, and they fill the page; times agree from one scene to the next.
- Product videos may be sent to restaurants by email and WhatsApp once Salim has approved them.

## The main film, and how to make the next one

- **The main product film is final** (26 Dec 2026): `~/natour-workspace/natour-videos/final/natour-main.mp4` (43.7 s, 4:5), `natour-main-landscape.mp4` (16:9) and a 3 MB copy of each for WhatsApp (`-3mb`). Public page: https://www.natour.tech/video. How it is built, how to change it and the full list of what we learnt are in that folder's `README.md`.
- **On the website the film is two files in `public/video/`**: `natour-film-wide.mp4` (landscape, shown from 640px wide) and `natour-film-phone.mp4` (4:5, a 6 MB copy, on phones), each with its still. They play on `/video` (English only, not in search; `FilmPlayer`) and in a pop-up from the "Watch how it works" button in the hero and above the demo form, on both home pages (`FilmLink` in `src/components/watch/film-dialog.tsx`). Salim did not like it as a tile on the page (26 Dec 2026). The folder is cached for a long time, so a changed film needs a new file name.
- **Build videos as web pages drawn frame by frame** (HyperFrames, GSAP, Three.js), not with an AI video generator: one light or one word can then change and nothing else moves.
- **Make a few short versions first, let Salim pick what he likes, then build one film and improve it in rounds.** He watches and sends a screenshot with a few words; fix that one thing and send the link again.
- **Change only what was pointed at.** For anything else, show a before and after for each change and wait for a yes. After every change, compare the new film with the last one frame by frame and keep the last one.
- **The story that worked:** the paper log, "natour does it for you", the sensor on the shelf, the door closes, a reading every 5 minutes, the log fills itself in, the 3am freezer, WhatsApp alerts, the manager shuts the door, the inspector's certificate, then only the logo. One short caption per screen.
- **Small things matter:** the sensor's green light flashes, numbers and times agree between scenes, nothing is drawn small and stretched, and no stray lines or grainy shadows at full size.
- **Every line must stay up long enough to read**: about three words a second, and longer when something else is moving on screen (Salim, 26 Dec 2026). Check each line's time before sending a film.
- **The agent can't hear the film.** Ask Salim to listen after any change to the sound or the file size.
- **Sending it:** on WhatsApp the small file goes as a video inside the chat; in an email it is a plain link to the page. Both wait for Salim's yes.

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
- **The package shows the kit as a short film** (`new/kit-callouts.tsx`, `public/video/kit-film.mp4`): it plays once by itself, starting 1 second after it comes into view (Salim, 30 Dec 2026), then the callouts appear. **Movement never depends on scrolling** (Salim, 30 Dec 2026: he tried a version that turned as you scrolled and didn't like it). How it is made: `scripts/kit-film/`.
- **The kitchen sits beside its two cards, and the three light tiles go three across, only from 1280px.** Below that they stack. Check 1440, 1024, 760 and 390 px, in both languages.
- **The hero is a film of the kitchen with the name behind the chef** (`new/hero.tsx`, `new/hero-film.tsx`, `.hero-stage` in `globals.css`): kitchen, wordmark and the chef cut out of every frame are three layers placed in the picture's own coordinates. `public/video/hero-kitchen-film-2.mp4` holds the kitchen and, below it, his outline; both layers are painted from the same frame, the kitchen behind the name and, with WebGL, him alone in front of it. His soft shadow falls on the letters, and the letters are a warm white, so the name sits in the room. A still (`public/photos/hero-film-still-2.jpg`, `hero-film-chef-2.webp`) shows first and stays where the film can't play. How the film is made: `scripts/hero-film/`. The picture is cropped before the bottles on the right shelf: keep them out. Check 1920 and 2560 px wide too.
- **One button in the hero.** "Watch how it works" is a plain link beside it, and the bar's own demo button appears only past the hero. The bar is the only glass on the page. No gradients or coloured glows.

## Markdown copies for AI tools

- **Every public page has a Markdown copy** at its address plus `.md` (`/privacy.md`, `/ar/privacy.md`, `/index.md` and `/ar/index.md` for the home pages), also served when a page is asked for with `Accept: text/markdown`. `/llms.txt` lists them all. Each HTML page names its copy with `<link rel="alternate" type="text/markdown">` (set in `src/lib/meta.ts`).
- **The copy is built in `src/lib/markdown.ts`.** Privacy and the temperature rules read their copy objects, so they follow on their own. The home page's lines are repeated there and run through `t()`: **when you change, add or remove home-page copy, change `markdown.ts` in the same commit.** Mock-ups (phone messages, dashboard readings, the sample log, the kitchen) stay out: their names and numbers are examples, not facts.
- **The public pages are listed once, in `src/lib/pages.ts`** (the sitemap, `/llms.txt` and the `.md` routes read it). A new public page also needs a builder in `markdown.ts`, its addresses in the matcher in `src/proxy.ts`, and the `Vary` list in `next.config.ts`.
- **Check with `node scripts/check-markdown.mjs [base URL]`** against a running server after any copy change: it fails when a line in a `.md` is no longer on its page, a heading on the page is missing from the `.md`, or a mock-up value slipped in.

## Search engines

- **Search data (JSON-LD) is in `src/lib/structured-data.ts`**: the company, the site, the package and the questions on the home page, and a dated page with breadcrumbs on the rules and privacy pages. The dates come from `modified` in `src/lib/pages.ts`, which must match the date each page shows.
- **Share cards:** `src/app/opengraph-image.png` for English and `public/opengraph-image-ar.png` for Arabic (chosen in `src/lib/meta.ts`). If the headline or the kit picture changes, redo both with `scripts/share-cards.py`, and their alt text.
- **After a deploy that changes copy, run `node scripts/indexnow.mjs`** so Bing (and through it ChatGPT search and Copilot) recrawls the pages. The key file in `public/` must stay.
- **`Vary: Accept` does not reach the HTML pages:** Next.js replaces the header, from `next.config.ts` and from the proxy alike. Vercel's own cache keeps HTML and Markdown apart, so this is known and left.

