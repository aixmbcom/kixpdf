/**
 * Guides (articles) registry.
 *
 * Guides are the regularly-updated content section of KixPDF. To publish a
 * new guide: add one entry below (English + Simplified Chinese), rebuild and
 * redeploy. The guides index, article pages and sitemap.xml entries are generated
 * from this list. public/llms.txt is a static file: add one line per new
 * guide there by hand.
 * Keep `dateModified` honest: only change it when the article really changes.
 */

export const GUIDE_LOCALES = ['en', 'zh'] as const;
export type GuideLocale = (typeof GUIDE_LOCALES)[number];

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface GuideContent {
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}

export interface Guide {
  slug: string;
  datePublished: string;
  dateModified: string;
  /** Tool slugs (src/config/tools.ts) this guide sends readers to. */
  relatedTools: string[];
  content: Record<GuideLocale, GuideContent>;
}

export const guides: Guide[] = [
  {
    slug: 'how-to-merge-pdf-files-without-uploading',
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    relatedTools: ['merge-pdf', 'alternate-merge', 'compress-pdf', 'organize-pdf'],
    content: {
      en: {
        title: 'How to Merge PDF Files Without Uploading Them',
        description:
          'Combine several PDFs into one file without sending them to a server. Step-by-step merge guide that works on phone and computer, free and with no sign-up.',
        intro:
          'Most online PDF mergers ask you to upload your files first. That is fine for a menu or a flyer, but not for contracts, ID scans, bank statements or medical records. KixPDF merges files inside your own browser tab instead: the PDFs are read from your device, combined locally, and saved back to your device. Nothing is uploaded, so there is no server copy to leak, expire or be scanned.',
        sections: [
          {
            heading: 'Merge PDFs in four steps',
            paragraphs: [
              'Open the Merge PDF tool and add the files you want to combine. You can drag them in or tap to browse; PDFs, images (JPG, PNG, WebP and more), Office documents and plain text can be mixed in one merge, up to 100 files and 500 MB in total.',
              'Drag the file cards into the order you want the pages to appear. This order is the final page order, so put the cover letter first and appendices last. Then press Merge and download the combined PDF. The whole job usually takes a few seconds, even on a phone.',
            ],
            list: [
              'Add files — drag and drop, or browse from your device.',
              'Reorder — drag cards so pages follow the sequence you need.',
              'Merge — processing happens locally in the browser tab.',
              'Download — save the single combined PDF; no watermark is added.',
            ],
          },
          {
            heading: 'Why "no upload" actually matters',
            paragraphs: [
              'When a site uploads your file, you are trusting its storage, its deletion policy and its security. Free upload-based tools have repeatedly been found keeping files longer than promised, and a breached server exposes every document that passed through it. Local processing removes that whole category of risk: if the file never leaves your device, there is nothing for anyone else to copy.',
              'It is also faster. Uploading a 50 MB scan over a slow connection can take minutes; reading the same file from local storage takes a moment. On hotel or airport Wi-Fi, local merging works the same as at home — and keeps working if the connection drops mid-job.',
            ],
          },
          {
            heading: 'Merging scanned front-and-back pages',
            paragraphs: [
              'If you scanned a double-sided document in two passes — all the front sides, then all the back sides — a normal merge puts every back page at the end. The Alternate Merge tool interleaves two PDFs page by page (front 1, back 1, front 2, back 2), which reconstructs the original order in one step. It is the fastest fix for a common scanning headache.',
            ],
          },
          {
            heading: 'After merging: shrink and tidy',
            paragraphs: [
              'A merged file made from scans can be large. Run it through Compress PDF before emailing — most mail providers cap attachments around 25 MB. If a page ended up in the wrong place, Organize PDF lets you drag pages into a new order, rotate sideways scans, or delete blank pages without starting the merge again.',
              'One limit to know: password-protected PDFs cannot be merged until they are unlocked. Use the Decrypt PDF tool with the correct password first, then merge the unlocked copy.',
            ],
          },
        ],
        faqs: [
          {
            question: 'Is it really free, with no watermark?',
            answer:
              'Yes. Merging is free, needs no account, and the downloaded PDF carries no watermark and no page limit beyond the 100-file / 500 MB practical cap.',
          },
          {
            question: 'Can I merge PDFs on my phone?',
            answer:
              'Yes. The merge tool runs in mobile browsers on Android and iPhone. Files are picked from your device storage and the result downloads like any other file.',
          },
          {
            question: 'Will the merged PDF lose quality?',
            answer:
              'No. Pages are copied into the new document rather than re-rendered, so text stays selectable and images keep their original resolution.',
          },
          {
            question: 'What if my PDFs are in different sizes?',
            answer:
              'Mixed page sizes are kept as they are — each page retains its own dimensions in the merged file, which is what you want for forms and receipts.',
          },
        ],
      },
      zh: {
        title: '如何合并 PDF 文件且不上传到服务器',
        description:
          '不把文件传到任何服务器，就能把多个 PDF 合并成一个。手机和电脑都能用的免费合并教程，免注册、无水印，合同和证件扫描件也能放心合并。',
        intro:
          '大多数在线 PDF 合并网站都要你先上传文件。合并菜单、传单无所谓，但合同、身份证扫描件、银行流水、体检报告就不一样了。KixPDF 的合并是在你自己的浏览器里完成的：文件从你的设备读入、在本地合并、再保存回你的设备，全程不上传，服务器上没有副本，也就不存在泄露、过期或被扫描的问题。',
        sections: [
          {
            heading: '四步完成合并',
            paragraphs: [
              '打开「合并 PDF」工具，添加要合并的文件。可以直接拖拽，也可以点击浏览选择；PDF、图片（JPG、PNG、WebP 等）、Office 文档和纯文本可以混在一起合并，最多 100 个文件、总大小 500MB。',
              '拖动文件卡片调整顺序，这个顺序就是合并后页面的顺序——把说明页放前面、附件放后面。点「合并」后下载即可，整个过程通常几秒钟，手机上也一样。',
            ],
            list: [
              '添加文件——拖拽或从设备中选择。',
              '调整顺序——拖动卡片排好页面次序。',
              '合并——在浏览器本地处理，不上传。',
              '下载——保存合并后的 PDF，无水印。',
            ],
          },
          {
            heading: '为什么「不上传」真的很重要',
            paragraphs: [
              '把文件上传到网站，等于信任它的存储、删除政策和安全性。免费上传类工具被曝出超期保存文件的例子并不少见，服务器一旦被攻破，经过它的文件全部暴露。本地处理直接消除了这一整类风险：文件不离开你的设备，别人就无从复制。',
              '而且更快。50MB 的扫描件在慢网速下上传要几分钟，从本地读取只要一瞬间。在酒店、机场的 Wi-Fi 下本地合并和在家一样快，处理中途断网也不受影响。',
            ],
          },
          {
            heading: '双面扫描件的正反页合并',
            paragraphs: [
              '如果双面文件是分两次扫的——先扫所有正面、再扫所有反面——普通合并会把反面全堆到最后。「交替合并」工具可以把两个 PDF 逐页交错（正1、反1、正2、反2），一步还原原始顺序，是解决这个常见扫描麻烦最快的方法。',
            ],
          },
          {
            heading: '合并之后：压缩与整理',
            paragraphs: [
              '扫描件合并出的文件往往很大，发邮件前先用「压缩 PDF」瘦身——多数邮箱附件上限在 25MB 左右。如果有页面顺序错了，用「整理 PDF」拖动页面重新排序、旋转横过来的扫描页、删掉空白页，不用重新合并。',
              '一个要注意的限制：加密的 PDF 要先解锁才能合并。用「解密 PDF」工具输入正确密码解锁后，再合并解锁后的副本。',
            ],
          },
        ],
        faqs: [
          {
            question: '真的免费吗？有水印吗？',
            answer: '真的免费，免注册，下载的 PDF 没有水印。除 100 个文件 / 500MB 的实际容量上限外，没有页数限制。',
          },
          {
            question: '手机上能合并 PDF 吗？',
            answer: '可以。安卓和 iPhone 的浏览器都能用，从手机存储里选文件，合并结果像普通文件一样下载保存。',
          },
          {
            question: '合并后画质会变差吗？',
            answer: '不会。页面是直接复制进新文档的，不是重新渲染，文字仍可选中复制，图片保持原始分辨率。',
          },
          {
            question: '几个 PDF 页面尺寸不一样怎么办？',
            answer: '不同尺寸会原样保留，每页保持自己的尺寸，表格、票据这类文件合并后不会被拉伸变形。',
          },
        ],
      },
    },
  },
  {
    slug: 'how-to-compress-pdf-for-email',
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    relatedTools: ['compress-pdf', 'split-pdf', 'pdf-to-jpg', 'remove-blank-pages'],
    content: {
      en: {
        title: 'How to Compress a PDF for Email (Under 25 MB)',
        description:
          'Your PDF is too large to attach? Compress it in your browser without uploading — how compression works, which quality level to pick, and what to do if it is still too big.',
        intro:
          'Email providers reject attachments over roughly 25 MB, and job portals, visa systems and school platforms often cap uploads at 5 MB or even 2 MB. A scanned contract or a photo-heavy report blows past those limits easily. Compressing the PDF in your browser — without uploading it anywhere — is the quickest way under the limit while keeping the document readable.',
        sections: [
          {
            heading: 'Compress in three steps',
            paragraphs: [
              'Open Compress PDF, add your file, and choose a quality level. Medium is the right default for email: text stays sharp and photos stay clear, while the file typically shrinks a lot. Download the result and check its size before attaching it.',
              'If the portal limit is strict (2–5 MB), try the stronger setting and zoom into the smallest text in the result. If names, numbers and signatures are still legible at 100% zoom, the file is good to send.',
            ],
            list: [
              'Add the PDF — it is processed locally, never uploaded.',
              'Pick quality — medium for email, stronger for strict portals.',
              'Download and verify — check size and zoom into fine print.',
            ],
          },
          {
            heading: 'What compression actually does',
            paragraphs: [
              'Most oversized PDFs are oversized because of images: a phone scan saved at full resolution can be several megabytes per page, far more detail than a screen or an A4 print needs. Compression re-encodes those images at a sensible resolution and packs the document structure efficiently, which is where the big savings come from.',
              'Text behaves differently. Real text (typed, not scanned) is already tiny and stays perfectly sharp after compression. That is why a 100-page text report compresses to almost nothing, while a 10-page scan needs real work — and why OCR-ing a scan first can make later compression far more effective.',
            ],
          },
          {
            heading: 'Still too big? Three more moves',
            paragraphs: [
              'First, remove blank pages — scanners love adding them, and each one carries a full-page image. Second, split the document and send only the pages the recipient asked for; a 40-page file often becomes a 6-page attachment. Third, if only one or two pages matter, export those pages as JPG images instead — a single page image is usually well under 1 MB.',
              'Avoid compressing the same file repeatedly. Each round re-encodes images again, so quality drops while size barely moves. Always go back to the original and compress once, harder.',
            ],
          },
          {
            heading: 'A note on privacy',
            paragraphs: [
              'The PDFs people most need to shrink — contracts, payslips, ID copies, medical bills — are exactly the ones that should not be uploaded to a random free site. Because KixPDF compresses locally in your browser, the original and the compressed copy never leave your device.',
            ],
          },
        ],
        faqs: [
          {
            question: 'How small will my PDF get?',
            answer:
              'It depends on the content. Image-heavy scans often shrink by half or more; text-only PDFs are already small and may barely change. Try medium quality first and compare.',
          },
          {
            question: 'Will compression blur my signature or stamp?',
            answer:
              'At medium quality, signatures and stamps normally stay clear. Always zoom in and check before sending anything official — and keep the uncompressed original for your records.',
          },
          {
            question: 'Can I compress a PDF on my phone before emailing it?',
            answer:
              'Yes, the tool runs in mobile browsers. Compress, download, then attach the smaller file from your downloads folder.',
          },
          {
            question: 'Is there a file-size limit for compressing?',
            answer:
              'Very large files are limited by your device memory rather than a paywall. If a huge scan struggles on a phone, try a computer or split the file first.',
          },
        ],
      },
      zh: {
        title: 'PDF 太大发不了邮件？压缩到 25MB 以内的方法',
        description:
          'PDF 超过邮箱附件上限怎么办？在浏览器本地压缩、不上传文件：压缩原理、档位怎么选、压完还是太大时的三个办法，一篇讲清。',
        intro:
          '邮箱附件上限大多在 25MB 左右，求职网站、签证系统、学校平台的上传限制更严，常见 5MB 甚至 2MB。一份扫描合同或带很多图片的报告很容易超限。在浏览器里本地压缩 PDF——不上传到任何服务器——是既快又能保证可读性的办法。',
        sections: [
          {
            heading: '三步完成压缩',
            paragraphs: [
              '打开「压缩 PDF」，添加文件，选择质量档位。发邮件默认选中等档就够了：文字清晰、图片不糊，体积通常能小很多。下载后先看一眼文件大小再添加附件。',
              '如果平台限制很严（2–5MB），可以试更强的档位，然后把结果放大到 100% 检查最小的字。姓名、数字、签名都还能看清，就可以发。',
            ],
            list: [
              '添加 PDF——本地处理，绝不上传。',
              '选档位——邮件用中等档，严格平台用更强档。',
              '下载核对——确认大小，放大检查小字。',
            ],
          },
          {
            heading: '压缩到底在压什么',
            paragraphs: [
              'PDF 体积大的主要原因是图片：手机扫描按原始分辨率保存，一页就好几 MB，远超屏幕查看和 A4 打印需要的清晰度。压缩会把图片重新编码到合理分辨率，并更紧凑地打包文档结构，大部分体积就是这样省下来的。',
              '文字则不同。真正的文字（打出来的、不是扫描的）本身就很小，压缩后依然锐利。所以 100 页的纯文字报告压完几乎不占空间，而 10 页扫描件需要认真压缩——这也是先给扫描件做 OCR、再压缩效果更好的原因。',
            ],
          },
          {
            heading: '压完还是太大？再试这三招',
            paragraphs: [
              '第一，删空白页——扫描仪特别爱多扫空白页，每页都带着一整张图片。第二，拆分文档，只发对方要的那几页，40 页的文件常常变成 6 页附件。第三，如果只有一两页重要，把这几页导出成 JPG 图片，单页图片通常不到 1MB。',
              '不要对同一个文件反复压缩。每一轮都会重新编码图片，画质越来越差、体积却几乎不动。要压得更狠，回到原文件一次压到位。',
            ],
          },
          {
            heading: '关于隐私',
            paragraphs: [
              '最需要压缩的 PDF——合同、工资单、证件复印件、医疗账单——恰恰是最不该上传到陌生免费网站的文件。KixPDF 在浏览器本地压缩，原文件和压缩后的副本都不会离开你的设备。',
            ],
          },
        ],
        faqs: [
          {
            question: '能压缩到多小？',
            answer: '看内容。图片多的扫描件常常能小一半以上；纯文字 PDF 本来就小，变化不大。先试中等档对比一下。',
          },
          {
            question: '签名和公章会被压糊吗？',
            answer: '中等档下签名和公章一般保持清晰。正式文件发送前务必放大检查，并保留未压缩的原件存档。',
          },
          {
            question: '手机上压缩完再发邮件可以吗？',
            answer: '可以，工具在手机浏览器里就能用。压缩下载后，从下载文件夹里选小文件作为附件即可。',
          },
          {
            question: '压缩有文件大小限制吗？',
            answer: '超大文件受设备内存限制，而不是付费墙。很大的扫描件在手机上吃力时，换电脑或先拆分再压缩。',
          },
        ],
      },
    },
  },
  {
    slug: 'how-to-convert-jpg-to-pdf-on-phone',
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    relatedTools: ['jpg-to-pdf', 'image-to-pdf', 'heic-to-pdf', 'compress-pdf'],
    content: {
      en: {
        title: 'How to Convert JPG to PDF on Your Phone',
        description:
          'Turn phone photos of documents into a single PDF without installing an app or uploading anything. Works on Android and iPhone, free, no watermark.',
        intro:
          'Schools, employers and government portals keep asking for "a PDF", while everything on your phone is a JPG photo. You do not need to install a scanner app or upload your ID photo to a converter site: your phone browser can turn JPGs into a tidy multi-page PDF locally, in about a minute.',
        sections: [
          {
            heading: 'Convert photos to PDF in four steps',
            paragraphs: [
              'Open JPG to PDF in your phone browser and tap to select the photos. Pick them in page order if you can; if not, drag them into order afterwards. Each photo becomes one page of the PDF.',
              'Choose a page size — A4 suits most document submissions — and convert. Download the PDF, open it once to check every page is upright and readable, then attach or upload it where it is needed.',
            ],
            list: [
              'Select JPG photos from your gallery or files.',
              'Order them — first page first.',
              'Pick A4 (or Letter) page size and convert.',
              'Download, preview, then submit.',
            ],
          },
          {
            heading: 'Take photos that convert well',
            paragraphs: [
              'Most unreadable PDFs start as bad photos. Put the document on a flat surface in even light, hold the phone directly above it rather than at an angle, and fill the frame with the page. Avoid shadows from your hand and glare from overhead lights; a window to the side usually beats a ceiling lamp.',
              'Check each photo before converting: if you cannot read the smallest text on your phone screen at full zoom, the recipient will not be able to either. Retaking one page is faster than being asked to resubmit everything.',
            ],
          },
          {
            heading: 'iPhone HEIC photos and other formats',
            paragraphs: [
              'Newer iPhones save photos as HEIC by default, and many portals reject the format outright. The HEIC to PDF tool accepts those photos directly. For a mix of JPG, PNG, WebP or screenshots, the general Image to PDF tool takes them all in one batch and produces a single document.',
            ],
          },
          {
            heading: 'If the PDF comes out too large',
            paragraphs: [
              'Ten full-resolution photos can make a 30 MB PDF that email and portals refuse. Run the result through Compress PDF, or re-shoot at a lower camera resolution for documents — text stays readable long before photos look bad. Either way, the conversion happened on your phone: your document photos were never uploaded to a server.',
            ],
          },
        ],
        faqs: [
          {
            question: 'Do I need to install an app?',
            answer:
              'No. The converter runs in your phone browser (Chrome, Safari and others). Nothing to install, no account, no watermark on the PDF.',
          },
          {
            question: 'Can I put several photos into one PDF?',
            answer:
              'Yes — select multiple JPGs and they become consecutive pages of a single PDF, in the order you arrange them.',
          },
          {
            question: 'Will my photos be uploaded anywhere?',
            answer:
              'No. Conversion happens locally in the browser tab, so ID photos, receipts and certificates stay on your phone.',
          },
          {
            question: 'What page size should I choose?',
            answer:
              'A4 is the safe default for most of the world; choose US Letter if a US school, employer or agency asked for the document.',
          },
        ],
      },
      zh: {
        title: '手机上如何把 JPG 照片转成 PDF',
        description:
          '不用装 App、不用上传，把手机拍的证件和文件照片合成一个 PDF。安卓和 iPhone 都能用，免费无水印，照片不离开手机。',
        intro:
          '学校、公司、政务平台总要求提交「PDF 文件」，而手机里全是 JPG 照片。其实不用装扫描 App，也不用把证件照上传到转换网站：手机浏览器就能在本地把 JPG 转成整齐的多页 PDF，一分钟搞定。',
        sections: [
          {
            heading: '四步把照片转成 PDF',
            paragraphs: [
              '在手机浏览器打开「JPG 转 PDF」，点击选择照片。尽量按页码顺序选，选乱了之后拖动调整也可以，每张照片会成为 PDF 的一页。',
              '页面尺寸选 A4（大多数文件提交都适用），点击转换。下载后打开检查一遍：每页方向对不对、文字清不清楚，确认无误再作为附件发送或上传。',
            ],
            list: [
              '从相册或文件中选择 JPG 照片。',
              '调整顺序——第一页排在最前。',
              '选 A4 页面尺寸并转换。',
              '下载、预览检查、再提交。',
            ],
          },
          {
            heading: '拍出好转换的照片',
            paragraphs: [
              '看不清的 PDF 大多源于没拍好的照片。把文件平放在桌面上，光线均匀，手机正对文件上方拍，不要斜着拍，让页面尽量占满画面。避开手影和顶灯反光，侧面窗户的光通常比天花板灯好。',
              '转换前逐张检查：在手机上放大到最大还看不清的小字，对方也看不清。重拍一页，比被要求全部重交快得多。',
            ],
          },
          {
            heading: 'iPhone 的 HEIC 照片和其他格式',
            paragraphs: [
              '新款 iPhone 默认把照片存为 HEIC，很多平台直接拒绝这个格式。「HEIC 转 PDF」工具可以直接接收这类照片。如果是 JPG、PNG、WebP、截图混在一起，用通用的「图片转 PDF」一次批量转换，生成单个文档。',
            ],
          },
          {
            heading: '转出的 PDF 太大怎么办',
            paragraphs: [
              '十张原始分辨率照片能拼出 30MB 的 PDF，邮箱和平台都会拒收。把结果再用「压缩 PDF」处理，或者拍文件时把相机分辨率调低一档——文字可读性下降得比照片观感慢得多。无论哪种方式，转换都在你的手机上完成，文件照片从未上传到服务器。',
            ],
          },
        ],
        faqs: [
          {
            question: '需要安装 App 吗？',
            answer: '不用。转换在手机浏览器（Chrome、Safari 等）里运行，无需安装、免注册，PDF 无水印。',
          },
          {
            question: '多张照片能合成一个 PDF 吗？',
            answer: '可以。一次选多张 JPG，它们会按你排好的顺序成为同一个 PDF 的连续页面。',
          },
          {
            question: '照片会被上传吗？',
            answer: '不会。转换在浏览器本地完成，证件照、票据、证书都留在你的手机上。',
          },
          {
            question: '页面尺寸选哪个？',
            answer: '大多数场景选 A4 最稳妥；如果是美国的学校、公司或机构要求，选 US Letter。',
          },
        ],
      },
    },
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function isGuideLocale(locale: string): locale is GuideLocale {
  return (GUIDE_LOCALES as readonly string[]).includes(locale);
}
