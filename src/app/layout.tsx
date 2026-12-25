import type { Metadata } from 'next';
import '@/app/globals.css';

import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: 'Free PDF Tools Online — Merge, Compress, Convert PDF | KixPDF',
  description:
    'Merge, split, compress, convert and edit PDF files free online. 130+ tools run in your browser — no upload, no sign-up, files stay private.',
  alternates: { canonical: 'https://pdf.kixtools.com/' },
  openGraph: {
    title: 'Free PDF Tools Online — Merge, Compress, Convert PDF | KixPDF',
    description:
      'Merge, split, compress, convert and edit PDF files free online. 130+ tools run in your browser — no upload, no sign-up.',
    url: 'https://pdf.kixtools.com/',
    siteName: 'KixPDF',
    type: 'website',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'KixPDF' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free PDF Tools Online — Merge, Compress, Convert PDF | KixPDF',
    description:
      'Merge, split, compress, convert and edit PDF files free online — no upload, no sign-up.',
    images: ['/images/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
};

// Root layout - provides the basic HTML structure
// The actual layout with i18n is in [locale]/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#0a2e7a" />
        <meta name="baidu-site-verification" content="codeva-Npu6pxIVUn" />
        <style dangerouslySetInnerHTML={{ __html: 'html{scrollbar-gutter:stable}' }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
        <script
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/coi-serviceworker.js?v=20261225d`}
          data-coi="true"
          async
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://pdf.kixtools.com/#website',
                  name: 'KixPDF',
                  alternateName: 'KixPDF Free PDF Tools',
                  url: 'https://pdf.kixtools.com/',
                  description: 'Free PDF tools online — merge, split, compress, convert and edit PDF files in your browser. No upload, no sign-up.',
                  inLanguage: ['en', 'zh', 'es', 'pt', 'de', 'fr', 'ja', 'ko'],
                  publisher: { '@id': 'https://pdf.kixtools.com/#organization' },
                  dateModified: '2026-12-17',
                },
                {
                  '@type': 'Organization',
                  '@id': 'https://pdf.kixtools.com/#organization',
                  name: 'KixPDF by AI星码',
                  url: 'https://pdf.kixtools.com/',
                  logo: 'https://pdf.kixtools.com/icon-512.png',
                  email: 'aixmbpro@gmail.com',
                  sameAs: ['https://aixmb.com/', 'https://kixconvert.com/'],
                },
                {
                  '@type': 'SoftwareApplication',
                  name: 'KixPDF — Free PDF Tools Online',
                  url: 'https://pdf.kixtools.com/en',
                  applicationCategory: 'UtilitiesApplication',
                  operatingSystem: 'Any (web browser)',
                  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
                  dateModified: '2026-12-17',
                },
              ],
            }),
          }}
        />
        <script defer src="https://umami.aixmb.cn/script.js" data-website-id="88a52d9c-3013-4a9b-bd41-bfd724b71faa"></script>
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
