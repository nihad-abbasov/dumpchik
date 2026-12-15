"use client";

import { Suspense } from "react";
import { OrderSection } from "@/components/order-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function OrderPage() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <Suspense fallback={null}>
          <OrderSection />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
