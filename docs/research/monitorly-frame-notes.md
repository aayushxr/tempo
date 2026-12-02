# monitor.ly — 2fps frame notes (watched 3 Dec 2026)

## App and gateway setup (0:38) — 23/23 unique frames viewed
- 0:00–0:06 3D render, gateway rotates: pink front plate w/ 4 screws + "monitorly" wordmark; black ribbed vented sides; two pink LED slits on side; gold stub antenna on top; grey back with white sticker "QR | monitorly | SCAN TO SET UP".
- 0:06.5 Tablet (iPad-shaped mockup, status 01:09 PM) "Join your gateway" STEP 1 OF 3 "Join your gateway's WiFi" — "We need to connect to your gateway so we can connect it to your WiFi. Tap below and accept the prompt to join Monitorly_D1E2F3." Pink btn "Join Monitorly_D1E2F3". "TROUBLE WITH THE PROMPT?" 1 Open Settings→Wi-Fi on your phone 2 Tap Monitorly_D1E2F3 3 Enter password monitorly123 [Copy] 4 Come back… ; btn "I've joined manually".
- 0:09.5 "Your WiFi" STEP 2 OF 3 "Pick your WiFi" — "We'll send your credentials directly to the gateway. They're never stored on Monitorly servers." spinner "Scanning for nearby networks…"; PASSWORD "At least 8 characters"; Continue disabled.
- 0:10.5 list NETWORK: CafeWiFi −45 dBm·wpa2 / CafeWiFi-Guest −52·open / Neighbour-5G −68·wpa2 / TPG-Cafe −71·wpa2 / BackofficePrinter −78·wpa2; "Don't see your network? Enter it manually".
- 0:15.5 CafeWiFi selected (check). 0:19.5–0:20 password typed (11 chars masked), Continue enables.
- 0:22.5 "Connecting" STEP 3 OF 3 "Sending your WiFi to the gateway…" ● Push WiFi config / ○ Waiting for association. 0:23 "Waiting for the gateway to join your WiFi. This can take up to 90 seconds." Push = green.
- 0:30 "Done" ALL SET "Your gateway is online — The gateway joined your WiFi and is talking to Monitorly. You can close this and head back to the main app. Your venue is now ready to use." [Place your sensors] / Not now. 0:37 fade out.
- VO: "Scan the QR code on the back of your gateway and it opens Monitorly straight into setup… Give it up to a minute."
- Observations: no Ethernet option, no venue picker, no LED-state guidance, no failure path shown. Soft-AP default password "monitorly123" is printed in-app (likely universal). Status-bar clock frozen at 01:09 → edited.

## Hardware install (1:14) — 116/116 unique frames viewed (2x2 sheets, ~780px/frame). Entirely 3D render, no real footage, no hands.
- 0:00–0:02 "monitorly." wordmark builds on black, pink dot pulses.
- 0:02.5–0:07.5 gateway on a counter in a café render: pink face plate (4 screws, "monitorly"), black ribbed body, gold SMA jack on top.
- 0:08–0:12.5 a thin black whip antenna with knurled gold nut drops onto SMA and is screwed on (VO "finger tight").
- 0:13–0:20 camera pans across café back bar (coffee grinder, moka pot, shelves) to AU double power point.
- 0:21.5 gateway appears on a shelf — now with a SEPARATE magnetic-base whip antenna on a cable, not the screwed-on whip (render continuity error).
- 0:23–0:27.5 close-up front edge: two LEDs labelled "LoRa" / "SYSTEM", USB-C port, RJ45 "ETH". USB-C lead plugs in.
- 0:28–0:37.5 lead runs to a black USB plug-pack in AU socket. Gateway LEDs not shown changing state.
- 0:38–0:48.5 two black upright double-door fridges, door opens on cupcake trays; a small sensor fades in mid-air on back wall between shelves (pink top "m.", white base) — no fixing shown.
- 0:52.5–1:01.5 tiled kitchen wall above wire shelf; camera tilts up; sensor fades in on painted wall above tiles — white base w/ two side lugs (screw/adhesive tabs), pink face "m.".
- 1:03.5–1:13 tablet (Android/Samsung-style) on a prep trolley: pink screen w/ login card: "monitorly", black "Continue with Google", Email, Password, pink "Sign in", small link below (unreadable at this size). Fades out.
- Not shown at all: unboxing/kit contents, sensor pairing/activation, battery, probes, door sensors, LED meanings, coolroom/freezer placement, range test.

