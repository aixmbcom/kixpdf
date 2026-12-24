'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { locales, defaultLocale } from '@/lib/i18n/config';

// Root page handles client-side redirection based on browser language
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    try {
      // A language the user picked before (header/footer switcher) wins
      // over the browser language.
      const saved = localStorage.getItem('pdfcraft-language-preference');
      if (saved && (locales as readonly string[]).includes(saved)) {
        router.replace(`/${saved}/`);
        return;
      }
      // Get browser language
      const browserLang = navigator.language;
      // Traditional-Chinese regions go to zh-TW, not simplified zh
      const primaryLang = /^zh-(TW|HK|MO)/i.test(browserLang)
        ? 'zh-TW'
        : browserLang.split('-')[0];

      // Check if the language is supported
      if ((locales as readonly string[]).includes(primaryLang)) {
        router.replace(`/${primaryLang}/`);
      } else {
        router.replace(`/${defaultLocale}/`);
      }
    } catch (error) {
      // Fallback to default locale if anything goes wrong
      router.replace(`/${defaultLocale}/`);
    }
  }, [router]);

  // Render nothing while redirecting
  return null;
}
