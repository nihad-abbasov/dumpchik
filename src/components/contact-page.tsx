"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { usePreferences } from "@/lib/preferences";

const ease = [0.22, 1, 0.36, 1] as const;

export function ContactPage() {
  const reduced = useReducedMotion();
  const { dictionary, plainWhatsapp } = usePreferences();
  const page = dictionary.contactPage;

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="relative overflow-hidden px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute -top-16 -left-20 h-72 w-72 rounded-full bg-coral/20 blur-3xl"
            animate={reduced ? undefined : { x: [0, 24, 0], y: [0, 16, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-16 -right-16 h-80 w-80 rounded-full bg-magenta/15 blur-3xl"
            animate={reduced ? undefined : { x: [0, -20, 0], y: [0, 24, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">
                {page.eyebrow}
              </p>
              <h1 className="mt-4 max-w-xl font-display text-[3.15rem] leading-[0.92] font-medium tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
                {page.titleBefore}
                <em className="text-coral-deep italic">{page.titleAccent}</em>
                {page.titleAfter}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{page.body}</p>
            </Reveal>

            <ul className="mt-10 space-y-7">
              <li>
                <Reveal delay={0.05}>
                  <a className="contact-link text-xl" href="mailto:dumpchik@gmail.com">
                    <span className="contact-icon">
                      <MailIcon className="h-[22px] w-[22px]" />
                    </span>
                    dumpchik@gmail.com
                  </a>
                  <p className="contact-note">{page.mailNote}</p>
                </Reveal>
              </li>
              <li>
                <Reveal delay={0.1}>
                  <a
                    className="contact-link text-xl"
                    href="https://www.instagram.com/dumpchik"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-icon">
                      <InstagramIcon className="h-[22px] w-[22px]" />
                    </span>
                    @dumpchik
                  </a>
                  <p className="contact-note">{page.instagramNote}</p>
                </Reveal>
              </li>
              <li>
                <Reveal delay={0.15}>
                  <a
                    className="contact-link text-xl"
                    href={plainWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-icon">
                      <WhatsAppIcon className="h-[22px] w-[22px]" />
                    </span>
                    +994 77 537 11 65
                  </a>
                  <p className="contact-note">{page.whatsappNote}</p>
                </Reveal>
              </li>
            </ul>

            <Reveal delay={0.2}>
              <p className="mt-10 max-w-md text-sm leading-relaxed text-muted">{page.bring}</p>
            </Reveal>
          </div>

          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-[var(--shadow)]">
              <Image
                src="/photos/window-breakfast.jpg"
                alt={page.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
            <motion.div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 hidden h-8 w-8 rotate-45 bg-amber/80 md:block"
              animate={reduced ? undefined : { y: [0, -10, 0], rotate: [45, 68, 45] }}
              transition={{ duration: 9, repeat: Infinity, ease }}
            />
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