## Monitoring basics (0:59) — 117 frames @2fps; 55 with on-screen change (captions excluded) all viewed at 1080p crop (29 single, 26 via sheets)
- 0:00–1.5 "monitorly." wordmark build on off-white; pink dot ring.
- 0:02–0:13 tablet Dash (status 10:07 PM): ACTIVE ALARMS (badge 1) "Coolroom · Temperature · Aug 15, 10:07 PM · ABOVE RANGE". MONITORING POINTS (View all): COOLROOM 11.4°C 2–8°C "CRITICAL · > 8°C" card turns solid pink at 0:03 (min…max 5.6…11.4, sparkline window 10:07 PM→10:07 PM = 24h, last read 22:07); BAR FRIDGE 4.5 (4.2…5.7); DRY STORE 18.2 10–25 (16.9…20.1); PREP FRIDGE 5.0 (4.5…6.8). TODAY'S TASKS: Daily Fridge Check 0/4 TO DO; Opening checks 0/4 TO DO. MY ACTIONS badge 7: "Chase up the pest control follow-up visit · OVERDUE". Bottom nav: Dash / Tasks / Labels / Alerts / More.
- 0:13.5 tap lands on the Coolroom tile in Monitoring grid, but the bottom sheet that opens is "Bar Fridge" (demo mismatch). Sheet: "Loading…" then 24h line chart 10°C scale, dashed limits at 2 and 8, x-ticks 01:06 AM / 06:40 AM / 12:13 PM / 05:46 PM, legend "— Reading --- Limit", "Mute this unit" link, "No active mute windows."
  - NB chart shows ~25 plotted points across 24h (≈hourly), not 144 ten-minute readings → chart is downsampled or reading cadence is not 10 min as claimed.
