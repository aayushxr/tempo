# Pricing: natour

Written 2026-12-05. Inputs:
- the 100-buyer simulated panel ([pricing-curve.md](pricing-curve.md), [panel/results.md](panel/results.md));
- competitor prices ([competitors.md](competitors.md));
- **margins: not yet known.** No hardware cost, SIM/data cost or salaries have been given, so `founder/numbers.json` does not exist yet. Every price below must be checked by `/founder-cfo` before it goes live.

## 0. Decision (founder, 2026-12-05): the price is QAR 569 per kitchen per month

This replaces the "keep QAR 399" recommendation below. Section 1 is kept as the reasoning at the time.

**Where QAR 569 sits:**
- **Panel:** still inside the acceptable range (QAR 150–647), but close to the top.
  - 23 of 100 buyers put "too expensive" at or below 569, against 1 of 100 at 399.
  - 59 of 100 call it "getting expensive".
  - Single-site owners are hit hardest: 15 of 40 are priced out, compared with 7 of 25 groups, 1 of 15 hotels and 0 of 20 central kitchens.
  - None of the 30 buyers who said yes is priced out.
- **Competitors:** still below monitor.ly (≈ QAR 720) and WOLKIS (≈ QAR 1,390). It is now about QAR 280 above AKLI (QAR 290, no sensors).
- **Margin ([cfo.md](cfo.md)):** QAR 536.65 contribution per kitchen-month. Break-even is 19 kitchens with no founder salary (28 with a QAR 5,000 salary).

**What this means for the ladder (to decide):**
- **Café at 279** is now half the Kitchen price. Consider 349–399 for 8 sensors, which suits the single-site owners the new price loses.
- **Group at 349** would be a 39% discount. Consider about 469–499.
- **Production at 899** still makes sense: Kitchen plus 25 extra sensors would be 1,194.

**The test changes.** Instead of 399 against 449, track quotes against signed kitchens at 569 from the first demo. If fewer than about 1 in 5 quotes sign, try 449 for a month.

## 1. The price at the time: keep QAR 399 per kitchen per month

**Panel.** The acceptable range is QAR 150–647. QAR 399 sits inside it, above the indifference point (QAR 301) and well below the point where too many refuse (QAR 647).
- Only 1 of 100 buyers put their "too expensive" price at or below 399.
- Only 5 of 70 passes gave price as the main reason.
- The real blockers are habit (37) and trust (25). Cutting the price does not fix either.

**Per segment** (median QAR per month):

| Segment | Bargain | Getting expensive | Too expensive |
|---|---:|---:|---:|
| Single-site owners | 200 | 500 | 750 |
| Restaurant groups | 200 | 450 | 650 |
| Hotels | 250 | 700 | 1,200 |
| Central kitchens / caterers | 290 | 775 | 1,400 |

Single-site owners are the tightest. 14 of the 40 put "too expensive" at QAR 450 or less, so 399 is near their ceiling. Central kitchens have the most headroom.

**Competitors** (like for like, ~15 sensors, hardware included):
- monitor.ly ≈ QAR 720/mo with a 12-month minimum.
- WOLKIS ≈ QAR 1,390/mo.
- Mitti ≈ QAR 3,900 up front, then ≈ QAR 250/mo.

The cheaper options do something different:
- AKLI is QAR 290 but has no sensors.
- Paper logs are free.

So natour is the cheapest real sensor offer, and it has no lock-in.

**Margin (from [cfo.md](cfo.md)):** QAR 368.75 contribution per kitchen-month (92%) with the offer stack. Break-even is 41 kitchens on QAR 15,000 a month fixed (tech-ops, founder salary, marketing).

## 2. The ladder

The panel's clearest price signal was **"15 sensors isn't my kitchen."** 9 buyers said it unprompted. With extra sensors at QAR 25 each, a 30–40 unit central kitchen pays QAR 774–1,024, and that read as "not really 399". A ladder sized to the kitchen fixes this.

| Rung | For | What's in it | Price (to test) |
|---|---|---|---|
| **Café** | Single small sites | 1 base station + 8 sensors, WhatsApp alerts, monthly inspector log | QAR 279/mo |
| **Kitchen** (current) | Restaurants, branches | 1 base station + 15 sensors, everything in Café, escalation list | **QAR 569/mo** (was 399) |
| **Production** | Central kitchens, caterers, big hotel kitchens | 1 base station + 40 sensors, everything in Kitchen, calibration certificates per sensor, client-auditor report, same-day sensor replacement in writing | QAR 899/mo |

