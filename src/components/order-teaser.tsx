import Link from "next/link";
import { OrderPreview } from "@/components/order-preview";
import { ORDER_COVERS, ORDER_STEPS, orderCopy } from "@/lib/order-config";

export function OrderTeaser() {
  const cover = ORDER_COVERS[0];

  return (
    <section id="order" lang="az" className="scroll-mt-28 overflow-x-clip px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        <OrderPreview
          color={cover.hex}
          colorName={cover.name}
          title={orderCopy.previewSampleTitle}
          caption={cover.name}
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">
            {orderCopy.eyebrow}
          </p>
          <h2 className="mt-3 max-w-xl font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
            {orderCopy.previewTitle}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{orderCopy.previewBody}</p>
          <ol aria-label={orderCopy.stepsLabel} className="m-0 mt-6 flex list-none flex-wrap items-center gap-x-1 gap-y-2 p-0">
            {ORDER_STEPS.map((item, index) => (
              <li key={item.id} className="flex items-center gap-1 text-sm font-semibold">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-xs">
                  {index + 1}
                </span>
                <span className="leading-tight">{item.label}</span>
                {index < ORDER_STEPS.length - 1 ? (
                  <span aria-hidden="true" className="px-0.5 text-muted">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <Link href="/order" className="btn btn-primary mt-8">
            {orderCopy.previewCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
