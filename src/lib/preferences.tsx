"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { COVERS, type CoverId } from "@/lib/covers";
import { dictionaries, isLang, type Lang } from "@/lib/dictionary";
import { LANG_KEY, THEME_KEY } from "@/lib/storage";
import { whatsappHref } from "@/lib/whatsapp";

type Theme = "light" | "dark";

const LANG_EVENT = "dumpchik-lang-change";
const THEME_EVENT = "dumpchik-theme-change";

function subscribe(eventName: string) {
  return (callback: () => void) => {
    window.addEventListener(eventName, callback);
    window.addEventListener("storage", callback);
    return () => {
      window.removeEventListener(eventName, callback);
      window.removeEventListener("storage", callback);
    };
  };
}

const subscribeLang = subscribe(LANG_EVENT);
const subscribeTheme = subscribe(THEME_EVENT);

function readLang(): Lang {
  const value = localStorage.getItem(LANG_KEY);
  return isLang(value) ? value : "az";
}

function readTheme(): Theme {
  return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
}

function writeLang(lang: Lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new Event(LANG_EVENT));
}

function writeTheme(theme: Theme) {
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#16090E" : "#FFF3EA");
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

type Preferences = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  dictionary: (typeof dictionaries)[Lang];
  cover: (typeof COVERS)[number];
  setCoverId: (id: CoverId) => void;
  title: string;
  setTitle: (title: string) => void;
  spine: string;
  setSpine: (spine: string) => void;
  coverImage: string | null;
  setCoverImage: (image: string | null) => void;
  plainWhatsapp: string;
  studioWhatsapp: string;
};

const PreferencesContext = createContext<Preferences | null>(null);

function studioMessage(
  templateWithTitle: string,
  templateWithoutTitle: string,
  spineLine: string,
  photoLine: string,
  coverName: string,
  title: string,
  spine: string,
  photo: string,
) {
  const trimmed = title.trim();
  const base = trimmed
    ? templateWithTitle.replaceAll("{cover}", coverName).replaceAll("{title}", trimmed)
    : templateWithoutTitle.replaceAll("{cover}", coverName);
  return [
    base,
    spineLine.replaceAll("{spine}", spine),
    photoLine.replaceAll("{photo}", photo),
  ].join("\n");
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "az" as const);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as const);
  const [coverId, setCoverId] = useState<CoverId>("coral");
  const [title, setTitle] = useState("");
  const [spine, setSpine] = useState("");
  const [coverImage, setCoverImage] = useState<string | null>(null);

  const value = useMemo<Preferences>(() => {
    const dictionary = dictionaries[lang];
    const cover = COVERS.find((item) => item.id === coverId) ?? COVERS[0];
    const coverName = cover.names[lang];
    return {
      lang,
      setLang: writeLang,
      theme,
      setTheme: writeTheme,
      dictionary,
      cover,
      setCoverId,
      title,
      setTitle,
      spine,
      setSpine,
      coverImage,
      setCoverImage,
      plainWhatsapp: whatsappHref(dictionary.whatsapp.plain),
      studioWhatsapp: whatsappHref(
        studioMessage(
          dictionary.whatsapp.withTitle,
          dictionary.whatsapp.noTitle,
          dictionary.whatsapp.spineLine,
          dictionary.whatsapp.photoLine,
          coverName,
          title,
          spine.trim() || dictionary.whatsapp.spineMissing,
          coverImage ? dictionary.whatsapp.photoReady : dictionary.whatsapp.photoMissing,
        ),
      ),
    };
  }, [lang, theme, coverId, title, spine, coverImage]);

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return value;
}
