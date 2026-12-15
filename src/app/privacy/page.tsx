import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Məxfilik — Dumpchik",
  description: "Dumpchik sifariş məlumatını yalnız albomu hazırlamaq üçün saxlayır.",
};

export default function Page() {
  return <InfoPage kind="privacy" />;
}
