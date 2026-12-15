"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GALLERY_ALBUMS } from "@/lib/gallery";
import { usePreferences } from "@/lib/preferences";

export function GalleryPage() {
  const { dictionary } = usePreferences();
  const page = dictionary.galleryPage;
  const shelfRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const album = GALLERY_ALBUMS[index];

  function choose(next: number) {
    const count = GALLERY_ALBUMS.length;
    const wrapped = (next + count) % count;
    setIndex(wrapped);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const item = shelfRef.current?.querySelectorAll("button")[wrapped];
    item?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
    item?.focus();
  }

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">{page.eyebrow}</p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-balance md:text-6xl">
            {page.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">{page.body}</p>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
            <div className="gallery-stage">
              <div className="gallery-print">
                {/* Temporary remote sample covers. Swap for local photographs later. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={album.src} alt={`${album.place}, ${album.year}`} />
              </div>
              <p className="mt-4 text-center font-display text-3xl italic">
                {album.place}
                <span className="text-muted"> · {album.year}</span>
              </p>
            </div>

            <div className="min-w-0">
              <p id="gallery-shelf-label" className="text-sm font-semibold">
                {page.shelf}
              </p>
              <ul
                ref={shelfRef}
                aria-labelledby="gallery-shelf-label"
                className="gallery-shelf mt-3"
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    choose(index + 1);
                  }
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    choose(index - 1);
                  }
                }}
              >
                {GALLERY_ALBUMS.map((item, itemIndex) => {
                  const selected = itemIndex === index;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        aria-label={`${item.place}, ${item.year}`}
                        onClick={() => choose(itemIndex)}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.src} alt="" />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{page.note}</p>
              <Link href={`/order?album=${album.id}`} className="btn btn-primary mt-6">
                {page.cta}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