- **Extra sensors** stay QAR 25/mo on every rung.
- **Groups:** 5+ kitchens on one account get QAR 349/kitchen/mo. The panel asked for a group rate (~QAR 250–300) to get past finance.

Why each step up makes sense:
- **Café → Kitchen:** more units covered, and the escalation list so alerts don't die on one phone.
- **Kitchen → Production:** what client auditors ask for (calibration certificates and the auditor report) and a written replacement time.
- **Production vs Kitchen + 25 extra sensors:** list price would be QAR 1,024, and Production is 899. That is a real saving against a real published price, not a fake anchor.

Café is the risk. It only works if 8 sensors plus a base station still makes a margin at QAR 279. Do not launch it until `/founder-cfo` says so.

## 3. The opening offer: Founding Kitchens

**Price lock:** the first **20 kitchens signed by 31 March 2027** get their first month free and their monthly price locked for 24 months.

**In return,** they agree to be a named reference: a phone number another operator can call, and permission to say "used at X during a Ministry inspection".

**Why this one:**
- The panel's most repeated way to flip a no was "a Doha kitchen I can call whose inspector accepted the log".
- This offer buys exactly that while there are no references yet.
- It ends on a fixed date and isn't a discount on the price, so it doesn't teach buyers to wait for sales.

**Not to do:** don't run "50% off" launches. Price was not the objection, and a discount signals a company that might not last, which was the trust objection.

## 4. What to test with real buyers

Simulated answers pick the test. They don't prove anything.

1. **Kitchen at QAR 399 vs QAR 449**, both inside the range. Alternate which price is quoted on demo calls week by week, and track how many quotes turn into signed or deposit-paid kitchens. Ten quotes at each price will show a direction.
2. **Production at QAR 899** against central kitchens and caterers only. Pitch it to 5 of them. If most accept without pushback, test QAR 1,099. Their "getting expensive" median was QAR 775 and "too expensive" was QAR 1,400.
3. **Café at QAR 279** with single-site owners: does a cheaper, smaller kit move the "price-squeezed" group (44% buy rate)? Only once CFO margin is confirmed.

Keep the website at "from QAR 399" during the test. Quote the alternate prices only in calls and written quotations, so nobody sees two public prices.

## 5. The panel's price objections, word for word (for marketing to answer)

These are simulated buyers, not customers.

1. **"The real price is not 399"** (size of kitchen):
   > "The real price is not 399, it's 399 plus 25 for every extra unit, every month, with no end. Over a year that's around QAR 5,500-6,000 for one small place, and I'm not sure it saves me that much in spoiled stock or fines." (P021)

   → Answer with the ladder: a Production rung and a site survey that quotes the whole kitchen up front.
2. **"Multiplied across our branches"** (groups):
   > "QAR 399 a kitchen sounds small until I multiply it across our branches, and then finance asks why we pay thousands a month for something our paper logs and handheld probes already cover for the inspector." (P057)

   → Answer with the group rate, plus the cost of one lost cold room per year compared with the annual bill.
3. **"Another subscription I'll question by month three"** (single sites):
   > "QAR 399 every month is almost 4,800 a year for one kitchen, and with my margins that is another subscription I would be questioning by month three." (P053)

   → Answer with zero commitment (already offered), the Founding Kitchens month free, and a monthly "what natour caught" summary so the value shows up every month.

## 6. CFO check (done 2026-12-05, see [cfo.md](cfo.md))

Hardware from the MOKO quote leaves every rung far above variable cost. Remaining unknowns: connectivity (own SIM), hot-hold probes, the real shipping and customs cost, and founder salary.

Original list of inputs needed:

To check margins at QAR 279 / 399 / 899 / 349, `/founder-cfo` needs:

- **Hardware landed cost:** per sensor and per base station, including shipping and customs to Qatar.
- **Hardware lifetime and failure rate:** how many sensors you replace per kitchen per year.
- **Connectivity:** monthly cost of a SIM/data plan per base station, if it runs on its own SIM. The panel asked for this.
- **Messaging:** WhatsApp Business API cost per alert or per month.
- **Installation:** tech-ops person's monthly cost, and installs per day.
- **Cloud and software:** monthly cost.
- **Churn assumption:** "zero commitment" means hardware is at risk if a kitchen cancels in month 2.

Rule from the skill: if any rung comes out below its variable cost, it is not launched without saying so and saying how long the business can carry it.
