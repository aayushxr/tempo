import { PrivacyPage, PRIVACY } from "@/components/watch/privacy-page";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata(
  "ar",
  "/privacy",
  PRIVACY.ar.title,
  PRIVACY.ar.description,
);

export default function Page() {
  return <PrivacyPage locale="ar" />;
}
