/**
 * Sitemap Generation
 * Generates sitemap.xml for all pages across all locales.
 *
 * URLs use a trailing slash to match each page's canonical URL exactly
 * (next.config.js sets trailingSlash: true), so crawlers are not sent
 * through a redirect for every entry.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */

import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { locales, type Locale } from '@/lib/i18n/config';
import { getAllTools } from '@/config/tools';
import { GUIDE_LOCALES, guides } from '@/config/guides';
import { TOOL_CATEGORIES } from '@/types/tool';

// Required for static export
export const dynamic = 'force-static';

/**
 * Date of the last site-wide content change. Update this (honestly) when
 * pages change; guide articles carry their own dateModified below.
 * 2026-12-24: guides section, terms/cookies pages, hero + category fixes.
 */
const LAST_MODIFIED = new Date('2026-12-24T00:00:00.000Z');

const PRIORITY = {
  home: 1.0,
  tools: 0.9,
  toolPage: 0.8,
  guide: 0.7,
  static: 0.6,
  legal: 0.3,
} as const;

/** Static pages that exist for every locale. Paths end with '/'. */
const STATIC_PAGES: {
  path: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
}[] = [
  { path: '/', priority: PRIORITY.home, changeFrequency: 'daily' },
  { path: '/tools/', priority: PRIORITY.tools, changeFrequency: 'weekly' },
  { path: '/studio/', priority: PRIORITY.static, changeFrequency: 'monthly' },
  { path: '/workflow/', priority: PRIORITY.static, changeFrequency: 'monthly' },
  { path: '/about/', priority: PRIORITY.static, changeFrequency: 'monthly' },
  { path: '/faq/', priority: PRIORITY.static, changeFrequency: 'monthly' },
  { path: '/privacy/', priority: PRIORITY.legal, changeFrequency: 'monthly' },
  { path: '/terms/', priority: PRIORITY.legal, changeFrequency: 'monthly' },
  { path: '/cookies/', priority: PRIORITY.legal, changeFrequency: 'monthly' },
  { path: '/contact/', priority: PRIORITY.static, changeFrequency: 'monthly' },
];

function generateLocaleEntries(locale: Locale): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of STATIC_PAGES) {
    entries.push({
      url: `${siteConfig.url}/${locale}${page.path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    });
  }

  for (const category of TOOL_CATEGORIES) {
    entries.push({
      url: `${siteConfig.url}/${locale}/tools/category/${category}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: PRIORITY.guide,
    });
  }

  for (const tool of getAllTools()) {
    entries.push({
      url: `${siteConfig.url}/${locale}/tools/${tool.slug}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: PRIORITY.toolPage,
    });
  }

  return entries;
}

/** Guides exist in English and Simplified Chinese only. */
function generateGuideEntries(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of GUIDE_LOCALES) {
    entries.push({
      url: `${siteConfig.url}/${locale}/guides/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: PRIORITY.guide,
    });
    for (const guide of guides) {
      entries.push({
        url: `${siteConfig.url}/${locale}/guides/${guide.slug}/`,
        lastModified: new Date(`${guide.dateModified}T00:00:00.000Z`),
        changeFrequency: 'monthly',
        priority: PRIORITY.guide,
      });
    }
  }
  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const allEntries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    allEntries.push(...generateLocaleEntries(locale));
  }
  allEntries.push(...generateGuideEntries());
  return allEntries;
}

/**
 * Get total number of URLs in sitemap
 * Useful for testing and validation
 */
export function getSitemapUrlCount(): number {
  const perLocale =
    STATIC_PAGES.length + TOOL_CATEGORIES.length + getAllTools().length;
  const guideCount = GUIDE_LOCALES.length * (1 + guides.length);
  return perLocale * locales.length + guideCount;
}
