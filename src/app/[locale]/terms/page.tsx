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
    path: '/terms',
    title: isZh ? '服务条款' : isRo ? 'Termeni și condiții' : 'Terms of Service',
    description: isZh
      ? 'KixPDF 服务条款：免费在线 PDF 工具的使用规则。文件在浏览器本地处理，不上传服务器。'
      : isRo
        ? 'Termenii și condițiile KixPDF: regulile de utilizare a instrumentelor PDF gratuite online. Fișierele sunt procesate local, în browserul tău, și nu sunt încărcate pe server.'
        : 'KixPDF terms of service: rules for using the free online PDF tools. Files are processed locally in your browser and never uploaded.',
  });
}

const CONTENT = {
  en: {
    heading: 'Terms of Service',
    updated: 'Last updated: 2026-12-24',
    sections: [
      {
        heading: 'The service',
        body: 'KixPDF (pdf.kixtools.com) provides free PDF tools that run entirely in your web browser. Files you open with the tools are processed on your own device and are not uploaded to our servers. No account is required.',
      },
      {
        heading: 'Your files and responsibilities',
        body: 'You keep all rights to the files you process. You are responsible for having the right to use and modify the documents you open, and for keeping your own backups: because processing is local, we cannot recover a file for you if your device loses it.',
      },
      {
        heading: 'Acceptable use',
        body: 'Do not use the tools to process material you have no right to handle, to create fraudulent documents, or to interfere with the operation of the site. We may limit access that abuses the service or attempts to disrupt it for others.',
      },
      {
        heading: 'No warranty',
        body: 'The tools are provided free of charge, "as is", without warranties of any kind. Always check the output before relying on it — especially for legal, financial or official documents — and keep the original file.',
      },
      {
        heading: 'Limitation of liability',
        body: 'To the maximum extent permitted by law, KixPDF and its operator are not liable for any loss or damage arising from the use of the tools or from reliance on their output.',
      },
      {
        heading: 'Changes and contact',
        body: 'These terms may be updated as the tools evolve; the date above shows the latest revision. Questions about these terms can be sent via the contact page.',
      },
    ],
  },
  zh: {
    heading: '服务条款',
    updated: '最后更新：2026-12-24',
    sections: [
      {
        heading: '服务说明',
        body: 'KixPDF（pdf.kixtools.com）提供完全在浏览器中运行的免费 PDF 工具。你用工具打开的文件在你自己的设备上处理，不会上传到我们的服务器，也无需注册账号。',
      },
      {
        heading: '你的文件与责任',
        body: '你处理的文件权利归你所有。你有责任确保自己有权使用和修改所打开的文档，并自行备份：由于处理在本地完成，设备上文件丢失后我们无法帮你恢复。',
      },
      {
        heading: '合理使用',
        body: '不得使用本工具处理你无权处理的内容、制作虚假文件，或干扰网站的正常运行。对于滥用服务、试图影响他人使用的访问，我们可能加以限制。',
      },
      {
        heading: '无担保声明',
        body: '本工具免费提供，按「现状」交付，不作任何形式的担保。在依赖处理结果之前请务必检查输出文件——尤其是法律、财务或官方文件——并保留原件。',
      },
      {
        heading: '责任限制',
        body: '在法律允许的最大范围内，KixPDF 及其运营者不对因使用本工具或依赖其输出而产生的任何损失或损害承担责任。',
      },
      {
        heading: '条款变更与联系',
        body: '随着工具更新，本条款可能修订，上方日期为最近一次修订时间。关于本条款的问题可通过联系页面发送。',
      },
    ],
  },
  ro: {
    heading: 'Termeni și condiții',
    updated: 'Ultima actualizare: 2026-12-24',
    sections: [
      {
        heading: 'Serviciul',
        body: 'KixPDF (pdf.kixtools.com) oferă instrumente PDF gratuite care rulează integral în browserul tău. Fișierele pe care le deschizi cu aceste instrumente sunt procesate pe dispozitivul tău și nu sunt încărcate pe serverele noastre. Nu este necesar un cont.',
      },
      {
        heading: 'Fișierele și responsabilitățile tale',
        body: 'Îți păstrezi toate drepturile asupra fișierelor pe care le procesezi. Ești responsabil să ai dreptul de a folosi și modifica documentele pe care le deschizi și să îți păstrezi propriile copii de siguranță: deoarece procesarea este locală, nu îți putem recupera un fișier pierdut de pe dispozitiv.',
      },
      {
        heading: 'Utilizare acceptabilă',
        body: 'Nu folosi instrumentele pentru a procesa materiale pe care nu ai dreptul să le prelucrezi, pentru a crea documente false sau pentru a perturba funcționarea site-ului. Putem limita accesul care abuzează de serviciu sau încearcă să îl perturbe pentru alți utilizatori.',
      },
      {
        heading: 'Fără garanție',
        body: 'Instrumentele sunt oferite gratuit, „ca atare”, fără garanții de niciun fel. Verifică întotdeauna rezultatul înainte de a te baza pe el — mai ales pentru documente juridice, financiare sau oficiale — și păstrează fișierul original.',
      },
      {
        heading: 'Limitarea răspunderii',
        body: 'În măsura maximă permisă de lege, KixPDF și operatorul său nu răspund pentru pierderile sau daunele rezultate din utilizarea instrumentelor sau din încrederea acordată rezultatelor acestora.',
      },
      {
        heading: 'Modificări și contact',
        body: 'Acești termeni pot fi actualizați pe măsură ce instrumentele evoluează; data de mai sus arată cea mai recentă revizuire. Întrebările despre acești termeni pot fi trimise prin pagina de contact.',
      },
    ],
  },
} as const;

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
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
              <Link href={`/${locale}/contact`} className="text-[hsl(var(--color-primary))] hover:underline">
                {isZh ? '联系我们' : isRo ? 'Contact' : 'Contact'}
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer locale={locale as Locale} />
    </div>
  );
}
