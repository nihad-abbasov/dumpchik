import type { Metadata } from "next";
import { ProductsPage } from "@/components/products-page";

export const metadata: Metadata = {
  title: "Məhsullar — Dumpchik",
  description:
    "Dumpchik bərk üzlü səfər albomudur. İsti tonlar, göy rənglər və başqa örtüklər. Qiymət saytda yoxdur.",
};

export default function Page() {
  return <ProductsPage />;
}
