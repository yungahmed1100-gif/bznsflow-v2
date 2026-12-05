import React from 'react';
import { Links, Scripts, ScrollRestoration, useLocation } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { Seo } from './components/ui/Seo';
import { routeSeo } from './lib/route-seo';
import { documentScripts } from './document-scripts';
import './index.css';
// The headline weight of each language, preloaded: the largest text on most
// pages is the h1, so it is usually the LCP element. Same hashed files as fonts.css.
import arabicHeadingFont from './assets/fonts/ibm-plex-sans-arabic-arabic-700.woff2?url';
import latinHeadingFont from './assets/fonts/poppins-latin-800.woff2?url';

export function Layout({ children }) {
  const { pathname } = useLocation();
  const seo = routeSeo(pathname);
  return (
    <html lang={seo.lang} dir={seo.lang === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta name="author" content="Ahmed Darwish — BznsFlow" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BznsFlow" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="BznsFlow — Qualified inquiries on WhatsApp and Instagram, in Arabic and English"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@bznsflow" />

        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        <meta name="facebook-domain-verification" content="gp7mxwceshctr5x1y0hrrmukfa1q0j" />

        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={seo.lang === 'ar' ? arabicHeadingFont : latinHeadingFont}
          crossOrigin="anonymous"
        />
        <Seo {...seo} />
        <Links />
        {documentScripts.slice(0, 1).map((script, i) => (
          <script key={i} dangerouslySetInnerHTML={{ __html: script }} />
        ))}
      </head>
      <body>
        <div id="root">{children}</div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
export default RootLayout;
