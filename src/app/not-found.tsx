import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";

export const metadata: Metadata = {
  title: "Səhifə tapılmadı — Dumpchik",
  description: "Bu ünvan rəfdə yoxdur.",
};

export default function NotFound() {
  return <NotFoundView />;
}
