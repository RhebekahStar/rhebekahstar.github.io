import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Sorts_Mill_Goudy, Ysabeau_Office } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/data/site";
import "./globals.css";
import "./holding.css";
import { PHONE_ICON } from "@/data/phone-icon";

/* Both typefaces are downloaded once, when the site is built, and then served
   from this site itself. A visitor's browser never asks another server for them.
   Sorts Mill Goudy is the voice: a revival of Goudy Old Style of 1915, warm and
   a little uneven. Ysabeau Office is for small plain words. */
const display = Sorts_Mill_Goudy({
  variable: "--font-display-face",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const text = Ysabeau_Office({
  variable: "--font-text-face",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

/* The tab icon is the lamp star, light or dark by the device: one SVG holding both forms (Daybreak for a light tab,
   Night for a dark one), and a 32 px pair for browsers that take a picture. The phone icon is one of three options
   drawn from the Night banner's constellation: PHONE_ICON in src/data/phone-icon.ts says which (option 1 since
   15 December 2026). The fermata that was the tab icon becomes the lab's mark. Each address carries the folder a
   build is served from, as a static export does not add it to icons. */
const ICON_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: site.ready ? { default: site.name, template: `%s | ${site.name}` } : site.organisation,
  description: site.ready ? site.tagline || site.name : site.holding.title,
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: `${ICON_BASE}/marks/lamp-star-light-or-dark.svg`, type: "image/svg+xml" },
      { url: `${ICON_BASE}/marks/lamp-star-daybreak-32.png`, sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: `${ICON_BASE}/marks/lamp-star-night-32.png`, sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: `${ICON_BASE}/apple-touch-icon-${PHONE_ICON}.png`, sizes: "180x180", type: "image/png" }],
  },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
};

/* The colour family, handed to the stylesheet as six values. */
const tone = {
  "--tone-primary": site.tone.primary,
  "--tone-deep": site.tone.deep,
  "--tone-mid": site.tone.mid,
  "--tone-tint": site.tone.tint,
  "--tone-on-dark": site.tone.onDark,
  "--tone-on-dark-soft": site.tone.onDarkSoft,
} as CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={site.language}
      className={`${display.variable} ${text.variable} antialiased`}
      style={tone}
      data-first={site.firstScheme}
      data-face={site.ready ? "site" : "holding"}
    >
      <body className="relative flex min-h-svh flex-col bg-ground text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-10 focus:bg-ground focus:px-3 focus:py-2"
        >
          {site.ui.skip}
        </a>
        {/* The holding page fills the screen by itself. The bookmark and the top row belong to the pages behind it. */}
        {site.ready ? (
          <>
            <div className="ribbon-rail" aria-hidden="true">
              <div className="frame">
                <span className="ribbon" />
              </div>
            </div>
            <SiteHeader />
          </>
        ) : null}
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
