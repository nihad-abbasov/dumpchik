import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Haqqımızda — Dumpchik",
  description: "Dumpchik səyahət şəkillərini bərk üzlü alboma yığır.",
};

export default function Page() {
  return <InfoPage kind="about" />;
}
