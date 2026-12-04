import type { Metadata } from "next";

import { OptionC } from "@/components/options/option-c";
import { DemoDialog } from "@/components/watch/demo-dialog";

export const metadata: Metadata = { title: "Natour | Option C", robots: { index: false } };

export default function Page() {
  return (
    <>
      <OptionC />
      <DemoDialog />
    </>
  );
}
