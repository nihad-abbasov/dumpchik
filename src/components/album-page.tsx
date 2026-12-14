"use client";

import { useReducedMotion } from "framer-motion";
import { useId, useRef, useState, type MouseEvent } from "react";
import { AlbumCover } from "@/components/album-cover";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { COVERS } from "@/lib/covers";
import { usePreferences } from "@/lib/preferences";

function readCoverImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 900;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error("canvas"));
        return;
      }
      context.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.86));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}

export function AlbumPage() {
  const {
    dictionary,
    lang,
    cover,
    setCoverId,
    title,
    setTitle,
    spine,
    setSpine,
    coverImage,
    setCoverImage,
    studioWhatsapp,
  } = usePreferences();
  const reduced = useReducedMotion();
  const page = dictionary.studio;
  const styles = dictionary.styles;
  const titleId = useId();
  const spineId = useId();
  const fileId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [tilt, setTilt] = useState({ x: 10, y: -46 });
  const [imageError, setImageError] = useState(false);

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: 10 - py * 6, y: -46 + px * 8 });
  }

  async function onFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) {
      setImageError(Boolean(file));
      return;
    }
    try {
      setCoverImage(await readCoverImage(file));
      setImageError(false);
    } catch {
      setImageError(true);
    }
  }

  return (
    <div id="top">
      <SiteHeader />
      <main id="content" tabIndex={-1} className="px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <div
              className="grid min-h-[460px] place-items-center"
              onMouseMove={onMove}
              onMouseLeave={() => setTilt({ x: 10, y: -46 })}
            >
              <AlbumCover
                color={cover.hex}
                ink={cover.ink}
                label={title.trim() || styles.placeholder}
                muted={!title.trim()}
                size="lg"
                showSpine
                spine={spine}
                image={coverImage}
                tilt={reduced ? { x: 10, y: -46 } : tilt}
              />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="text-xs font-semibold tracking-[0.2em] text-coral-deep uppercase">
              {page.eyebrow}
            </p>
            <h1 className="mt-4 max-w-xl font-display text-5xl leading-[0.95] font-medium tracking-[-0.03em] text-balance md:text-6xl">
              {page.titleBefore}
              <em className="text-coral-deep italic">{page.titleAccent}</em>
              {page.titleAfter}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">{page.body}</p>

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

              <label htmlFor={titleId} className="mt-6 block text-sm font-semibold">
                {styles.titleLabel}
              </label>
              <input
                id={titleId}
                className="field mt-2"
                value={title}
                maxLength={48}
                autoComplete="off"
                placeholder={styles.placeholder}
                onChange={(event) => setTitle(event.target.value)}
              />

              <label htmlFor={spineId} className="mt-5 block text-sm font-semibold">
                {page.spineLabel}
              </label>
              <input
                id={spineId}
                className="field mt-2"
                value={spine}
                maxLength={24}
                autoComplete="off"
                placeholder={page.spinePlaceholder}
                onChange={(event) => setSpine(event.target.value)}
              />

              <div className="mt-5">
                <p className="text-sm font-semibold">{page.imageLabel}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <input
                    id={fileId}
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => {
                      void onFile(event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-ghost px-4 py-2.5"
                    onClick={() => fileRef.current?.click()}
                  >
                    {coverImage ? page.imageChange : page.imageButton}
                  </button>
                  {coverImage ? (
                    <button
                      type="button"
                      className="text-sm font-semibold text-muted"
                      onClick={() => {
                        setCoverImage(null);
                        setImageError(false);
                      }}
                    >
                      {page.imageRemove}
                    </button>
                  ) : null}
                </div>
                <p className="mt-3 text-sm text-muted">{imageError ? page.imageError : page.imageHint}</p>
              </div>

              <button type="submit" className="btn btn-primary mt-6">
                <WhatsAppIcon />
                {styles.cta}
              </button>
            </form>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
