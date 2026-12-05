import { RulesPage, RULES } from "@/components/watch/rules-page";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata(
  "en",
  "/food-temperature-rules",
  RULES.en.title,
  RULES.en.description,
);

export default function Page() {
  return <RulesPage locale="en" />;
}
