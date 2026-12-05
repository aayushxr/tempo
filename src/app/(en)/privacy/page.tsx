import { PrivacyPage, PRIVACY } from "@/components/watch/privacy-page";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata(
  "en",
  "/privacy",
  PRIVACY.en.title,
  PRIVACY.en.description,
);

export default function Page() {
  return <PrivacyPage locale="en" />;
}
