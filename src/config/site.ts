/**
 * Site configuration
 */
export const siteConfig = {
  name: 'KixPDF',
  description: 'Free PDF tools online — merge, split, compress, convert and edit PDF files in your browser. No upload, no sign-up, files never leave your device.',
  url: 'https://pdf.kixtools.com',
  ogImage: '/images/og-image.png',
  links: {
    github: 'https://github.com/aixmbcom/kixpdf',
    blog: 'https://aixmb.com',
  },
  creator: 'KixPDF by AI星码',
  keywords: [
    'free PDF tools',
    'merge PDF online',
    'compress PDF',
    'split PDF',
    'PDF to Word',
    'Word to PDF',
    'JPG to PDF',
    'PDF editor online',
    'convert PDF',
    'sign PDF online',
    'PDF tools no upload',
    'KixPDF',
  ],
  // SEO-related settings
  seo: {
    titleTemplate: '%s | KixPDF',
    defaultTitle: 'Free PDF Tools Online — Merge, Compress, Convert PDF | KixPDF',
    locale: 'en_US',
  },
};

/**
 * Navigation configuration
 */
export const navConfig = {
  mainNav: [
    { title: 'Home', href: '/' },
    { title: 'Tools', href: '/tools' },
    { title: 'About', href: '/about' },
    { title: 'FAQ', href: '/faq' },
  ],
  footerNav: [
    { title: 'Privacy', href: '/privacy' },
    { title: 'Contact', href: '/contact' },
  ],
};
