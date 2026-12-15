import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Şərtlər — Dumpchik",
  description: "Dumpchik albom sifarişinin şərtləri.",
};

export default function Page() {
  return <InfoPage kind="terms" />;
}
