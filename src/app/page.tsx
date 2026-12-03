import { Demo } from "@/components/watch/demo";
import { DemoDialog } from "@/components/watch/demo-dialog";
import { Hero } from "@/components/watch/hero";
import { Package } from "@/components/watch/package";
import { Questions } from "@/components/watch/questions";
import { Reports } from "@/components/watch/reports";
import { TopBar } from "@/components/watch/top-bar";
import { WhatsAppAlerts } from "@/components/watch/whatsapp-alerts";

export default function Home() {
  return (
    <>
      <TopBar />
      <main className="flex-1">
        <Hero />
        <Reports />
        <WhatsAppAlerts />
        <Package />
        <Questions />
        <Demo />
      </main>
      <DemoDialog />
    </>
  );
}
