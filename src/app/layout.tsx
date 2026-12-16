import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { PreferencesProvider } from "@/lib/preferences";
import { SiteChrome } from "@/components/site-chrome";
import { LANG_KEY, THEME_KEY } from "@/lib/storage";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const themeBoot = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t);var l=localStorage.getItem("${LANG_KEY}");if(l==="az"||l==="en"||l==="ru")document.documentElement.lang=l;}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Dumpchik — səyahət şəkilləri üçün albom",
  description:
    "Dumpchik səyahət şəkillərinizi bərk üzlü alboma yığır. Örtüyün rəngini və başlığı siz seçirsiniz.",
};

export const viewport: Viewport = {
  themeColor: "#FFF3EA",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="az"
      data-theme="light"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <PreferencesProvider>
          {children}
          <SiteChrome />
        </PreferencesProvider>
      </body>
    </html>
  );
}
