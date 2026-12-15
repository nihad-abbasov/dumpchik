import type { Metadata } from "next";
import { ProductsPage } from "@/components/products-page";

export const metadata: Metadata = {
  title: "Məhsullar — Dumpchik",
  description:
    "Dumpchik bərk üzlü səfər albomudur. Başlanğıc qiymət 40 AZN. İsti tonlar, göy rənglər və başqa örtüklər.",
};

export default function Page() {
  return <ProductsPage />;
}
