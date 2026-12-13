import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Josefin_Sans } from 'next/font/google';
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

const body = Josefin_Sans({
  weight: ['300', '400', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});
const serif = Cormorant_Garamond({
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
});

const shareImage = absoluteUrl(SITE.url, withBase(ASSETS.shareImage));
const siteHome = absoluteUrl(SITE.url, withBase(''));

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  icons: { icon: withBase(ASSETS.favicon), apple: withBase(ASSETS.appleIcon) },
  openGraph: {
    siteName: SITE.name,
    title: SITE.openGraph.title,
    description: SITE.openGraph.description,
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
  twitter: { card: 'summary_large_image', images: [shareImage] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: SITE.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={SITE.lang} className={`${body.variable} ${serif.variable}`}>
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
