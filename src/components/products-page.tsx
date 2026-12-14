"use client";

import { useId } from "react";
import { AlbumCover } from "@/components/album-cover";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { COVERS } from "@/lib/covers";
import { usePreferences } from "@/lib/preferences";

export function ProductsPage() {
  const { dictionary, lang, cover, setCoverId, title, setTitle, studioWhatsapp } = usePreferences();
  const page = dictionary.products;
  const styles = dictionary.styles;
  const fieldId = useId();
  const coverLabel = title.trim() || styles.placeholder;

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">
              {page.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[3.15rem] leading-[0.92] font-medium tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
              {page.titleBefore}
              <em className="text-coral-deep italic">{page.titleAccent}</em>
              {page.titleAfter}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{page.body}</p>
          </Reveal>

          <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-16">
            {COVERS.map((item, index) => {
              const selected = cover.id === item.id;
              return (
                <li key={item.id}>
                  <Reveal delay={index * 0.04}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setCoverId(item.id)}
                      className="w-full text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
                    >
                      <span className="grid h-52 place-items-center sm:h-64">
                        <AlbumCover
                          color={item.hex}
                          ink={item.ink}
                          label={coverLabel}
                          muted={!title.trim()}
                          size="sm"
                        />
                      </span>
                      <span
                        className={`mt-2 block font-display text-3xl italic ${selected ? "text-coral-deep" : ""}`}
                      >
                        {item.names[lang]}
                      </span>
                      <span className="mx-auto mt-1 block max-w-[16rem] text-sm text-muted">
                        {page.lines[item.id]}
                      </span>
                      <span
                        className={`mt-2 block text-xs font-semibold tracking-[0.16em] text-coral-deep uppercase ${selected ? "" : "invisible"}`}
                      >
                        {styles.selected}
                      </span>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal>
            <form
              className="mt-8 border-t border-line pt-8"
              onSubmit={(event) => {
                event.preventDefault();
                window.open(studioWhatsapp, "_blank", "noopener,noreferrer");
              }}
            >
              <p className="text-sm text-muted">
                {styles.selected}: {cover.names[lang]}
              </p>
              <label htmlFor={fieldId} className="mt-5 block text-sm font-semibold">
                {styles.titleLabel}
              </label>
              <input
                id={fieldId}
                className="field mt-2 max-w-md"
                value={title}
                maxLength={48}
                autoComplete="off"
                placeholder={styles.placeholder}
                onChange={(event) => setTitle(event.target.value)}
              />
              <p className="mt-3 max-w-xl text-sm text-muted">{styles.hint}</p>
              <button type="submit" className="btn btn-primary mt-6">
                <WhatsAppIcon />
                {styles.cta}
              </button>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">{page.note}</p>
            </form>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
