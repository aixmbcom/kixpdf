'use client';

import { useEffect } from 'react';

// Canonical homepage is /en/. The server (.htaccess) 301s / -> /en/;
// this client fallback covers hosts where that rule does not run,
// preserving query string and hash.
export default function RootPage() {
  useEffect(() => {
    window.location.replace(`/en/${window.location.search}${window.location.hash}`);
  }, []);

  return (
    <p>
      <a href="/en/">KixPDF — Free PDF Tools Online</a>
    </p>
  );
}
