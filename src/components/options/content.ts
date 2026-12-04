/** The words every design option shares. They are the copy already agreed for the live page. */

export const HERO = {
  lead: "Watching your",
  words: ["walk-in chiller", "freezer", "hot-hold", "main fridge"],
  tail: "at 3am.",
  sub: "Continuous temperature readings across every appliance, with instant notifications.",
};

export const RECORD = {
  badge: "Recognised by MOPH",
  heading: "Natour watches every temperature in your kitchen",
};

export const ALERTS = {
  heading: "Real-time alerts",
  points: ["If a temperature goes past its set limit, an alert is sent.", "If no one acts on it, the alert goes to the next person in charge."],
  channels: ["WhatsApp", "SMS", "Phone call"],
};

export const PRICE = {
  heading: "What you get",
  amount: "QAR 399",
  per: "per month",
  included: ["1x base station", "15x wireless sensors", "Free installation by our team", "WhatsApp alerts and dashboard", "24/7 support"],
  extra: "Additional sensors are QAR 15 per month each.",
};

export const QUESTIONS = [
  {
    q: "Is Natour recognised by MOPH?",
    a: "Yes. MOPH recognises Natour as a valid temperature record. Each month Natour signs off your temperature log, ready to show an inspector.",
  },
  {
    q: "What do we get for QAR 399 a month?",
    a: "A base station, 15 wireless sensors, free installation by our team, WhatsApp alerts, your dashboard and 24/7 support. Additional sensors are QAR 15 per month each.",
  },
  {
    q: "Do we need to change our equipment?",
    a: "No. The sensors are wireless and sit inside each unit. We install everything, and nothing is wired into your fridges or freezers.",
  },
  { q: "What can Natour monitor?", a: "Fridges, freezers, walk-in chillers, cold rooms and hot-holds." },
  {
    q: "Who gets the alerts?",
    a: "You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.",
  },
];

/** Example readings for the pictures of the product. Limits match the live page. */
export const UNITS = [
  { name: "Walk-in chiller", value: 3.1, limit: "5°C limit" },
  { name: "Main fridge", value: 3.6, limit: "5°C limit" },
  { name: "Freezer", value: -18.4, limit: "−15°C limit" },
  { name: "Hot-hold", value: 65.8, limit: "63°C minimum" },
];

export const LOG_ROWS = [
  { name: "Walk-in chiller", limit: "5°C or below" },
  { name: "Main fridge", limit: "5°C or below" },
  { name: "Freezer", limit: "−15°C or below" },
  { name: "Hot-hold", limit: "63°C or above" },
];
