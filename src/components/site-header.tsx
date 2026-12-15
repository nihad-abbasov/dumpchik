"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LANGS } from "@/lib/dictionary";
import { usePreferences } from "@/lib/preferences";

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        strokeLinecap="round"
        d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 13.2A6.2 6.2 0 0 1 10.7 6 6.4 6.4 0 1 0 16.5 13.2Z"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path strokeLinecap="round" d="M5 8h14M5 16h14" />
    </svg>
  );
}

function LangMenu() {
  const { lang, setLang, dictionary } = usePreferences();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = LANGS.find((item) => item.id === lang) ?? LANGS[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${dictionary.a11y.lang}: ${current.name}`}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold tracking-wide"
      >
        {current.label}
        <svg
          viewBox="0 0 24 24"
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={dictionary.a11y.lang}
          className="lang-menu absolute top-[calc(100%+0.45rem)] right-0 z-50 min-w-56 p-1"
        >
          {LANGS.map((item) => {
            const selected = lang === item.id;
            return (
              <li key={item.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLang(item.id);
                    setOpen(false);
                  }}
                  className={`lang-option flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-2 text-left text-sm ${
                    selected ? "chip-on" : ""
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`text-xs tracking-wide ${selected ? "" : "text-muted"}`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const { dictionary, theme, setTheme, plainWhatsapp } = usePreferences();
  const [open, setOpen] = useState(false);
  const nav = dictionary.nav;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "/album", label: nav.album },
    { href: "/gallery", label: nav.gallery },
    { href: "/products", label: nav.products },
    { href: "/contact", label: nav.contact },
    { href: "/order", label: nav.order },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-[max(0.65rem,env(safe-area-inset-top))] md:px-5">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:text-[#2a1410]"
      >
        {dictionary.a11y.skip}
      </a>
      <div
        className="mx-auto max-w-6xl rounded-[28px] border border-line shadow-[var(--shadow)] backdrop-blur-xl"
        style={{ background: "var(--header)" }}
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2 md:px-4">
          <Link
            href={pathname === "/" ? "/#top" : "/"}
            aria-label={dictionary.a11y.home}
            className="flex items-center gap-2"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral font-display text-xl text-[#2a1410] italic">
              D
            </span>
            <span className="font-display text-[1.7rem] leading-none italic">
              Dumpchik
            </span>
          </Link>

          <nav
            className="hidden items-center gap-x-3 whitespace-nowrap lg:flex xl:gap-x-5"
            aria-label={nav.menu}
          >
            {links.map((link) => {
              const current = link.href === pathname;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`text-sm ${current ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LangMenu />
            <button
              type="button"
              aria-pressed={theme === "dark"}
              aria-label={
                theme === "dark"
                  ? dictionary.a11y.themeToLight
                  : dictionary.a11y.themeToDark
              }
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line"
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
            <a
              href={plainWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary header-cta px-4 py-2.5"
            >
              {nav.cta}
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-label={open ? nav.close : nav.menu}
              onClick={() => setOpen((value) => !value)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduced ? undefined : { height: 0, opacity: 0 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="flex flex-col gap-4 px-4 pt-1 pb-4">
                {links.map((link) => {
                  const current = link.href === pathname;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={`text-lg ${current ? "text-ink" : ""}`}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <a
                  href={plainWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  onClick={() => setOpen(false)}
                >
                  {nav.cta}
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
