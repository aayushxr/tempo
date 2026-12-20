# The offer: natour Inspector-Ready Kitchen

Written 2026-12-05, with the Offers lens as the method (see `../.claude/skills/founder-board/lenses.md`).

Inputs:
- panel objections from [panel/results.md](panel/results.md) (simulated buyers);
- competitor complaints from [competitors.md](competitors.md);
- costs from [cfo.md](cfo.md);
- board conditions from [board.md](board.md).

Old pitch: [pitch-v1.md](pitch-v1.md). New pitch: [pitch.md](pitch.md).

## 1. The problem list, in the buyer's words

From the 100-buyer panel and competitor reviews. The number in brackets shows how many buyers it came up with, where it can be counted.

**Before buying**
1. "The paper log already passes the inspector, so why pay every month?" (habit, 37 passes)
2. "I've never heard of natour." (trust, 25 passes)
3. "I need a quotation, a trade licence and references before anything is signed." (approval chain, 0% buy)
4. "Will the inspector accept an app record instead of the signed sheet? If not, I pay for two systems."
5. "15 sensors isn't my kitchen, so the real price isn't 399." (9 buyers)
6. "QAR 399 times all our branches is a big monthly line."
7. "My HACCP consultant decides; they haven't mentioned you." (0% buy)
8. "We already have a system or BMS alarms, so switching is a hassle." (0% buy)
9. "IT won't let a new box onto our network." (17 buyers mentioned Wi-Fi, IT or network)
10. "Show me a Doha kitchen that uses it." (the most repeated "what would flip me")

**During**
11. "Who installs it, and does it disrupt service?"
12. "My staff turn over every few months; who's on the alert list next month?"
13. "Staff will mute the WhatsApp alerts after a week."
14. "The alert at 2 a.m. lands on me."

