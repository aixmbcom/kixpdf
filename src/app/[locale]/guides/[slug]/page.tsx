import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';
import { GUIDE_LOCALES, getGuide, guides, isGuideLocale, type GuideLocale } from '@/config/guides';
import { getToolContent } from '@/config/tool-content';
import type { Locale } from '@/lib/i18n/config';

export function generateStaticParams() {
  return GUIDE_LOCALES.flatMap((locale) => guides.map((guide) => ({ locale, slug: guide.slug })));
}

const COPY = {
  en: { guides: 'Guides', updated: 'Updated', relatedTools: 'Use the free tools', moreGuides: 'More guides', faq: 'Frequently asked questions' },
  zh: { guides: '指南', updated: '更新于', relatedTools: '使用免费工具', moreGuides: '更多指南', faq: '常见问题' },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const valid: GuideLocale = isGuideLocale(locale) ? locale : 'en';
  const guide = getGuide(slug);
  if (!guide) return {};
  const c = guide.content[valid];
  const canonical = `${siteConfig.url}/${valid}/guides/${slug}/`;
  return {
    title: `${c.title} | KixPDF`,
    description: c.description,
    alternates: {
      canonical,
      languages: {
        en: `${siteConfig.url}/en/guides/${slug}/`,
        zh: `${siteConfig.url}/zh/guides/${slug}/`,
        'x-default': `${siteConfig.url}/en/guides/${slug}/`,
      },
    },
    openGraph: {
      type: 'article',
      url: canonical,
      title: `${c.title} | KixPDF`,
      description: c.description,
      siteName: siteConfig.name,
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      images: [{ url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630, alt: 'KixPDF' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${c.title} | KixPDF`,
      description: c.description,
      images: [`${siteConfig.url}${siteConfig.ogImage}`],
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isGuideLocale(locale)) notFound();
  const guide = getGuide(slug);
  if (!guide) notFound();
  setRequestLocale(locale);
  const c = guide.content[locale];
  const copy = COPY[locale];
  const url = `${siteConfig.url}/${locale}/guides/${slug}/`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: c.title,
        description: c.description,
        inLanguage: locale,
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'KixPDF by AI星码', url: 'https://aixmb.com/' },
        publisher: { '@id': 'https://pdf.kixtools.com/#organization' },
        image: `${siteConfig.url}${siteConfig.ogImage}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'KixPDF', item: `${siteConfig.url}/${locale}/` },
          { '@type': 'ListItem', position: 2, name: copy.guides, item: `${siteConfig.url}/${locale}/guides/` },
          { '@type': 'ListItem', position: 3, name: c.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: c.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--color-background))]">
      <Header locale={locale as Locale} />
      <main id="main-content" className="flex-1 pt-28 pb-20" tabIndex={-1}>
        <div className="container mx-auto px-4">
          <article className="max-w-3xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-[hsl(var(--color-muted-foreground))] mb-6">
              <Link href={`/${locale}`} className="hover:underline">KixPDF</Link>
              {' / '}
              <Link href={`/${locale}/guides`} className="hover:underline">{copy.guides}</Link>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">{c.title}</h1>
            <p className="text-sm text-[hsl(var(--color-muted-foreground))] mb-8">
              {copy.updated} {guide.dateModified}
            </p>
            <p className="text-lg leading-relaxed mb-10">{c.intro}</p>

            {c.sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="leading-relaxed mb-4 text-[hsl(var(--color-foreground))]/90">{p}</p>
                ))}
                {section.list && (
                  <ol className="list-decimal pl-6 space-y-2 leading-relaxed">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                )}
              </section>
            ))}

            <section className="mb-10 rounded-2xl border border-[hsl(var(--color-border))] bg-[hsl(var(--color-card))] p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4">{copy.relatedTools}</h2>
              <ul className="space-y-3">
                {guide.relatedTools.map((toolSlug) => {
                  const tool = getToolContent(locale as Locale, toolSlug);
                  return (
                    <li key={toolSlug}>
                      <Link
                        href={`/${locale}/tools/${toolSlug}`}
                        className="font-medium text-[hsl(var(--color-primary))] hover:underline"
                      >
                        {tool?.title ?? toolSlug}
                      </Link>
                      {tool?.metaDescription && (
                        <span className="block text-sm text-[hsl(var(--color-muted-foreground))] mt-0.5">
                          {tool.metaDescription}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4">{copy.faq}</h2>
              {c.faqs.map((f) => (
                <div key={f.question} className="mb-5">
                  <h3 className="font-semibold mb-1">{f.question}</h3>
                  <p className="leading-relaxed text-[hsl(var(--color-foreground))]/90">{f.answer}</p>
                </div>
              ))}
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4">{copy.moreGuides}</h2>
              <ul className="space-y-2">
                {guides
                  .filter((g) => g.slug !== slug)
                  .map((g) => (
                    <li key={g.slug}>
                      <Link href={`/${locale}/guides/${g.slug}`} className="text-[hsl(var(--color-primary))] hover:underline">
                        {g.content[locale].title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          </article>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </main>
      <Footer locale={locale as Locale} />
    </div>
  );
}
