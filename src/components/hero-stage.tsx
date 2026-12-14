"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";
import { AlbumCover } from "@/components/album-cover";
import { usePreferences } from "@/lib/preferences";

const FLIGHTS = [
  { src: "/photos/caspian-sunset.jpg", x: -230, y: -24, r: -14, delay: 0 },
  { src: "/photos/lantern-market.jpg", x: 214, y: -118, r: 12, delay: 0.85 },
  { src: "/photos/mountain-road.jpg", x: -196, y: 156, r: 8, delay: 1.7 },
  { src: "/photos/old-city-dusk.jpg", x: 220, y: 132, r: -10, delay: 2.55 },
  { src: "/photos/gobustan-gold.jpg", x: -18, y: -196, r: 6, delay: 3.4 },
  { src: "/photos/window-breakfast.jpg", x: 28, y: 198, r: -7, delay: 4.25 },
];

function subscribeCompact(callback: () => void) {
  const media = window.matchMedia("(max-width: 700px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function readCompact() {
  return window.matchMedia("(max-width: 700px)").matches;
}

const STILL = [
  { left: "4%", top: "8%", r: -8 },
  { left: "70%", top: "6%", r: 7 },
  { left: "2%", top: "58%", r: 6 },
  { left: "72%", top: "60%", r: -6 },
  { left: "30%", top: "2%", r: -3 },
  { left: "36%", top: "68%", r: 4 },
];

function Polaroid({ src }: { src: string }) {
  return (
    <div className="w-[108px] rounded-[3px] bg-white p-1.5 pb-5 shadow-[0_16px_36px_rgba(50,16,8,0.28)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f3e6dc]">
        <Image
          src={src}
          alt=""
          fill
          sizes="120px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export function HeroStage() {
  const reduced = useReducedMotion();
  const { cover, title } = usePreferences();
  const compact = useSyncExternalStore(subscribeCompact, readCompact, () => false);

  const scale = compact ? 0.62 : 1;
  const label = title.trim() || "Dumpchik";

  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[560px] overflow-hidden sm:h-[540px] lg:h-[580px]">
      <div className="pointer-events-none absolute inset-x-[18%] bottom-[10%] h-10 rounded-full bg-black/20 blur-2xl" />
      {reduced
        ? FLIGHTS.map((flight, index) => (
            <div
              key={flight.src}
              className="absolute z-10"
              style={{
                left: STILL[index].left,
                top: STILL[index].top,
                transform: `rotate(${STILL[index].r}deg)`,
              }}
            >
              <Polaroid src={flight.src} />
            </div>
          ))
        : FLIGHTS.map((flight) => (
            <motion.div
              key={flight.src}
              className="absolute top-1/2 left-1/2 z-10"
              style={{ marginLeft: -54, marginTop: -78 }}
              initial={false}
              animate={{
                x: [flight.x * scale, flight.x * scale * 0.55, flight.x * scale * 0.12, 8],
                y: [flight.y * scale, flight.y * scale * 0.5, flight.y * scale * 0.08, 18],
                rotate: [flight.r, flight.r * 0.6, flight.r * 0.2, 2],
                scale: [0.84, 1, 0.7, 0.26],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 6.4,
                delay: flight.delay,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.14, 0.72, 1],
              }}
            >
              <Polaroid src={flight.src} />
            </motion.div>
          ))}
      <div className="absolute top-[52%] left-1/2 z-20 -translate-x-[42%] -translate-y-1/2">
        <motion.div
          animate={reduced ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <AlbumCover
            color={cover.hex}
            ink={cover.ink}
            label={label}
            size="lg"
          />
        </motion.div>
      </div>
    </div>
  );
}