**After**
15. "Who fixes a dead sensor, and how fast? Foreign vendors disappear after the sale." (also the #1 complaint in competitor reviews, about 22 reviews)
16. "Will you still be here in a year? I'd lose my records."
17. "Do I own my data, and can I export it?"
18. "Does it really work inside a steel walk-in freezer?"
19. "Client auditors want calibration evidence, not just a Ministry log."
20. "False alarms every time a door is left open."
21. "I can't see what I'm paying for in a quiet month."

## 2. Solutions, scored

Value to the buyer is scored 1–5. Cost to deliver is scored 1–5, where 1 is cheap, and is based on cfo.md.

| # | Solution | Answers | Value | Cost | Keep? |
|---|---|---|:-:|:-:|---|
| A | Monthly log laid out like the Ministry chiller and freezer sheets (templates 8.1/8.2), signed, EN/AR | 1, 4 | 5 | 1 | **Core** |
| B | Free installation by the Doha technician | 11 | 4 | 2 (salary already budgeted) | **Core** (already on the site) |
| C | WhatsApp alerts with an escalation list | 13, 14 | 4 | 1 | **Core** |
| D | **Inspector-acceptance refund guarantee** | 1, 4 | 5 | 1–2 | **Guarantee** |
| E | **Same-working-day sensor replacement, or that month free** | 15, 18 | 5 | 1 (≈QAR 1/kitchen-month of spares) | **Guarantee** |
| F | **Free site survey and whole-kitchen quote before signing** | 5 | 4 | 2 (tech-ops time) | **Bonus** |
| G | **Vendor pack within 24 h:** quotation, company documents, one-page IT sheet | 3, 9 | 4 | 1 | **Bonus** |
| H | **Founding Kitchens:** month 1 free, price locked 24 months, in exchange for a reference call | 2, 10, 16 | 5 | 2 (QAR 7,980 total for 20 kitchens) | **Urgency** |
| I | Alert list updated over WhatsApp in one message when staff change | 12 | 3 | 1 | Include (service) |
| J | Alert delay setting so a door left open doesn't page anyone | 20 | 3 | 1 if the firmware/app supports it | Include **if it exists**; check |
| K | Data export (CSV/PDF) any time; you keep your records if you leave | 16, 17 | 3 | 1 | Include |
| L | Monthly "what natour caught" summary on WhatsApp | 21 | 3 | 1 | Include |
| M | Group rate QAR 349 for 5+ kitchens | 6 | 4 | 2 (break-even moves 19 → 22) | Keep for groups only (pricing.md) |
| N | Consultant/contractor partner programme | 7 | 5 | 2 | → `/founder-marketing` (a channel, not part of the offer) |
| O | Calibration certificate per sensor | 19 | 4 | ? (unknown from MOKO) | **Not yet.** Promise only once MOKO or a lab can supply it. |
| P | Run side by side with the old system for a month | 8 | 3 | 2 | Covered by month 1 free (H) |
| Q | natour phones you if nobody acts on an alert | 14 | 4 | 5 (24/7 human cover with one technician) | **Drop.** Not deliverable today. |

## 3. The stack

**Name:** *natour Inspector-Ready Kitchen.*

**Core:** your fridges, freezers and cold rooms watched every minute. Someone is woken when one drifts. A signed log in the Ministry's layout is ready for the inspector every month. A Doha technician installs it for free.

**Bonuses** (each one answers a specific objection):
1. **Free site survey and whole-kitchen quote** answers "the real price isn't 399" (F).
2. **Vendor pack within 24 hours** (quotation, company documents, IT one-pager) answers the approval chain and the IT gate (G).
3. **Your data is yours:** export it any time, and the alert list updates in one WhatsApp message. This answers "will you still be here" and staff turnover (K, I).

**The guarantee, two parts:**
- **Inspector acceptance:** if a food-safety inspector refuses the natour log as the kitchen's temperature record, natour refunds every month paid.
- **Replacement:** a failed sensor is replaced the same working day (next morning if reported after 2 pm), or that month is free.

**Urgency (true, with an end date):** **Founding Kitchens.** The first 20 kitchens signed by 31 March 2027 get month 1 free and their price locked for 24 months. In return they agree to take one reference call from another kitchen. It is limited because only 20 reference sites are needed. It ends before the Doha summer, when fridges struggle most.

**Price:** QAR 569 (founder's decision on 2026-12-05; it was 399), extra sensors QAR 25 (see [pricing.md](pricing.md)). The re-test in §7 was run at QAR 399.

## 4. What it costs (CFO tool, re-run with the stack)

Lines added to [numbers.json](numbers.json), run as a separate scenario:
- **Guarantee reserve, QAR 5/kitchen-month.** Assumes 5% of kitchens claim a full 6-month refund (QAR 2,394) once, spread over 24 months. This is an assumption. The real claim rate is unknown until real inspections happen.
- **Spare stock for same-day replacement, QAR 1/kitchen-month.** One spare sensor and gateway per 10 kitchens.

**Result:**

| | Before the stack | With the stack |
|---|---|---|
| Contribution per kitchen | QAR 374.75 | QAR 368.75 |
| Break-even | 19 kitchens | 19 kitchens |
| Margin at 50 kitchens | 59% | 57% |
| Year 1 operating profit | ≈QAR 17,600 | ≈QAR 15,900 |

**Founding Kitchens:** 20 free first months is QAR 7,980 of revenue given up once (QAR 11,380 at QAR 569). The 24-month price lock only costs anything if the price rises.

**Bonuses F, G, K, I and L** cost tech-ops and founder time, not cash.

## 5. Value equation, before → after (1–10)

| Element | Before (v1 pitch) | After | What moved it |
|---|:-:|:-:|---|
| Dream outcome (never lose stock overnight; pass the inspector without paper) | 7 | 8 | Log in the Ministry layout, named as "Inspector-Ready" |
| Perceived likelihood | 3 | 6 | Refund if the inspector refuses the log; same-day replacement; Founding Kitchens references; vendor pack |
| Time to result | 7 | 8 | Site survey, then installed by a technician; month 1 free removes the wait to see value |
| Effort and sacrifice | 6 | 8 | Vendor pack within 24 h (no chasing paperwork), whole-kitchen quote (no surprise bill), data export (no lock-in fear) |

Likelihood was the weak element, as the board's Offers lens predicted. Most of the stack goes there.

## 6. Must be true before this offer goes public

These are deliverability checks. Each one needs to be checked against real documents, not taken as legal advice.

- **Company documents exist:** the vendor-pack promise assumes natour has a Qatar commercial registration and trade licence. If it doesn't yet, remove "company documents" from the pitch until it does.
- **Log layout:** the monthly log matches Ministry templates 8.1/8.2. Build it, then show it to a food-safety consultant before calling it "Inspector-Ready".
- **Guarantee wording:**
  - Write the refund terms in a one-page contract clause: what counts as a "refusal" (written note or inspection report), the time limit to claim, and refund to the original payment method.
  - Qatar's consumer protection law (Law No. 8 of 2008) and the new food law should be checked by a local lawyer before the guarantee is advertised.
- **Same-day replacement:** tech-ops must hold spare sensors and a spare gateway. Cover for days off: the founder delivers (decided 2026-12-05).
- **Alert delay (J):** confirm the S05T / MKGW3 / your app can hold an alert for N minutes. Don't promise "no false alarms" until it does.
- **Not claimed anywhere in the new pitch:** "recognised by MOPH". The guarantee does that job honestly.

## 7. Re-test (same buyers, before vs after)

The new pitch was shown to 20 of the original 100 simulated buyers: every 5th card, the same people as before, dealt with the same seed. Results in `panel-v2/`.

**Result: 5 of 20 bought before, 4 of 20 after. The offer did not move the buy rate.** Twenty buyers is a small sample, and one buyer changing their answer is noise. The honest reading is "no change".

| | v1 pitch | v2 offer |
|---|:-:|:-:|
| Buy | 5 (P025, P030, P070, P075, P100) | 4 (P025, P030, P070, P075) |
| Switched | | P100 buy → pass |
| Reason codes of passes | habit 8, trust 6, price 1 | habit 9, trust 5, price 1, convenience 1 |

**What the offer did change:** the wording of the objections, even where the answer stayed the same.
- **Support after the sale mostly dropped out.** In v1, 4 of the 20 led with "who fixes a dead sensor / foreign vendors vanish" (P015, P030, P055, P080). In v2 three of them have moved on to "will you still exist in a year". P030 still doubts a new vendor will keep the same-day promise, but buys anyway. The replacement promise mostly landed.
- **Several passes now say what they would do next.** P080, P085, P090 and P100 would take the free site survey or the IT sheet. That is a lead, not a sale, but v1 had no next step for them.

**What it did not fix:**
1. **"Consultant decides" (habit) didn't move at all.** P040, P045, P055, P060 and P065 all say their HACCP consultant or refrigeration contractor has to bring it to them. No pitch fixes that. It's a channel problem, so it goes to `/founder-marketing`.
2. **Trust and the approval chain.** Founding Kitchens **backfired** with procurement-led buyers. P015, P020 and P090 read "be one of our first 20 and take a reference call" as "we have no references yet". It works on owners who decide alone (P070, P075). It hurts with hotels and caterers.
3. **Wi-Fi and IT.** P100 bought last time and passed this time. Naming the base station "on your Wi-Fi" made the IT gate visible. They'd want a SIM/4G option, which the founder has ruled out for now.
4. **"Who gets the 2 a.m. alert?"** P005, P025 and P095 still ask it. Escalation to their own staff isn't seen as an answer. Option Q (natour phones you) was dropped as undeliverable, and that's still right with one technician.

**Changes this implies (not yet made to pitch.md):**
- Show Founding Kitchens only to owner-operators. For groups, hotels and caterers, lead with the vendor pack and a paid one-outlet pilot instead.
- In the hotel and central-kitchen pitch, mention the base station's network footprint in the IT sheet, not in the headline.
- Value-equation note: the "after" likelihood score in §5 (6/10) is my estimate. The panel suggests it moved less, so treat it as about 5 until real buyers say otherwise.

These are simulated buyers. They're useful for which objections remain, not for predicting conversion.

## 8. Founder decisions (2026-12-05)

- **Founding Kitchens:** aimed at owner-run kitchens (pitch.md updated). The founder stays flexible case by case.
- **Hot-hold:** not offered for now. Fridges, freezers and cold rooms only.
- **Door-open alerts:** thresholds and an alert delay exist, so solution J is in.
- **Calibration certificates:** ask MOKO. Promise them only once it's confirmed (solution O).
- **Same-day replacement:** done by the tech-ops employee, and by the founder on their days off or leave.
- **CR and trade licence:** being set up (about QAR 2,000). Keep "company documents" in the vendor pack, but don't send the pitch to procurement-led buyers until the documents exist.
- **WhatsApp via wacli:** risk accepted, no backup for now.
- **Price raised to QAR 569.** Guarantee reserve rises to QAR 7.10 per kitchen-month. Break-even is 19 kitchens (no founder salary, QAR 10,000 a month fixed). The panel re-test was run at QAR 399, so the offer has not been tested at 569.
- **Founder salary removed** (2026-12-05). Fixed costs are QAR 10,000 a month: tech-ops and marketing.
