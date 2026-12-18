import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { ASSETS, SITE } from '@/constants/content';
import { absoluteUrl, withBase } from '@/lib/url';

import '@/styles/base.css';
import '@/styles/themes.css';
import '@/styles/frame.css';
import '@/styles/hero.css';
import '@/styles/sections.css';
import '@/styles/fx.css';
import '@/styles/controls.css';
import '@/styles/reveal.css';
import '@/styles/responsive.css';

/**
 * Fonts load from Google Fonts in the browser (not at build time), so the GitHub Actions build
 * never depends on downloading fonts. Families are referenced in src/styles/base.css.
 */
const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Josefin+Sans:wght@300;400;600&display=swap';

const shareImage = absoluteUrl(SITE.url, withBase(ASSETS.shareImage));
const siteHome = absoluteUrl(SITE.url, withBase(''));

/**
 * No `description` anywhere on purpose: link previews then show only the image and the
 * og:title line ("Anubhav and Sanjana's wedding invitation"), with no extra text beneath.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  icons: { icon: withBase(ASSETS.favicon), apple: withBase(ASSETS.appleIcon) },
  openGraph: {
    siteName: SITE.name,
    title: SITE.openGraph.title,
    url: siteHome,
    type: SITE.openGraph.type,
    images: [
      {
        url: shareImage,
        width: SITE.openGraph.imageWidth,
        height: SITE.openGraph.imageHeight,
        alt: SITE.openGraph.imageAlt,
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: SITE.openGraph.title, images: [shareImage] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: SITE.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={SITE.lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body>
        {children}
        {/* Without JS the scroll-reveal classes would never be added, so show everything. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
