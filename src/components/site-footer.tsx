"use client";

import Link from "next/link";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";
import { usePreferences } from "@/lib/preferences";

export function SiteFooter() {
  const { dictionary, plainWhatsapp } = usePreferences();
  const footer = dictionary.footer;

  return (
    <footer className="border-t border-line px-5">
      <div className="mx-auto grid max-w-6xl gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-5xl italic">Dumpchik</p>
          <p className="mt-3 max-w-sm text-muted">{footer.blurb}</p>
        </div>
        <div>
          <Link
            href="/contact"
            className="text-xs font-semibold tracking-[0.18em] text-coral-deep uppercase"
          >
            {footer.contact}
          </Link>
          <ul className="mt-4 space-y-3">
            <li>
              <a className="contact-link" href="mailto:dumpchik@gmail.com">
                <span className="contact-icon">
                  <MailIcon />
                </span>
                dumpchik@gmail.com
              </a>
            </li>
            <li>
              <a
                className="contact-link"
                href="https://www.instagram.com/dumpchik"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon">
                  <InstagramIcon />
                </span>
                @dumpchik
              </a>
            </li>
            <li>
              <a
                className="contact-link"
                href={plainWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </span>
                +994 77 537 11 65
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-coral-deep uppercase">
            {footer.pages}
          </p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            <li>
              <Link href="/about">{footer.about}</Link>
            </li>
            <li>
              <Link href="/blog">{footer.blog}</Link>
            </li>
            <li>
              <Link href="/gallery">{dictionary.nav.gallery}</Link>
            </li>
            <li>
              <Link href="/order">{dictionary.nav.order}</Link>
            </li>
            <li>
              <Link href="/terms">{footer.terms}</Link>
            </li>
            <li>
              <Link href="/refund">{footer.refund}</Link>
            </li>
            <li>
              <Link href="/privacy">{footer.privacy}</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-coral-deep uppercase">
            {footer.placeLabel}
          </p>
          <p className="mt-4 font-display text-4xl italic">{footer.place}</p>
          <p className="mt-3 text-sm text-muted">{footer.note}</p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-line py-4 pb-24 text-sm text-muted">
        {footer.rights}
      </div>
    </footer>
  );
}
