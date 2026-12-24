import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { generateBaseMetadata } from '@/lib/seo';
import { locales, type Locale } from '@/lib/i18n/config';
import { TOOL_CATEGORIES, type ToolCategory } from '@/types/tool';
import CategoryPageClient from './CategoryPageClient';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return locales.flatMap((locale) =>
        TOOL_CATEGORIES.map((category) => ({
            locale,
            category,
        }))
    );
}

const CATEGORY_KEYS: Record<string, string> = {
    'edit-annotate': 'editAnnotate',
    'convert-to-pdf': 'convertToPdf',
    'convert-from-pdf': 'convertFromPdf',
    'organize-manage': 'organizeManage',
    'optimize-repair': 'optimizeRepair',
    'secure-pdf': 'securePdf',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string; category: string }> }): Promise<Metadata> {
    const { locale, category } = await params;
    const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : 'en';
    const key = CATEGORY_KEYS[category];
    const t = await getTranslations({ locale: validLocale });
    const name = key ? t(`home.categories.${key}`) : category;
    const blurb = key ? t(`home.categoriesDescription.${key}`) : '';

    // Full metadata (canonical + hreflang + OG). Previously this page only
    // set title/description, so it inherited the root canonical pointing at
    // the homepage and could not be indexed as its own page.
    return generateBaseMetadata({
        locale: validLocale,
        path: `/tools/category/${category}`,
        title: validLocale === 'zh' ? `${name} PDF 工具` : `${name} PDF Tools Online Free`,
        description: blurb
            ? `${blurb}. ${validLocale === 'zh' ? '免费在线使用，不上传文件，免注册。' : 'Free online, no upload, no sign-up — files stay in your browser.'}`
            : `Free online ${name} PDF tools. No upload, no sign-up.`,
    });
}

export default async function CategoryPage({ params }: { params: Promise<{ locale: string; category: string }> }) {
    const { locale, category } = await params;

    // Validate category
    if (!TOOL_CATEGORIES.includes(category as ToolCategory)) {
        notFound();
    }

    // Enable static rendering
    setRequestLocale(locale);

    // Get localized content for tools
    const { tools } = await import('@/config/tools');
    const { getToolContent } = await import('@/config/tool-content');

    const localizedToolContent = tools.reduce((acc, tool) => {
        const content = getToolContent(locale as Locale, tool.id);
        if (content) {
            acc[tool.id] = {
                title: content.title,
                description: content.metaDescription
            };
        }
        return acc;
    }, {} as Record<string, { title: string; description: string }>);

    return (
        <CategoryPageClient
            locale={locale as Locale}
            category={category as ToolCategory}
            localizedToolContent={localizedToolContent}
        />
    );
}
