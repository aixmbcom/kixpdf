import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { locales, type Locale } from '@/lib/i18n/config';
import { generateBaseMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const valid = locales.includes(locale as Locale) ? (locale as Locale) : 'en';
  const isZh = valid === 'zh' || valid === 'zh-TW';
  const isRo = valid === 'ro';
  return generateBaseMetadata({
    locale: valid,
    path: '/cookies',
    title: isZh ? 'Cookie 政策' : isRo ? 'Politica privind cookie-urile' : 'Cookie Policy',
    description: isZh
      ? 'KixPDF Cookie 政策：本站使用哪些本地存储与统计，以及如何控制它们。你的文件始终在浏览器本地处理。'
      : isRo
        ? 'Politica KixPDF privind cookie-urile: ce stocare locală și ce statistici folosește acest site și cum le poți controla. Fișierele tale sunt întotdeauna procesate local.'
        : 'KixPDF cookie policy: what local storage and analytics this site uses, and how to control them. Your files are always processed locally.',
  });
}

const CONTENT = {
  en: {
    heading: 'Cookie Policy',
    updated: 'Last updated: 2026-12-24',
    sections: [
      {
        heading: 'What we store on your device',
        body: 'KixPDF keeps a small amount of preference data in your browser (local storage), such as your language and theme choices and recent tool settings, so the site remembers how you left it. This data stays on your device and is not used to identify you.',
      },
      {
        heading: 'Analytics',
        body: 'We use Umami, a privacy-focused analytics tool, to count visits and see which tools are popular. It does not build advertising profiles and does not track you across other websites. Your documents are never part of analytics: files are processed locally and their contents are never sent anywhere.',
      },
      {
        heading: 'Advertising',
        body: 'Ads may be shown on some pages to keep the tools free. Advertising partners may set their own cookies to measure ad performance. You can block or delete these cookies in your browser settings without affecting the tools.',
      },
      {
        heading: 'Your controls',
        body: 'You can clear cookies and local storage at any time in your browser settings, or use private/incognito mode. Clearing site data resets preferences such as language and theme, but every tool keeps working.',
      },
    ],
  },
  zh: {
    heading: 'Cookie 政策',
    updated: '最后更新：2026-12-24',
    sections: [
      {
        heading: '我们在你的设备上存什么',
        body: 'KixPDF 会在浏览器本地存储少量偏好数据，例如语言、主题选择和最近使用的工具设置，让网站记住你的使用习惯。这些数据留在你的设备上，不用于识别你的身份。',
      },
      {
        heading: '访问统计',
        body: '我们使用注重隐私的统计工具 Umami 统计访问量、了解哪些工具更受欢迎。它不会建立广告画像，也不会跨网站追踪你。你的文档永远不在统计范围内：文件在本地处理，内容不会发送到任何地方。',
      },
      {
        heading: '广告',
        body: '部分页面可能展示广告，以维持工具免费。广告合作方可能设置自己的 Cookie 来衡量广告效果。你可以在浏览器设置中屏蔽或删除这些 Cookie，不影响工具使用。',
      },
      {
        heading: '你的控制权',
        body: '你可以随时在浏览器设置中清除 Cookie 和本地存储，或使用无痕模式。清除站点数据会重置语言、主题等偏好，但所有工具照常可用。',
      },
    ],
  },
  ro: {
    heading: 'Politica privind cookie-urile',
    updated: 'Ultima actualizare: 2026-12-24',
    sections: [
      {
        heading: 'Ce stocăm pe dispozitivul tău',
        body: 'KixPDF păstrează în browser o cantitate mică de date de preferințe (stocare locală), cum ar fi limba și tema alese și setările recente ale instrumentelor, pentru ca site-ul să își amintească cum l-ai lăsat. Aceste date rămân pe dispozitivul tău și nu sunt folosite pentru a te identifica.',
      },
      {
        heading: 'Statistici de vizitare',
        body: 'Folosim Umami, un instrument de analiză axat pe confidențialitate, pentru a număra vizitele și a vedea ce instrumente sunt populare. Nu creează profiluri publicitare și nu te urmărește pe alte site-uri. Documentele tale nu fac niciodată parte din statistici: fișierele sunt procesate local, iar conținutul lor nu este trimis nicăieri.',
      },
      {
        heading: 'Publicitate',
        body: 'Pe unele pagini pot fi afișate reclame pentru ca instrumentele să rămână gratuite. Partenerii de publicitate își pot seta propriile cookie-uri pentru a măsura performanța reclamelor. Poți bloca sau șterge aceste cookie-uri din setările browserului, fără a afecta instrumentele.',
      },
      {
        heading: 'Controlul tău',
        body: 'Poți șterge oricând cookie-urile și stocarea locală din setările browserului sau poți folosi modul privat/incognito. Ștergerea datelor site-ului resetează preferințe precum limba și tema, dar toate instrumentele continuă să funcționeze.',
      },
    ],
  },
} as const;

export default async function CookiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isZh = locale === 'zh' || locale === 'zh-TW';
  const isRo = locale === 'ro';
  const c = isZh ? CONTENT.zh : isRo ? CONTENT.ro : CONTENT.en;
  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--color-background))]">
      <Header locale={locale as Locale} />
      <main id="main-content" className="flex-1 pt-28 pb-20" tabIndex={-1}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight mb-3">{c.heading}</h1>
            <p className="text-sm text-[hsl(var(--color-muted-foreground))] mb-10">{c.updated}</p>
            {c.sections.map((s) => (
              <section key={s.heading} className="mb-8">
                <h2 className="text-xl font-bold mb-2">{s.heading}</h2>
                <p className="leading-relaxed text-[hsl(var(--color-foreground))]/90">{s.body}</p>
              </section>
            ))}
            <p className="leading-relaxed">
              <Link href={`/${locale}/privacy`} className="text-[hsl(var(--color-primary))] hover:underline">
                {isZh ? '隐私政策' : isRo ? 'Politica de confidențialitate' : 'Privacy Policy'}
              </Link>
              {' · '}
              <Link href={`/${locale}/terms`} className="text-[hsl(var(--color-primary))] hover:underline">
                {isZh ? '服务条款' : isRo ? 'Termeni și condiții' : 'Terms of Service'}
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer locale={locale as Locale} />
    </div>
  );
}
