import type { Metadata } from "next";

import { OptionA } from "@/components/options/option-a";
import { DemoDialog } from "@/components/watch/demo-dialog";

export const metadata: Metadata = { title: "Natour | Option A", robots: { index: false } };

export default function Page() {
  return (
    <>
      <OptionA />
      <DemoDialog />
    </>
  );
}
