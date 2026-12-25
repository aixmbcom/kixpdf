import type { Metadata } from 'next';

// Canonical homepage is /en/ (sitemap and internal links all point there).
// A true 301 / -> /en/ needs server/Cloudflare redirect config; until
// then this page canonicalizes to /en/, stays out of the index, and
// redirects immediately in the browser preserving query and hash.
export const metadata: Metadata = {
  alternates: { canonical: 'https://pdf.kixtools.com/en/' },
  robots: { index: false, follow: true },
  other: { refresh: '0; url=/en/' },
};

export default function RootPage() {
  return (
    <p>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "window.location.replace('/en/' + window.location.search + window.location.hash);",
        }}
      />
      <a href="/en/">KixPDF — Free PDF Tools Online</a>
    </p>
  );
}
