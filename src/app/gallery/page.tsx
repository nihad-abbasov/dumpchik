import type { Metadata } from "next";
import { GalleryPage } from "@/components/gallery-page";

export const metadata: Metadata = {
  title: "Nümunələr — Dumpchik",
  description: "Səfər üzlərinə bax. Birini seç, albomun üzü və onurğası dəyişsin.",
};

export default function Page() {
  return <GalleryPage />;
}
