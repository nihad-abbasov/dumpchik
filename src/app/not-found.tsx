import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Səhifə tapılmadı — Dumpchik",
  description: "Bu ünvan rəfdə yoxdur.",
};

export default function NotFound() {
  return (
    <main id="content" className="flex min-h-svh flex-col px-5 pt-8 pb-16">
      <Link href="/" className="flex w-fit items-center gap-2" aria-label="Dumpchik, ana səhifə">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral font-display text-xl text-[#2a1410] italic">
          D
        </span>
        <span className="font-display text-[1.7rem] leading-none italic">Dumpchik</span>
      </Link>

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-8 py-10 lg:flex-row lg:gap-16">
        <div className="max-w-md text-center lg:order-2 lg:text-left">
          <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">404</p>
          <h1 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-balance md:text-6xl">
            Bu səhifə rəfdə yoxdur.
          </h1>
          <p className="mt-4 text-lg text-muted">
            Ünvan qarışıb, ya da bu albom heç yığılmayıb. Evə qayıt, ya da nümunələrə bax.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link href="/" className="btn btn-primary">
              Ana səhifə
            </Link>
            <Link href="/gallery" className="btn btn-ghost">
              Nümunələr
            </Link>
          </div>
        </div>

        <div className="w-full max-w-[14rem] lg:order-1 lg:max-w-[16rem]">
          <div
            className="order-book"
            style={{
              ["--cover" as string]: "#2B2926",
              ["--cover-ink" as string]: "#FFF6F1",
            }}
          >
            <div className="order-spine">
              <p className="order-spine-title" data-length="short">
                404
              </p>
              <p className="order-spine-mark">Dumpchik</p>
            </div>
            <div className="order-front">
              <div className="order-face">
                <span className="order-rule" />
                <p className="order-face-title" data-length="short">
                  Yoxdur
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
