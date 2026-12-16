import type { Metadata } from "next";
import { AlbumPage } from "@/components/album-page";

export const metadata: Metadata = {
  title: "Albom — Dumpchik",
  description:
    "Örtüyün rəngini, üzdəki başlığı, beldəki səyahətin adını və başlığın altındakı şəkli seçin.",
};

export default function Page() {
  return <AlbumPage />;
}
