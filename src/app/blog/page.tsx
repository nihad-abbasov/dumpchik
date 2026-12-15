import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog-pages";

export const metadata: Metadata = {
  title: "Bloq — Dumpchik",
  description: "Şəkil seçimi, çatdırılma və albomun üzü haqqında qısa yazılar.",
};

export default function Page() {
  return <BlogIndex />;
}
