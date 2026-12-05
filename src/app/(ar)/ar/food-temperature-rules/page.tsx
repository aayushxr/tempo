import { RulesPage, RULES } from "@/components/watch/rules-page";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata(
  "ar",
  "/food-temperature-rules",
  RULES.ar.title,
  RULES.ar.description,
);

export default function Page() {
  return <RulesPage locale="ar" />;
}
