import type { Metadata } from "next";
import { OrderPage } from "@/components/order-page";

export const metadata: Metadata = {
  title: "Sifariş — Dumpchik",
  description: "Xatirəni, albomun üzünü və əlaqəni seç, sonra sifarişi WhatsApp-a göndər.",
};

export default function Page() {
  return <OrderPage />;
}
