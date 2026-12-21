import {
  MailIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  PhoneIcon,
  RefreshCwIcon,
} from "lucide-react";

/**
 * The words of the alerts and dashboard panels, kept apart from the panels themselves so both versions of the
 * home page (the current one and the wide one at /new) say the same thing.
 */

/** How an alert can reach any of them. */
export const ALERT_CHANNELS = [
  { name: "WhatsApp", icon: MessageCircleIcon },
  { name: "SMS", icon: MessageSquareTextIcon },
  { name: "Phone call", icon: PhoneIcon },
];

/** Two questions an owner worries about, each answered straight away. */
export const ALERT_LINES: [string, string][] = [
  ["Fridge running warm?", "Instant SMS."],
  ["No reply?", "natour calls you."],
];

/** The two things the dashboard does on its own, as chips like the other dark panels. */
export const DASHBOARD_CHIPS = [
  { icon: RefreshCwIcon, name: "Syncs every 5 minutes" },
  { icon: MailIcon, name: "Scheduled reports to your inbox" },
];

/** Where natour works, in the home page's footer (so not in its Markdown copy, which leaves footers out; llms.txt says it). */
export const SERVES =
  "Temperature monitoring for fridges, freezers and cold rooms in commercial kitchens in Doha, Qatar.";
