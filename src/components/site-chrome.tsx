"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons";
import { usePreferences } from "@/lib/preferences";

export function SiteChrome() {
  const reduced = useReducedMotion();
  const { dictionary, plainWhatsapp } = usePreferences();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-3">
      {showTop ? (
        <button
          type="button"
          className="pointer-events-auto grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-line bg-surface text-lg shadow-[var(--shadow)]"
          aria-label={dictionary.a11y.toTop}
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
        >
          ↑
        </button>
      ) : null}
      <a
        href={plainWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dictionary.nav.cta}
        className="pointer-events-auto grid h-14 w-14 place-items-center rounded-full bg-coral text-[#2a1410] shadow-[0_14px_30px_color-mix(in_srgb,var(--coral)_38%,transparent)]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
