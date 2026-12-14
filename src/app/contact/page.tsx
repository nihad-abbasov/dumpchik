import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";

export const metadata: Metadata = {
  title: "Əlaqə — Dumpchik",
  description:
    "Dumpchik ilə əlaqə: dumpchik@gmail.com, Instagram @dumpchik və WhatsApp +994 77 537 11 65.",
};

export default function Page() {
  return <ContactPage />;
}
