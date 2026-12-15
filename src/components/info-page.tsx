"use client";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { infoPages, type InfoKind } from "@/lib/info-pages";
import { usePreferences } from "@/lib/preferences";

export function InfoPage({ kind }: { kind: InfoKind }) {
  const { lang } = usePreferences();
  const page = infoPages[lang][kind];

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <article className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">{page.eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-balance md:text-6xl">
            {page.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{page.lede}</p>
          {page.sections.map((section) => (
            <section key={section.heading} className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-3xl italic">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 max-w-2xl leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
