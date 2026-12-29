import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/config/site';
import { GUIDE_LOCALES, guidesByNewest, isGuideLocale, type GuideLocale } from '@/config/guides';
import type { Locale } from '@/lib/i18n/config';

export function generateStaticParams() {
  return GUIDE_LOCALES.map((locale) => ({ locale }));
}

const COPY = {
  en: {
    title: 'PDF Guides & How-Tos',
    description:
      'Practical PDF guides from KixPDF: merge, compress and convert PDFs without uploading your files. Step-by-step, free, no sign-up.',
    heading: 'PDF Guides',
    intro:
      'Step-by-step answers to the PDF jobs people search for most — written around the free, no-upload tools on this site. New guides are added regularly.',
    updated: 'Updated',
  },
  zh: {
    title: 'PDF 使用指南与教程',
    description:
      'KixPDF 实用指南：不上传文件合并、压缩、转换 PDF 的分步教程。免费、免注册，手机电脑都能用。',
    heading: 'PDF 指南',
    intro: '围绕大家最常搜的 PDF 问题写的分步教程，配合本站免费、不上传的工具使用。指南会定期更新。',
    updated: '更新于',
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const valid: GuideLocale = isGuideLocale(locale) ? locale : 'en';
  const copy = COPY[valid];
  const canonical = `${siteConfig.url}/${valid}/guides/`;
  return {
    title: `${copy.title} | KixPDF`,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        en: `${siteConfig.url}/en/guides/`,
        zh: `${siteConfig.url}/zh/guides/`,
        'x-default': `${siteConfig.url}/en/guides/`,
      },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      title: `${copy.title} | KixPDF`,
      description: copy.description,
      siteName: siteConfig.name,
      images: [{ url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630, alt: 'KixPDF' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${copy.title} | KixPDF`,
      description: copy.description,
      images: [`${siteConfig.url}${siteConfig.ogImage}`],
    },
  };
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isGuideLocale(locale)) notFound();
  setRequestLocale(locale);
  const copy = COPY[locale];

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: copy.title,
    itemListElement: guidesByNewest.map((guide, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: guide.content[locale].title,
      url: `${siteConfig.url}/${locale}/guides/${guide.slug}/`,
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--color-background))]">
      <Header locale={locale as Locale} />
      <main id="main-content" className="flex-1 pt-28 pb-20" tabIndex={-1}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{copy.heading}</h1>
            <p className="text-lg text-[hsl(var(--color-muted-foreground))] leading-relaxed mb-12">
              {copy.intro}
            </p>
            <div className="space-y-6">
              {guidesByNewest.map((guide) => {
                const c = guide.content[locale];
                return (
                  <article
                    key={guide.slug}
                    className="rounded-2xl border border-[hsl(var(--color-border))] bg-[hsl(var(--color-card))] p-6 md:p-8"
                  >
                    <p className="text-sm text-[hsl(var(--color-muted-foreground))] mb-2">
                      {copy.updated} {guide.dateModified}
                    </p>
                    <h2 className="text-2xl font-bold mb-3">
                      <Link href={`/${locale}/guides/${guide.slug}`} className="hover:underline">
                        {c.title}
                      </Link>
                    </h2>
                    <p className="text-[hsl(var(--color-muted-foreground))] leading-relaxed">{c.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
        />
      </main>
      <Footer locale={locale as Locale} />
    </div>
  );
}
