import type { Metadata } from "next";

import { OptionB } from "@/components/options/option-b";
import { DemoDialog } from "@/components/watch/demo-dialog";

export const metadata: Metadata = { title: "Natour | Option B", robots: { index: false } };

export default function Page() {
  return (
    <>
      <OptionB />
      <DemoDialog />
    </>
  );
}