- 0:29–0:35 Monitoring screen ("Monitoring" title, search "Search by name or serial", chips All 6 / Chilled 4 / Frozen 1 / Dry store 1; section CHILLED: Bar Fridge, Coolroom (pink), Prep Fridge, Walk-in Fridge 4.2 (3.6…5.6, red spike marker on sparkline); FROZEN: Walk-in Freezer −18.1). Bottom nav now has 6 items: Dash / Tasks / Labels / Alerts / **Monitoring** / More (context slot).
- 0:36.5–0:37.5 Frozen filter: Walk-in Freezer −18.1, −22 – −16°C (−19.1…−16.2, spike marker). "Recent alarms": Coolroom Above range 15/08 22:07 → — UNRESOLVED 1 min; Walk-in Fridge Above range 15/08 19:07 → — UNRESOLVED 3 h 1 m; Walk-in Freezer Above range 15/08 18:07 → … 4 h 1 m.
- 0:41–0:42 "Alerts." screen: ACTIVE 1 Need attention / CRITICAL 1 High severity / RESOLVED TODAY 0 / AVG RESOLVE 30m In window; chips All 5 / Active 1 / Recovered 2 / Resolved 2; row "Coolroom · WIF-003 / Above range / Started 1m ago / Seen by 1 person / ● CRITICAL".
- 0:48–0:49 Alarm detail (full screen): "Coolroom · WIF-003 / Above range / Asset: Coolroom / Started 15/08 22:07 / Seen by 1 person / ● CRITICAL ×". 1. Acknowledge (chips: I'm looking into it / Fix booked, stock still inside / Stock moved out / Sensor reading is wrong / Defrost cycle). 2. Action (chips Moved stock to another unit / Cleaned the unit / Called a technician / Restarted the unit; "What did you do about it?"; ☐ Needs follow-up "Adds a task to the Actions screen. The alarm does not wait on it."; Save disabled). 3. Resolve "HOW WAS THIS CLOSED?" Equipment fixed / Stock moved / Sensor issue / Recovered on its own / No fault found. Right: HISTORY & EVIDENCE — Notes "No notes yet." + Add note; Actions "No actions attached yet."; Videos "No video attachments." + Add Video. Nothing is actually clicked in this video.
- 0:56–0:58 end card pink "monitorly. The pink monitoring guys." + "monitor.ly →".
- No range-editing UI, no delay/hysteresis setting, no humidity shown in this video.

## Alerts in depth (50/50 changed frames viewed: 21 singles + 29 via 8 sheets)
- Dashboard: Coolroom 11.4°C CRITICAL >8°C, active alarm banner. Cursor hovers tile, but video then goes to Alerts tab (Active 1 / Recovered 2 / Resolved 2; KPIs Active, Critical, Resolved today, Avg resolve 30m).
- The alarm actually worked through is NOT the live Coolroom one — it's a "Recovered" Walk-in Fridge WIF-001 tagged NEEDS CORRECTIVE ACTION (started 15/08 11:47). Live Coolroom alarm is never handled on screen.
- Alarm sheet = 3 numbered steps + History & Evidence column:
  1 Acknowledge (chips: I'm looking into it / Fix booked, stock still inside / Stock moved out / Sensor reading is wrong / Defrost cycle). Copy: "a breach keeps breaking through unless the risk is gone". Logs "Acknowledged by James Smith · reason · time".
  2 Action (chips: Moved stock / Cleaned / Called a technician / Restarted) + free text; chip pre-fills text. "Needs follow-up" checkbox opens "What still needs doing?" → creates Action (priority Medium) on Actions screen; "alarm does not wait on it".
  3 Resolve ("How was this closed?" chips: Equipment fixed / Stock moved / Sensor issue / Recovered on its own / No fault found) + text; gated: "Log what you did above first (or close as recovered / no fault found)".
  Evidence: Notes (with **Delete** link — confirmed), Actions, Videos ("Add Video" — video evidence, no photo option shown), "Seen by 1 person".
- Action text saved into Notes too (the Action-step text appears as a Note) — so step 2 writes a note.
- After resolve: Resolved today 1, Avg resolve jumps 30m → 1h 20m.
- More menu: Monitoring, Batches, Timers, Reports, Compliance, Actions, Inspections, Assets, Records, Announcements, Training, Printers(NEW), Settings & account. v1.0.2 (04a94cd1d). Venue Surry Hills.
- Actions list: Overdue / Due soon / Current, High badges, all assigned James Smith, + New.
- Settings: Language, Notifications, Customise navigation (bottom bar is user-configurable), Set up a gateway, "Print queued labels automatically" (web app → tablet print queue), Brand configuration (notifications, thresholds, branding, master data), Hardware scanner (Off / On scan modal only / Always; USB vs Bluetooth wedge).
- **Notifications: CHANNELS = Push + Email only. No SMS** — contradicts voiceover "or a text message". Timing per severity Info/Warning/Critical Immediate|Digest; Breach locked "Always". Digest delivery times 11:00, 16:00 (+Add time). Quiet hours (cut off).
- End card: "The pink monitoring guys." monitor.ly

## Checklists in depth (31/31 via 8 sheets)
- Tasks tab: only 3 daily lists shown (Daily Fridge Check due 08:00, Opening due 06:00, Closing due 22:00 "Overdue"). VO says "weekly deep clean" — not shown. Opening (06:00) not flagged overdue at 23:15 while Closing is — inconsistent overdue logic. Header counter "1/3" while all three are 0/4.
- Checklist: "Assigned to anyone" + Assign; progress bar x/4; per-item Yes/No + pencil (note) + camera icons.
- Q "Fridge temperature within safe range (0–5°C)?" — but dashboard ranges are 2–8°C (contradiction in their own demo data).
- "Fridge temperature (live sensor reading)" pre-filled 4.2 + SENSOR tag, already ticked before user touches anything. Which fridge is not stated.
- Failed item (No on "clean and free from spills") → typed note only; camera never used; no corrective action forced, no alert raised. Failed check still lets "Complete checklist" go through.
- Completed → "Completed by James Smith · 11:16 PM" + **Reopen**. Attribution is per-checklist, not per-item.
- Scanner icon top-right of Tasks (QR/NFC?), unexplained.

## Audits in depth (24/24 via 6 sheets)
- Inspections: Start new (HACCP self-inspection), Drafts, Scheduled (Due 8/16/2026 — VO says "due today", UI date is 15 Aug), Completed with % and red "Auto-failed" tags (86%, then new 79%).
- Sections: Temperature control (All cold storage units within range [auto from sensors: Bar Fridge, Coolroom IN ALARM, Prep Fridge, Walk-in Fridge — "1 point fails this check. This check will fail."]; Hot holding ≥60°; Probe calibrated this week), Handling & storage (Raw/RTE separate; Open product date-labelled; Chemicals away from food), Inspector notes, Signatures.
- "Weighting" = only a red "Critical" tag on some questions; no visible weights.
- Answers: Yes / No / Skip (Skip allowed even on critical).
- Signature = typed name (James Smith) + optional Role. No drawn signature.
- Result: 79% + Auto-failed ("Failed critical checks: All cold storage units…"). Critical fail auto-fails regardless of score.
- After submit: **Reopen** button → submitted audits editable (integrity weakness). Scheduled becomes "Nothing scheduled" — no auto-reschedule shown.
- VO "one thing left to put right" — no action/task created on screen.
- ~16s of static screen (0:09.5–0:25.5).

## Labels in depth (17/17 via 5 sheets)
- Labels tab: photo product grid (Beef burger patties, Brisket, Broccolini, Buffalo mozzarella, Calamari, Caramelised onion, Chicken breast [badge "2D"], Schnitzel, Thigh, Wings, Chimichurri, Chorizo, Cowboy butter, Eye fillet, Gnocchi?, Peppers, Haloumi, Linguine…), search, "All" filter, scanner icon.
- Print label: Target printer "Front bench label printer · ZD421 · 127.0.0.1:9100" (Zebra ZD421 on localhost → demo rig). Template chip "DATE / Prep label". Fields Product*, Prepared*, Use by* (16/08 11:24 → 23/08 = 7 days, editable date pickers), Quantity 1–100.
- Preview: black PREP header, product, "Prep 16/08/2026 11:24 JS", "Use By …". No allergens, no storage instructions, no barcode/QR on label.
- Printing modal "Step 2 of 2 · Printing… Attempt 1 · 3 labels" (retry logic) → "Printed 3 labels · Print another / Done".
- Product page afterwards: "No default template — Pick one when you print. Brand admin can set a default on web." → contradicts VO "already knows which template"; there's also a web admin.
- Print audit: "Recent at E2E-SURRY-HILLS", Caramelised onion ×3 SUCCEEDED, 5s. → E2E test venue confirmed.
- Date mismatch: labels demo 16/08, other videos 15/08.

## Batch in depth (28/28 via 7 sheets)
- Batches board: Scan + "+ Receive"; filters All / Defrosting / Cooking / Holding / Reheating / Expiring soon. IDs B-YYYY-MM-DD-NNNN. Stage pills HOLDING COLD / COOKING / DEFROSTING / DISCARDED / SERVED; time-left on right.
- Brisket shows "Expired" while still HOLDING COLD — no alarm.
- Batch detail: Current stage, Shelf life countdown (1h 59m), stage actions (Cooling: Mark cook complete / Holding hot: Mark cook complete / Terminal: Discard), Capture temp, Print label, Top up into…, Amendment, Timeline with user + time.
- Capture temperature: manual keypad + preset chips 4C / 60C / 75C; notes optional ("probe placement, checked twice"). 75 picked via preset chip — no probe integration. Hint "Cook complete threshold reached".
- Move batch Cooking → Holding hot: "Cook temperature (required, min 75 C)" — must RE-ENTER temp even though just captured (double entry). Optional post-cook station. "Print updated label" toggle (prints to venue's active printer). Toast "Logged: cook complete (75 C)".
- Holding hot actions: Start reheat / Mark served / Discard.
- Timeline: Received into Cooking 03:40 → Temp 13:41 → Holding hot 13:41, yet shelf life only ticked 1h59m→1h58m (10h "cooking"; demo data).
- "Recall answered in one screen": the board just lists 4 snapper lots with separate IDs (0002 defrosting, 0003 served, 0004 holding cold, 0005 discarded). No lineage/parent link, no recall view opened; screen is static for ~16s (0:57–1:13).

## Walkthrough in depth (6:25) — 784 frames @2fps; 270/270 changed frames viewed via 45 sheets
- 0:02–0:12 render fridge + stock paper "Fridge Temperature Log". 0:13–0:21 REAL phone footage: three pink/grey "m." sensors on a pass, one loose on a chest-freezer floor, one on a fridge wire shelf with cable.
- 0:21–0:31 render: ~5 sensors relaying to wall gateway; gateway with magnetic whip antenna. 0:32 REAL gateway = small pink cube plugged straight into a wall socket (contradicts render).
- 0:35 REAL Android tablet, venue "Darlinghurst", "No staff signed in · KIOSK READER · VIEW ONLY", Fridge 1 14.1°C/50%RH, Fridge 2 17.2°C/27%RH, 4 Unassigned -> humidity sensed; real readings warm.
- Web app app.monitor.ly, org "Harbourview Burge(r)", venues Surry Hills etc. Sidebar: Dashboard, Monitoring, Tasks, Compliance, Reports, Alerts, Actions, Inspections, Labels, Assets, Announcements, Records, Training, Settings. Dashboard widgets (Sensor health 5/1/0, task completion 50%, inspections, open alarms, monitoring points, active batches; Brisket 00:00), "Edit dashboard".
- Compliance: group 85%, on-time tasks 26, open actions 4, 5 venues (Bondi Junction 99, Newtown 98, Paddington 83, Surry Hills 82, Manly 64); Grid/Map/Table.
- Full-screen alarm modal w/ Sound on; extra "Cycle" ack chip. Personal notif = Monitoring/Tasks/Actions x App/Email (Off/Digest/Straight away) — NO SMS.
- Settings tree: Venue (Profile, Kiosk devices, Locations, Assets, Closures, Opening hours); People (Members, Quiet hours, Roles, User groups, Cohorts, Regions); Monitoring (Alerts, Asset profiles, Alarm bands, Breach budgets, Notification rules, Notification delivery); Rules & escalation, Out-of-temp budgets, Fatigue & limits.
- Escalation "Temperature breach escalation": now -> First responders (none set = nobody told); +15m Managers push+TEXT; +30m Owners push+TEXT through quiet hours; add step, advanced conditions, reminder interval, "Test on last 30 days". => SMS exists only in escalation.
- Shared kiosk: enrol device to venue, shows today's tasks when nobody signed in, 4-digit PIN, "Mia Chen STAFF", 11-min session timer, Switch user.
- Hot holding check: 68 typed by hand — Bluetooth probe claimed, never shown. Rows have pencil/camera/action icons. Delivery check: supplier dropdown (6 + Other), chilled 3.4, use-by No + note, no photo.
- Actions: Me/All, +; detail has Assignee, Source Manual, Reopen, Add photo, Delete, Edit.
- Labels (4:16–4:40): product grid w/ shelf-life badges, placeholder tiles. Print label: Front bench label printer ZD421 127.0.0.1:9100, template "Prep label", Product/Prepared/Use by (7 days) auto, qty 1–100. Preview = PREP / Caramelised onion / Prep / Use By — **caption says "label includes the product's allergens" while the preview shows NONE**. Web template editor: layers tree (Column frame, Box, Text {{product_name}} {{prepared_at}} {{use_by}}), 54x25mm @203dpi, Placeholders(4), Undo/Redo/Publish, version history "Restore a previous version". Physical print = render of a generic thermal printer (not a Zebra), label shows date in different layout than preview.
- Inspections (4:40–5:05): Start new / Drafts / Scheduled (Due 12/10/2026, Start) / Completed (94%, 100%, 86% Auto-failed, 92%). HACCP self-inspection sections: Temperature control (cold storage auto-filled from 4 sensors, Coolroom IN ALARM 11.4 -> "1 point fails this check"; hot holding >=60 Yes/No/Skip; probe calibrated this week), Handling & storage (raw/RTE separate [Critical], open product date-labelled, chemicals away from food), Inspector notes. Save draft / Submit. Result 67% Auto-failed "Failed critical checks". Same template as Audits video (score differs 67 vs 79).
- Training (5:05–5:49): "Post a video" button; courses Food safety basics (3 lessons) and Using the label printer (1). Lessons typed READ/QUIZ (video type claimed, none shown). Read lesson = 3 lines of text + "I have read and understood" -> "Acknowledged 12 Oct 2026". Quiz: 3 MCQ, required, back/next, result "Passed 100% · 3 of 3 correct · pass mark 80%", "Attempt 1 of ∞ · recorded 06:43". Unlimited attempts.
- Reports (5:49–6:18): Recent runs (6 runs; View/Share; requester kb+harbourview@monitor.ly vs System). Catalogue: Compliance summary, Inspection submissions, Alarm history, Temperature log (CSV), Temperature record (PDF, signed; "Food Standards Code Standard 3.2.2A – prescribed provision: Storage"), Task completion, Corrective actions. Date range max 90 days; All venues in brand; output CSV/XLSX/PDF gated per report (Temperature record = PDF only). Temperature Record PDF: Harbourview Cafe, 88 Commonwealth St Surry Hills NSW 2010, 6–12 Oct, 6 units, 5,592 readings, retention min 3 months; daily min/max table, period summary (alarm delay "15 min, at once if 2°C out", 932 readings/unit, time in range), exceptions w/ corrective action + closed by (Mia Chen, Sam Patel), supervisor/signature/reviewed-by lines blank. Footer "monitorly … page 1 of 3".
- Announcements (6:18–6:25): list with Info/Important tags, "Seen by 1/4", "Seen by 4/4", Tap to read/Read; + button. Important ones pop as blocking modal on dashboard ("Got it"). Dashboard banner "Finish placing your sensors — 1 still need to be told where they went".
- Dates: walkthrough recorded 8–12 Oct 2026 (other videos Aug) — newest UI.
