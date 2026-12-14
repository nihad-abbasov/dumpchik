"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useId, useState, type MouseEvent } from "react";
import { AlbumCover } from "@/components/album-cover";
import { HeroStage } from "@/components/hero-stage";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { COVERS } from "@/lib/covers";
import { usePreferences } from "@/lib/preferences";

const ease = [0.22, 1, 0.36, 1] as const;

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">
      {children}
    </p>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const { dictionary, plainWhatsapp } = usePreferences();
  const hero = dictionary.hero;

  return (
    <section className="relative overflow-hidden px-5 pt-28 pb-8 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-32 lg:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-10 -left-16 h-72 w-72 rounded-full bg-coral/25 blur-3xl"
          animate={reduced ? undefined : { x: [0, 28, 0], y: [0, 18, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-24 -right-10 h-80 w-80 rounded-full bg-magenta/20 blur-3xl"
          animate={reduced ? undefined : { x: [0, -24, 0], y: [0, 30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[18%] right-[8%] hidden h-20 w-20 rounded-full border border-magenta/40 md:block"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-[18%] left-[6%] hidden h-8 w-8 rotate-45 bg-amber/80 md:block"
          animate={reduced ? undefined : { y: [0, -16, 0], rotate: [45, 70, 45] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-4 font-display text-[3.15rem] leading-[0.92] font-medium tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.5rem]">
            {hero.titleBefore}
            <em className="text-coral-deep italic">{hero.titleAccent}</em>
            {hero.titleAfter}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={plainWhatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon />
              {hero.primary}
            </a>
            <a href="#how" className="btn btn-ghost">
              {hero.secondary}
            </a>
          </div>
        </motion.div>
        <HeroStage />
      </div>
    </section>
  );
}

function PlaceMarquee() {
  const { dictionary } = usePreferences();

  return (
    <section className="marquee overflow-hidden border-y border-line py-4" aria-label={dictionary.placesLabel}>
      <p className="sr-only">{dictionary.places.join(", ")}</p>
      <div aria-hidden="true" className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center">
            {dictionary.places.map((place) => (
              <li key={`${copy}-${place}`} className="flex items-center px-5 font-display text-[1.7rem] italic">
                {place}
                <span className="ml-8 text-coral">·</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function How() {
  const { dictionary } = usePreferences();

  return (
    <section id="how" className="scroll-mt-28 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{dictionary.how.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-xl font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
            {dictionary.how.title}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {dictionary.how.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <article className="card relative h-full overflow-hidden p-6 md:p-7">
                <span className="pointer-events-none absolute -top-6 -right-1 font-display text-8xl text-coral/25 italic">
                  0{index + 1}
                </span>
                <h3 className="relative font-display text-3xl italic">{step.title}</h3>
                <p className="relative mt-3 text-muted">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const { dictionary } = usePreferences();

  return (
    <section id="album" className="scroll-mt-28 px-5 py-4 md:py-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
            <Image
              src="/photos/album-open.jpg"
              alt={dictionary.features.imageAlt}
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>{dictionary.features.eyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
              {dictionary.features.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted">{dictionary.features.body}</p>
          </Reveal>
          <ol className="mt-8">
            {dictionary.features.items.map((item, index) => (
              <Reveal key={item.title}>
                <li className="grid grid-cols-[auto_1fr] gap-4 border-t border-line py-4">
                  <span className="font-display text-3xl text-coral-deep italic">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl">{item.title}</h3>
                    <p className="mt-1 text-muted">{item.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Styles() {
  const reduced = useReducedMotion();
  const { dictionary, lang, cover, setCoverId, title, setTitle, studioWhatsapp } = usePreferences();
  const [tilt, setTilt] = useState({ x: 8, y: -30 });
  const styles = dictionary.styles;
  const fieldId = useId();

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: 8 - py * 10, y: -30 + px * 16 });
  }

  return (
    <section id="styles" className="scroll-mt-28 px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div
            className="grid min-h-[420px] place-items-center"
            onMouseMove={onMove}
            onMouseLeave={() => setTilt({ x: 8, y: -30 })}
          >
            <AlbumCover
              color={cover.hex}
              ink={cover.ink}
              label={title.trim() || styles.placeholder}
              muted={!title.trim()}
              tilt={reduced ? undefined : tilt}
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <Eyebrow>{styles.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
            {styles.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{styles.body}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
            <Link href="/album" className="text-coral-deep">
              {styles.full}
            </Link>
            <Link href="/products" className="text-coral-deep">
              {styles.catalog}
            </Link>
          </p>
          <form
            className="mt-8"
            onSubmit={(event) => {
              event.preventDefault();
              window.open(studioWhatsapp, "_blank", "noopener,noreferrer");
            }}
          >
            <fieldset>
              <legend className="text-sm font-semibold">{styles.colorLabel}</legend>
              <div className="mt-3 grid w-fit grid-cols-5 gap-3">
                {COVERS.map((item) => (
                  <label key={item.id} className="swatch-label">
                    <input
                      type="radio"
                      name="cover"
                      className="sr-only"
                      checked={cover.id === item.id}
                      onChange={() => setCoverId(item.id)}
                    />
                    <span className="swatch" style={{ backgroundColor: item.hex }} />
                    <span className="sr-only">{item.names[lang]}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="mt-4 text-sm text-muted">
              {styles.selected}: {cover.names[lang]}
            </p>
            <label htmlFor={fieldId} className="mt-5 block text-sm font-semibold">
              {styles.titleLabel}
            </label>
            <input
              id={fieldId}
              className="field mt-2"
              value={title}
              maxLength={48}
              autoComplete="off"
              placeholder={styles.placeholder}
              onChange={(event) => setTitle(event.target.value)}
            />
            <p className="mt-3 text-sm text-muted">{styles.hint}</p>
            <button type="submit" className="btn btn-primary mt-6">
              <WhatsAppIcon />
              {styles.cta}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Proof() {
  const { dictionary } = usePreferences();
  const proof = dictionary.proof;

  return (
    <section className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{proof.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
            {proof.title}
          </h2>
        </Reveal>
        <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {proof.facts.map((fact) => (
            <Reveal key={fact.label}>
              <div className="card p-5">
                <dt className="font-display text-5xl text-coral-deep italic">{fact.value}</dt>
                <dd className="mt-2 text-sm text-muted">{fact.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
        <div className="mt-14">
          <Reveal>
            <h3 className="font-display text-4xl italic">{proof.quotesTitle}</h3>
            <p className="mt-3 max-w-2xl text-sm text-muted">{proof.quotesNote}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {proof.quotes.map((quote) => (
              <Reveal key={quote.text}>
                <blockquote className="card h-full p-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-coral-deep uppercase">
                    {proof.quoteMark}
                  </p>
                  <p className="mt-4 font-display text-[1.7rem] leading-snug italic">“{quote.text}”</p>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const { dictionary } = usePreferences();
  const baseId = useId();
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-28 px-5 py-8 md:py-12">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Eyebrow>{dictionary.faq.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] md:text-6xl">
            {dictionary.faq.title}
          </h2>
        </Reveal>
        <div className="mt-8 border-t border-line">
          {dictionary.faq.items.map((item, index) => {
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            const expanded = open === index;
            return (
              <div key={item.q} className="border-b border-line">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-2xl"
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    {item.q}
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform ${expanded ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const { dictionary, plainWhatsapp } = usePreferences();

  return (
    <section className="px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[32px] bg-[#2a1410] md:grid-cols-[1.05fr_0.95fr]">
        <div className="cta-copy p-8 md:p-12">
          <h2 className="font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-[#fff6f1] md:text-6xl">
            {dictionary.cta.title}
          </h2>
          <p className="mt-4 max-w-md text-lg text-[#ffe4d6]">{dictionary.cta.body}</p>
          <a href={plainWhatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-8">
            <WhatsAppIcon />
            {dictionary.cta.button}
          </a>
        </div>
        <div className="relative min-h-[260px]">
          <Image
            src="/photos/album-still.jpg"
            alt={dictionary.cta.imageAlt}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1}>
        <Hero />
        <PlaceMarquee />
        <How />
        <Features />
        <Styles />
        <Proof />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
