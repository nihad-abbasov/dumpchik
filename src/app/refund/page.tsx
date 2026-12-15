import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Geri qaytarma — Dumpchik",
  description: "Dumpchik hazır albomu geri almır.",
};

export default function Page() {
  return <InfoPage kind="refund" />;
}
