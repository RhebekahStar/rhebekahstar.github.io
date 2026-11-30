import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Sorts_Mill_Goudy, Ysabeau_Office } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/data/site";
import "./globals.css";
import "./holding.css";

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

/* The tab icon is a fermata, the sign for "hold", drawn from the page's own
   colours and written into the page itself, so it is not a file to fetch. */
const mark =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
  `<rect width="32" height="32" rx="3" fill="${site.tone.deep}"/>` +
  `<path d="M4 23C4 13.6 9.2 7 16 7s12 6.6 12 16h-2.2C25.8 15.6 21.6 10.6 16 10.6S6.2 15.6 6.2 23z" fill="${site.tone.onDark}"/>` +
  `<circle cx="16" cy="21" r="2.6" fill="${site.tone.onDark}"/></svg>`;

export const metadata: Metadata = {
  title: site.ready ? { default: site.name, template: `%s | ${site.name}` } : site.organisation,
  description: site.ready ? site.tagline || site.name : site.holding.title,
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: [{ url: `data:image/svg+xml,${encodeURIComponent(mark)}`, type: "image/svg+xml" }] },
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
