import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Cairo, Nunito } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Companion from "@/components/Companion";
import { site } from "@/data/site";
import "./globals.css";

/* Both typefaces are the community's own site's: Cairo for display, Nunito for
   text. They are downloaded once, when the site is built, and then served from
   this site itself. A visitor's browser never asks another server for them. */
const display = Cairo({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const text = Nunito({
  variable: "--font-text-face",
  subsets: ["latin"],
  display: "swap",
});

/* The tab icon is the community's own mark, as its own site serves it, scaled
   down and kept in this site (public/assets/brand/). */
const mark = "/assets/brand/entheo-community-mark-192.png";

/* The share card: public/social-card.jpg, 1200 by 630, drawn from the community's own mark, name and colours. */
const card = {
  url: "/social-card.jpg",
  width: 1200,
  height: 630,
  alt: "Entheo Community's mark, twelve green petals around a six-pointed star inside a red ring, beside the words 'Entheo Community', 'A home on GitHub' and 'Its own home: entheo.community', on a pale mint ground.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://entheocommunity.github.io"),
  openGraph: {
    type: "website",
    siteName: site.organisation,
    title: site.ready ? site.name : site.holding.title,
    description: site.ready ? site.tagline || site.name : site.holding.description,
    url: "/",
    images: [card],
  },
  twitter: { card: "summary_large_image", images: [{ url: card.url, alt: card.alt }] },
  title: site.ready ? { default: site.name, template: `%s | ${site.name}` } : site.organisation,
  description: site.ready ? site.tagline || site.name : site.holding.description,
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: [{ url: mark, type: "image/png", sizes: "192x192" }], apple: [{ url: mark, sizes: "192x192" }] },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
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
    <html lang={site.language} className={`${display.variable} ${text.variable} antialiased`} style={tone}>
      <body className="relative flex min-h-svh flex-col bg-ground text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-10 focus:bg-ground focus:px-3 focus:py-2"
        >
          {site.ui.skip}
        </a>
        <div className="ribbon-rail" aria-hidden="true">
          <div className="frame">
            <span className="ribbon" />
          </div>
        </div>
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <Companion />
      </body>
    </html>
  );
}
