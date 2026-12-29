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
        title: 'How to Merge PDF Files Online Free — Without Uploading Them',
        description:
          'Merge multiple PDFs into one file free, in your browser, with no upload, no sign-up and no watermark. Steps for computer and phone, order tips, encrypted-file fixes and size checks.',
        intro:
          'You have a cover letter in one PDF, a resume in a second, certificates in a third, and the application portal accepts exactly one file. Or a landlord wants the contract, the ID scan and the payslips as a single attachment. Merging PDFs is a two-minute job, but most free online mergers start by uploading your documents to their server. For a menu or a flyer that is fine. For contracts, bank statements, medical records or ID scans, it means trusting a stranger with storage, deletion promises and server security. This guide shows how to merge PDF files online for free without uploading them at all: the work happens inside your own browser tab, on a computer or a phone, and the combined file downloads straight back to your device.',
        sections: [
          {
            heading: 'Merge PDFs in four steps (computer or phone)',
            paragraphs: [
              'Open the Merge PDF tool and add the files you want to combine. On a computer you can drag them onto the page; on a phone, tap the upload area and pick from your files or photo library. PDFs are the obvious input, but images (JPG, PNG, WebP), Office documents and plain text can join the same merge, which saves a separate conversion step when one of your pages is still a photo of a signed form. The tool accepts up to 100 files and 500 MB in total, far beyond what an application bundle normally needs.',
              'Next, drag the file cards into the order the pages should appear. This is the step people rush and regret: the merged file follows the list top to bottom, so the cover letter goes first, the main document second, appendices and certificates last. If you added a file by mistake, remove its card before merging rather than fixing the result afterwards. Then press Merge and download. On most devices the whole job takes a few seconds, and the downloaded PDF carries no watermark and no page limit.',
              'One habit worth copying from people who do this weekly: rename the result before you send it. A file called merged.pdf tells the reviewer nothing; a name like surname-application-2026.pdf survives being forwarded, saved and searched. It takes five seconds and it is the difference between looking organised and looking like everyone else.',
            ],
            list: [
              'Add files — drag and drop, or browse from your device.',
              'Reorder — drag cards so pages follow the sequence you need.',
              'Merge — processing happens locally in the browser tab.',
              'Download and rename — save the single combined PDF, no watermark.',
            ],
          },
          {
            heading: 'Prove nothing was uploaded: the Wi-Fi-off test',
            paragraphs: [
              'Every PDF site claims to be safe, so here is a test you can run yourself in about a minute. Open the Merge PDF page and let it finish loading. Then turn Wi-Fi off on your laptop, or switch on airplane mode on your phone. Add your PDFs and press Merge. If the combined file still downloads, the job physically cannot have sent your documents anywhere — there was no connection to send them over. Upload-based tools fail this test immediately, because their first step is shipping your file to a server.',
              'On a computer you can go one step further: press F12 in Chrome or Edge, open the Network tab, and watch the requests while you merge. A local tool loads its own code when the page opens and then goes quiet; an upload tool shows a large outgoing request the moment you add a file. You do not need to understand every line — the size of the traffic tells the story.',
            ],
          },
          {
            heading: 'Why "no upload" matters more than it sounds',
            paragraphs: [
              'When a site uploads your file, you are trusting three things at once: that the transfer is encrypted, that the copy is really deleted when promised, and that the server is never breached while your document sits on it. Free upload tools have repeatedly been caught keeping files longer than their policy said, and a single breach exposes every document that passed through. Local processing removes that whole category of risk. If the file never leaves your device, there is no server copy to leak, expire, be scanned for advertising, or be handed over.',
              'It is also simply faster. Uploading a 50 MB scan over hotel or airport Wi-Fi can take minutes and fail halfway; reading the same file from local storage takes a moment, and the merge keeps working even if the connection drops. For anyone merging documents on a train, in a dorm, or on a metered mobile plan, that difference is the whole experience.',
            ],
          },
          {
            heading: 'Getting the order right with many files',
            paragraphs: [
              'With three files, dragging cards is enough. With thirty — a semester of scanned chapters, a year of invoices — order becomes the real work. The reliable trick is to name files with numbers before you start: 01-cover, 02-contract, 03-appendix. Plain names sort badly (file 10 lands before file 2), but zero-padded numbers sort exactly as you intend, and the card list becomes easy to eyeball for gaps.',
              'Also check page counts as you go. If a file you expected to be four pages shows up as one, it was probably a screenshot or a failed scan, and catching that before merging is much cheaper than explaining a missing page to whoever receives the bundle. After merging, flip through the result once — first page, a middle page, last page — before attaching it anywhere.',
            ],
          },
          {
            heading: 'Merging scanned front-and-back pages',
            paragraphs: [
              'Double-sided scanning creates a classic mess: you scan all the front sides in one pass, flip the stack, scan all the back sides, and end up with two PDFs whose pages belong interleaved. A normal merge puts every back page at the end, producing a document that reads 1, 3, 5, 7, then 2, 4, 6, 8. The Alternate Merge tool interleaves two PDFs page by page — front 1, back 1, front 2, back 2 — and reconstructs the original order in one step.',
              'If the back-side scan came out in reverse order (which happens when you flip the stack the other way), reverse that PDF first, then alternate-merge. Two minutes of checking the first few pages saves re-scanning the whole pile.',
            ],
          },
          {
            heading: 'When merging fails: passwords, damage and size',
            paragraphs: [
              'The most common failure is a password-protected PDF. A file that needs a password to open cannot be merged until it is unlocked; run it through the Decrypt PDF tool with the correct password first, then merge the unlocked copy. Note the difference between an open password (blocks reading entirely) and permission restrictions (blocks printing or copying but opens fine) — the second kind usually merges without trouble.',
              'A damaged file is the second culprit: if one PDF refuses to open in any reader, no merger will save it, and the fix is to get a fresh copy from the source. Third, very large bundles are limited by your device memory rather than any paywall. If a phone struggles with hundreds of megabytes of scans, merge in two halves on a computer, or compress the scan-heavy files first and merge the smaller copies.',
            ],
          },
          {
            heading: 'After merging: shrink, tidy, check',
            paragraphs: [
              'A merged file built from scans can be surprisingly large, and email and portals have limits — Gmail caps attachments at 25 MB, many company servers at 10 MB, application portals often at 5 MB or less. Run the result through Compress PDF before sending, and check the final size rather than assuming. If a page landed in the wrong place, Organize PDF lets you drag pages into a new order, rotate sideways scans and delete blank pages without redoing the merge.',
              'Finally, open the merged file and search for a word you know is in the text. If search finds it, the text layer survived and the document is machine-readable — something automated application systems quietly reward. If nothing is found, your pages are pictures of text, and running OCR before submitting can be the difference between being parsed and being ignored.',
            ],
          },
        ],
        faqs: [
          {
            question: 'Is merging really free, with no watermark and no sign-up?',
            answer:
              'Yes. Merging is free, needs no account, and the downloaded PDF has no watermark. The practical cap is 100 files and 500 MB total, which is a device-memory limit rather than a paid tier.',
          },
          {
            question: 'Can I merge PDFs on my phone?',
            answer:
              'Yes. The tool runs in mobile browsers on Android and iPhone. Pick files from your device storage, drag them into order, merge, and the result downloads like any other file — usually into your Downloads folder or the Files app.',
          },
          {
            question: 'Will the merged PDF lose quality or selectable text?',
            answer:
              'No. Pages are copied into the new document rather than re-rendered as images, so text stays selectable and searchable, and images keep their original resolution.',
          },
          {
            question: 'What if my PDFs have different page sizes?',
            answer:
              'Mixed sizes are kept as they are — each page retains its own dimensions. That is what you want for forms, receipts and certificates merged alongside A4 documents; nothing gets stretched.',
          },
          {
            question: 'Can I merge only some pages of a PDF?',
            answer:
              'Yes, but do it in two steps: extract the pages you need with the split or organize tools first, then merge that extract with the other files. It keeps the merge list clean and the order obvious.',
          },
          {
            question: 'Are my files really not uploaded?',
            answer:
              'Correct — merging runs locally in your browser tab. You can verify it with the Wi-Fi-off test described above: load the page, disconnect, and the merge still completes.',
          },
        ],
      },
      zh: {
        title: 'PDF合并免费在线教程：多个PDF合并成一个，不上传文件',
        description:
          '多个PDF怎么合并成一个？免费在线合并，不上传、免注册、无水印，手机电脑都能用。含排序技巧、双面扫描正反页处理、加密文件解锁和合并后压缩检查。',
        intro:
          '求职要交一个文件，你手里却有简历、求职信、证书三个 PDF；租房要发合同、身份证扫描件、工资流水，对方只要一个附件。合并 PDF 本身是两分钟的事，麻烦的是大多数免费在线合并网站第一步就让你上传文件。合并菜单、传单无所谓，但合同、银行流水、体检报告、身份证扫描件传到陌生服务器上，等于把存储、删除承诺和服务器安全全交给别人。这篇教程讲怎么免费在线合并 PDF 且完全不上传：合并在你自己的浏览器里完成，手机电脑都行，合并好的文件直接下载回你的设备。',
        sections: [
          {
            heading: '四步完成合并（电脑和手机一样）',
            paragraphs: [
              '打开「合并 PDF」工具，添加要合并的文件。电脑上可以直接拖拽到页面，手机上点上传区域从文件或相册里选。除了 PDF，图片（JPG、PNG、WebP）、Office 文档和纯文本也能一起合并——某一页还是签字表单的照片时，不用先单独转换。工具最多支持 100 个文件、总大小 500MB，普通申请材料远远用不到这个上限。',
              '然后拖动文件卡片调整顺序。合并后的页面顺序就是卡片从上到下的顺序，所以求职信放第一、简历第二、证书和附件放最后。这一步最容易图快出错：顺序错了，审核的人翻到一半就找不到东西。加错的文件合并前直接移除卡片，比合并完再修省事。点「合并」下载即可，整个过程通常几秒钟，下载的 PDF 没有水印，也没有页数限制。',
              '还有个小习惯建议学起来：发送前把文件改个像样的名字。merged.pdf 这种名字对方存下来根本分不清是谁的；改成「姓名-应聘材料-2026.pdf」，转发、保存、搜索都方便。五秒钟的事，观感完全不一样。',
            ],
            list: [
              '添加文件——拖拽或从设备中选择。',
              '调整顺序——拖动卡片排好页面次序。',
              '合并——在浏览器本地处理，不上传。',
              '下载并改名——保存合并后的 PDF，无水印。',
            ],
          },
          {
            heading: '自己验证「不上传」：断网测试法',
            paragraphs: [
              '每个 PDF 网站都说自己安全，给你一个一分钟能自己验证的方法。先打开合并页面等它加载完，然后关掉电脑 Wi-Fi，或者给手机开飞行模式。再添加 PDF 点合并——如果合并好的文件照样能下载下来，说明整个过程根本没法把文件发出去，因为压根没有网络。需要上传的网站这一步立刻露馅，它的第一步就是把你的文件传到服务器。',
              '电脑上还能再进一步：Chrome 或 Edge 按 F12 打开开发者工具的 Network（网络）面板，合并时盯着请求看。本地工具只在打开页面时加载自己的代码，之后就安静了；上传类工具在你添加文件的瞬间会出现一个很大的上传请求。不用看懂每一行，看流量大小就够了。',
            ],
          },
          {
            heading: '为什么「不上传」比听起来重要',
            paragraphs: [
              '把文件上传到网站，等于同时信任三件事：传输是加密的、承诺的删除真的会执行、你的文件在服务器上那段时间服务器不会被攻破。免费上传工具被曝出超期保存文件的例子并不少见，服务器一旦出事，经过它的文件全部暴露。本地处理直接消除了这一整类风险：文件不离开你的设备，服务器上没有副本，也就不存在泄露、被扫描、被留存的问题。',
              '而且更快。50MB 的扫描件在酒店、机场的慢 Wi-Fi 下上传要几分钟还可能中断，从本地读取只要一瞬间，处理中途断网也不受影响。在火车上、宿舍里、或者用着限量流量套餐合并文件时，这个差别就是全部体验。',
            ],
          },
          {
            heading: '文件很多时，顺序怎么排才不乱',
            paragraphs: [
              '三五个文件拖卡片就够了；三五十个文件——一学期的扫描章节、一年的发票——排序才是真正的工作量。靠谱的办法是合并前先给文件编号改名：01-封面、02-合同、03-附件。不补零的名字排序会乱（第 10 个文件排到第 2 个前面），补零之后顺序严丝合缝，卡片列表扫一眼就知道缺没缺。',
              '添加时顺手核对每个文件的页数。预期 4 页的文件显示只有 1 页，多半是截图或者扫描失败了，合并前发现比发出去之后被对方追问缺页便宜得多。合并完打开翻一遍——第一页、中间一页、最后一页——确认无误再发。',
            ],
          },
          {
            heading: '双面扫描件：正反页怎么合并才对',
            paragraphs: [
              '双面文件分两次扫是经典麻烦：先扫所有正面，再翻过来扫所有反面，得到两个 PDF，页面本该交错排列。普通合并会把反面全堆到最后，读起来是 1、3、5、7 页，然后才是 2、4、6、8 页。「交替合并」工具把两个 PDF 逐页交错（正1、反1、正2、反2），一步还原原始顺序。',
              '如果反面那批扫出来本身就是倒序的——翻纸堆的方向不同就会这样——先把反面 PDF 倒序一遍，再交替合并。花两分钟检查前几页，省得整摞重扫。',
            ],
          },
          {
            heading: '合并失败的三种常见原因',
            paragraphs: [
              '最常见的是加密 PDF。需要密码才能打开的文件，必须先解锁才能合并：用「解密 PDF」工具输入正确密码，合并解锁后的副本。注意区分两种密码：打开密码（不开就看不了）和权限限制（能打开但不能打印复制），后者一般不影响合并。',
              '第二种是文件损坏：某个 PDF 在任何阅读器里都打不开，合并工具也救不了，只能找源头重新要一份。第三种是体积太大，这受设备内存限制而不是付费墙：手机处理几百 MB 扫描件吃力时，分两半在电脑上合并，或者先把扫描件压缩再合并小副本。',
            ],
          },
          {
            heading: '合并之后：压缩、整理、检查',
            paragraphs: [
              '扫描件合并出的文件往往出乎意料地大，而邮箱和平台都有上限：Gmail 附件上限 25MB，很多公司邮箱只有 10MB，求职和政务平台常见 5MB 甚至更低。发送前用「压缩 PDF」瘦身，并确认最终大小，别凭感觉。页面顺序错了用「整理 PDF」拖动重排、旋转横过来的扫描页、删空白页，不用重新合并。',
              '最后打开合并好的文件，搜索一个你确定正文里有的词。能搜到，说明文字层还在，文件是机器可读的——很多自动筛选系统悄悄看重这一点。搜不到，说明你的页面只是文字的照片，提交前先做 OCR，可能就是被系统读懂和被忽略的区别。',
            ],
          },
        ],
        faqs: [
          {
            question: '真的免费吗？有水印吗？要注册吗？',
            answer:
              '真的免费，免注册，下载的 PDF 没有水印。100 个文件、500MB 总大小是设备内存的实际限制，不是付费档位。',
          },
          {
            question: '手机上能合并 PDF 吗？',
            answer:
              '可以。安卓和 iPhone 的浏览器都能用，从手机存储或相册选文件，拖动排好顺序合并，结果像普通文件一样下载，一般在下载文件夹或「文件」应用里。',
          },
          {
            question: '合并后画质会变差、文字还能复制吗？',
            answer:
              '不会。页面是直接复制进新文档的，不是重新渲染成图片，文字仍可选中、搜索和复制，图片保持原始分辨率。',
          },
          {
            question: '几个 PDF 页面尺寸不一样怎么办？',
            answer:
              '不同尺寸原样保留，每页保持自己的大小。表格、票据、证书和 A4 文件合并时不会被拉伸变形。',
          },
          {
            question: '只想合并某个 PDF 的其中几页怎么办？',
            answer:
              '分两步：先用拆分或整理工具把需要的页面提取出来，再把提取出的部分和其他文件合并。合并列表干净，顺序也一目了然。',
          },
          {
            question: '文件真的不上传吗？怎么证明？',
            answer:
              '真的，合并在浏览器本地完成。用上面讲的断网测试就能证明：页面加载完后断网，合并照样完成，说明文件没地方可传。',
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
        title: 'PDF Too Large to Email? Compress It Under 25 MB (Free, No Upload)',
        description:
          'PDF too big for Gmail or Outlook? Real attachment limits, the base64 trap that rejects files under 25 MB, how to compress in your browser without uploading, and what to do when it is still too big.',
        intro:
          'The email is written, the contract is attached, and sending fails: attachment too large. Or worse, it sends and bounces back an hour later because the receiving server had a stricter limit than yours. Scanned contracts, photo-heavy reports and application bundles blow past email limits all the time. This guide covers the limits that actually apply, the encoding trap that makes a 20 MB file fail a 25 MB limit, and how to compress a PDF for email in your browser — free, without uploading the document anywhere — plus the fallback moves for when compression alone is not enough.',
        sections: [
          {
            heading: 'The real limits (and why 20 MB fails a 25 MB cap)',
            paragraphs: [
              'Gmail and Yahoo cap attachments at 25 MB per message. Outlook.com and iCloud Mail sit around 20 MB. Company Exchange servers commonly allow only 10 MB, and job portals, visa systems and school platforms often cap uploads at 5 MB or even 2 MB. The limit that decides your fate is the smallest one on the path — usually the recipient side, which you cannot see. Sending to a company or government address, aim well under 10 MB and you will rarely bounce.',
              'Then there is the trap almost nobody warns about: email cannot carry raw binary, so attachments are re-encoded as base64 text for the journey, which inflates them by roughly a third. A 20 MB PDF travels as about 27 MB. That is why a file comfortably under the advertised limit still gets rejected, and why the safe target for a 25 MB service is about 18 MB on disk, not 24.9. If your compressed file lands at 19 or 20 MB and still bounces, this is almost certainly why.',
            ],
            list: [
              'Gmail / Yahoo: 25 MB cap — aim for 18 MB or less on disk.',
              'Outlook.com / iCloud Mail: about 20 MB — aim for 14 MB or less.',
              'Company Exchange: often 10 MB — aim for 7 MB or less.',
              'Portals (jobs, visa, school): often 5 MB or 2 MB — check the page.',
            ],
          },
          {
            heading: 'Compress in three steps',
            paragraphs: [
              'Open Compress PDF, add your file, and choose a quality level. Medium is the right default for email: text stays sharp, photos stay clear, and image-heavy files typically shrink a lot. Download the result and check its size before attaching — checking takes two seconds and prevents the bounce-back email an hour later.',
              'If the limit is strict, step up to the stronger setting, but verify before sending: zoom into the smallest text, the signature and any stamp at 100 percent. If names, numbers and seals are still legible, the file is good to send. If the fine print turned to mush, go back to the original and use a gentler setting, then make up the difference with the moves in the section below instead of crushing quality further.',
            ],
            list: [
              'Add the PDF — processed locally in your browser, never uploaded.',
              'Pick quality — medium for email, stronger only for strict limits.',
              'Download and verify — check size, zoom into fine print and stamps.',
            ],
          },
          {
            heading: 'What compression actually does to your file',
            paragraphs: [
              'Most oversized PDFs are oversized because of images. A phone scan saved at full resolution runs several megabytes per page — far more detail than a screen or an A4 print can show. Compression re-encodes those images at a sensible resolution and packs the document structure efficiently. That is where the big savings live, and why a 20-page scan can shrink to a fraction of its size while still looking clean on screen.',
              'Real text behaves completely differently. Typed text is already tiny and stays perfectly sharp after compression, so a 100-page text report may barely shrink — there is almost nothing to squeeze. Two practical consequences follow. First, if your PDF is mostly text and still huge, something else is bloating it: embedded fonts, hidden layers, or scanned pages mixed in. Second, OCR-ing a scan before compressing can help twice: the text becomes searchable, and later processing has real text to work with instead of only pictures.',
              'One warning from experience: do not compress the same file over and over. Each round re-encodes the images again, so quality drops every time while size barely moves after the first pass. If the first attempt is not small enough, return to the original and compress once, harder.',
            ],
          },
          {
            heading: 'Still too big? Four more moves, in order',
            paragraphs: [
              'First, remove blank pages. Scanners love adding them, duplex scanning doubles them, and each blank page still carries a full-page image. Deleting five blank pages from a scan can save more than a stronger compression setting, with zero quality loss. Second, send only the pages that matter: split the document and attach the six pages the recipient asked for instead of all forty. People rarely need the appendix, and if they do, they will ask.',
              'Third, if only a page or two matters — a signed page, a certificate — export those pages as JPG images. A single page image is usually well under 1 MB and opens everywhere. Fourth, split the compressed file into two parts and send two numbered emails (part 1 of 2, part 2 of 2) so nothing gets lost. Zipping, by contrast, is a weak move for PDFs: the format is already compressed internally, so a ZIP often saves less than ten percent. Compress the PDF itself first; zip only to bundle several files into one attachment.',
            ],
          },
          {
            heading: 'When not to attach at all: send a link instead',
            paragraphs: [
              'Sometimes the honest answer is to skip the attachment. Gmail itself offers to turn oversized attachments into a Google Drive link, and Outlook does the same with OneDrive. A link bypasses every size limit and the base64 tax entirely. The trade-offs are real, though: the recipient needs internet access and permission to open the link, some company firewalls block file-sharing domains, and a link you forget to set to anyone-with-the-link produces the classic request-access email. For a one-off large file to a cooperative recipient, a link is fine. For formal submissions with deadlines, a properly compressed attachment that just opens is still the safer artefact.',
            ],
          },
          {
            heading: 'Privacy: the files you shrink are the sensitive ones',
            paragraphs: [
              'Notice which PDFs people most need to compress: contracts, payslips, ID copies, medical bills, bank statements. Exactly the documents that should not be uploaded to a random free site that promises to delete them later. Because KixPDF compresses locally in your browser, neither the original nor the compressed copy leaves your device. You can verify that the same way as with merging: load the page, disconnect from the internet, and compress anyway — if it works offline, nothing was uploaded.',
              'Whatever route you choose, keep the uncompressed original. Compression trades a little image detail for size, and the original is your record copy if anyone later questions a signature, a figure or a stamp.',
            ],
          },
        ],
        faqs: [
          {
            question: 'My PDF is under 25 MB. Why did Gmail still reject it?',
            answer:
              'Base64 encoding inflates attachments by about a third in transit, so a 20 MB file travels as roughly 27 MB. Aim for 18 MB or less on disk for Gmail, and less if the recipient is on a company server.',
          },
          {
            question: 'How small will my PDF get?',
            answer:
              'It depends on content. Image-heavy scans often shrink by half or more; text-only PDFs are already small and may barely change. Try medium quality first and compare the before and after sizes.',
          },
          {
            question: 'Will compression blur my signature or stamp?',
            answer:
              'At medium quality, signatures and stamps normally stay clear. Zoom in and check before sending anything official, and keep the uncompressed original for your records.',
          },
          {
            question: 'Can I compress a PDF on my phone before emailing it?',
            answer:
              'Yes, the tool runs in mobile browsers on Android and iPhone. Compress, download, then attach the smaller file from your downloads.',
          },
          {
            question: 'Does zipping a PDF make it smaller?',
            answer:
              'Barely. PDF content is already compressed, so ZIP often saves under ten percent. Compress the PDF itself for real savings; use ZIP only to bundle multiple files.',
          },
          {
            question: 'Is there a file-size limit for compressing?',
            answer:
              'Very large files are limited by your device memory rather than a paywall. If a huge scan struggles on a phone, use a computer or split the file first.',
          },
        ],
      },
      zh: {
        title: 'PDF太大发不了邮件怎么办？免费压缩到25MB以内（不上传）',
        description:
          'PDF超过邮箱附件上限被退回？各邮箱真实上限、不到25MB也被拒的base64坑、浏览器本地免费压缩不上传的方法，以及压完还是太大的四招。',
        intro:
          '邮件写好了，合同也附上了，一点发送：附件过大。更糟的是发出去一小时后被退回——对方服务器的限制比你的还严。扫描合同、图片多的报告、申请材料包，超限是家常便饭。这篇讲清各邮箱真正生效的上限、为什么 20MB 的文件过不了 25MB 的限制、怎么在浏览器里免费压缩 PDF 且不上传，以及压缩还不够时的后备办法。',
        sections: [
          {
            heading: '真实上限：为什么 20MB 过不了 25MB 的限制',
            paragraphs: [
              'Gmail 和 Yahoo 的附件上限是每封 25MB，Outlook.com 和 iCloud 邮箱在 20MB 左右，公司 Exchange 服务器常见只有 10MB，求职网站、签证系统、学校平台的上传限制更严，5MB 甚至 2MB 都常见。真正决定成败的是整条路径上最小的那个上限，通常是收件方那一侧，你还看不见。给公司或政务邮箱发文件，压到 10MB 以内基本不会被退。',
              '还有一个很少有人提醒的坑：邮件不能直接传原始二进制，附件在传输中会被重新编码成 base64 文本，体积膨胀大约三分之一。20MB 的 PDF 在路上实际约 27MB。这就是为什么明明没到标称上限还被拒，也是为什么 25MB 的邮箱，文件在磁盘上控制在 18MB 以内才保险。如果你的文件压到 19、20MB 还是被退，基本就是这个原因。',
            ],
            list: [
              'Gmail / Yahoo：上限 25MB，文件控制在 18MB 以内。',
              'Outlook.com / iCloud 邮箱：约 20MB，控制在 14MB 以内。',
              '公司 Exchange：常见 10MB，控制在 7MB 以内。',
              '求职/签证/学校平台：常见 5MB 或 2MB，以页面提示为准。',
            ],
          },
          {
            heading: '三步完成压缩',
            paragraphs: [
              '打开「压缩 PDF」，添加文件，选择质量档位。发邮件默认选中等档就够了：文字清晰、图片不糊，图片多的文件体积通常能小很多。下载后先看一眼大小再添加附件——两秒钟的事，省得一小时后收到退信。',
              '限制很严时再上更强的档位，但发送前务必验证：放大到 100% 检查最小的字、签名和公章。姓名、数字、印章都看得清，就可以发；小字糊成一团，就回原文件换温和一点的档位，差的那点体积用下面几招补，不要硬压画质。',
            ],
            list: [
              '添加 PDF——浏览器本地处理，绝不上传。',
              '选档位——邮件用中等档，严格限制才用更强档。',
              '下载核对——确认大小，放大检查小字和公章。',
            ],
          },
          {
            heading: '压缩到底在压什么',
            paragraphs: [
              'PDF 体积大的主要原因是图片。手机扫描按原始分辨率保存，一页好几 MB，远超屏幕查看和 A4 打印需要的清晰度。压缩把图片重新编码到合理分辨率，并更紧凑地打包文档结构，大部分体积就是这样省下来的——20 页扫描件压到原来的一小部分，屏幕上看依然干净。',
              '真正的文字完全不同。打出来的文字本身就很小，压缩后依然锐利，所以 100 页纯文字报告可能几乎压不动——没什么可压的。由此得出两个实用结论：一是纯文字 PDF 还特别大，说明有别的东西在撑体积，比如嵌入字体、隐藏图层，或者混进了扫描页；二是扫描件先做 OCR 再压缩有双重好处，文字变得可搜索，后续处理也有真文字可用。',
              '一个经验警告：不要对同一个文件反复压缩。每一轮都重新编码图片，画质一路下滑，第一轮之后体积却几乎不动。第一遍不够小，就回原文件一次压到位。',
            ],
          },
          {
            heading: '压完还是太大？按顺序试这四招',
            paragraphs: [
              '第一，删空白页。扫描仪特别爱多扫空白页，双面扫描还会翻倍，而每张空白页都带着一整张图片。删掉五张空白页省下的体积，常常比上更强档位还多，且零画质损失。第二，只发对方要的那几页：拆分文档，附上被点名的 6 页而不是全部 40 页。附件部分对方很少真需要，需要自然会开口。',
              '第三，如果只有一两页重要——签字页、证书页——把这几页导出成 JPG 图片，单页通常不到 1MB，哪里都能打开。第四，把压缩后的文件拆成两部分，分两封邮件发，文件名标上 1/2、2/2，免得丢件。相比之下打包 ZIP 是弱招：PDF 内部本就压缩过，ZIP 往往只能省不到一成。先压缩 PDF 本身，ZIP 只用来把多个文件打成一个附件。',
            ],
          },
          {
            heading: '什么时候干脆别发附件：发链接',
            paragraphs: [
              '有时候诚实的答案是不用附件。Gmail 自己就会提议把超大附件变成 Google Drive 链接，Outlook 用 OneDrive 做同样的事。链接绕开所有大小限制和 base64 膨胀。代价也真实：对方要有网、要有打开链接的权限，有些公司防火墙直接拦网盘域名，链接忘了设成「知道链接的人可查看」，就会收到经典的申请权限邮件。临时给配合的对方发大文件，链接没问题；有截止时间的正式提交，一个能直接打开的压缩附件仍然更稳妥。',
            ],
          },
          {
            heading: '隐私：最需要压缩的，恰恰是最敏感的',
            paragraphs: [
              '想想最需要压缩的 PDF 是哪些：合同、工资单、证件复印件、医疗账单、银行流水。恰恰是最不该上传到陌生免费网站、指望它事后删除的文件。KixPDF 在浏览器本地压缩，原文件和压缩副本都不离开你的设备。验证方法一样：页面加载完断网，照样能压缩，就说明没有上传。',
              '无论走哪条路，未压缩的原件都要留好。压缩是用一点图片细节换体积，原件是你的存档底本，将来有人对签名、数字、公章有疑问时靠它说话。',
            ],
          },
        ],
        faqs: [
          {
            question: '我的 PDF 不到 25MB，为什么 Gmail 还拒绝？',
            answer:
              'base64 编码让附件传输中膨胀约三分之一，20MB 的文件实际约 27MB。Gmail 附件控制在 18MB 以内保险，对方是公司邮箱还要更小。',
          },
          {
            question: '能压缩到多小？',
            answer:
              '看内容。图片多的扫描件常常小一半以上；纯文字 PDF 本来就小，变化不大。先试中等档，对比压缩前后的大小。',
          },
          {
            question: '签名和公章会被压糊吗？',
            answer:
              '中等档下一般保持清晰。正式文件发送前放大检查，并保留未压缩原件存档。',
          },
          {
            question: '手机上压缩完再发邮件可以吗？',
            answer:
              '可以，工具在安卓和 iPhone 的浏览器里都能用。压缩下载后，从下载文件夹选小文件作为附件。',
          },
          {
            question: '把 PDF 打包成 ZIP 能变小吗？',
            answer:
              '几乎不能。PDF 内容本身已压缩，ZIP 往往省不到一成。要真变小就压缩 PDF 本身，ZIP 只适合把多个文件打成一个附件。',
          },
          {
            question: '压缩后文字还能复制和搜索吗？',
            answer:
              '看原文件类型。原本是真文字的 PDF，压缩后文字层保留，照样能复制搜索；扫描件本来就是图片，压缩不会让它变成文字，需要可搜索先做 OCR 再压缩。正式提交前搜一个正文里的词验证一下最稳妥。',
          },
          {
            question: '压缩有文件大小限制吗？',
            answer:
              '超大文件受设备内存限制，不是付费墙。很大的扫描件在手机上吃力时，换电脑或先拆分再压缩。',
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
        title: 'How to Convert JPG to PDF on Your Phone — Multiple Photos, One PDF, No App',
        description:
          'Turn phone photos into one PDF on iPhone or Android without installing an app or uploading anything. Multi-photo order, A4 vs Letter, HEIC fixes, blurry-page traps and where the download lands.',
        intro:
          'The school, the employer or the government portal wants a PDF. Your phone has JPG photos. That mismatch sends millions of people hunting for a scanner app every month, but you do not need one — and you definitely do not need to upload a photo of your ID card to a random converter site. Your phone browser can turn JPGs into a tidy multi-page PDF locally, in about a minute, on both iPhone and Android. This guide covers the multi-photo method, the page-size choice, the quality trap that turns sharp photos into blurry pages, and the small details — order, naming, where the file lands — that decide whether the submission looks careful or careless.',
        sections: [
          {
            heading: 'Convert photos to one PDF in four steps',
            paragraphs: [
              'Open JPG to PDF in your phone browser and tap the upload area. On iPhone the picker offers Photo Library; on Android you choose from Photos or Files, long-pressing to start a multi-select on most models. Select every page photo in one go. Each photo becomes one page of the PDF, so a six-page document means six photos in one file, not six separate conversions.',
              'Order them before converting. The order you select in is usually the order they appear, but phone pickers do not always respect tap order, so drag the thumbnails into sequence on the page and eyeball the result: page 1 first, signature page last. This is the step people skip and the one reviewers notice most. Then choose a page size — A4 for most of the world, US Letter for American schools, employers and agencies — convert, and download.',
              'Before submitting, open the PDF once and flip through every page. Check that nothing is sideways, nothing is cut off at the edges, and the smallest text is readable. Thirty seconds of checking beats a rejected application and a second round of photos.',
            ],
            list: [
              'Select all JPG photos at once from gallery or files.',
              'Drag thumbnails into page order — first page first.',
              'Pick A4 (or US Letter) and convert.',
              'Download, preview every page, then submit.',
            ],
          },
          {
            heading: 'Take photos that convert well',
            paragraphs: [
              'Most unreadable PDFs start as bad photos, and no converter can sharpen what the camera blurred. Put the document flat on a table in even light. Hold the phone directly above it, parallel to the page, not at an angle — angled shots make one edge sharp and the opposite edge soft, and the text lines converge like a trapezoid. Fill the frame with the page so you are not wasting resolution on the desk around it.',
              'Watch the light. Overhead lamps glare off glossy paper and cast your hand shadow across the text; a window to the side usually gives softer, more even light. Turn the flash off for documents — it blows out the centre and darkens the corners. Then check each photo at full zoom before converting: if you cannot read the smallest print on your own screen, the recipient cannot either, and retaking one page now is faster than resubmitting everything later.',
            ],
          },
          {
            heading: 'The quality trap: why the PDF looks worse than the photo',
            paragraphs: [
              'A JPG is already compressed, so converting it cannot add sharpness back — a blurry photo makes a blurry page, full stop. The trap runs the other way too: some converter sites and print-to-PDF routes quietly downscale your photos, so a crisp 12-megapixel shot becomes a soft page. A browser tool that embeds the image as-is keeps the original detail, which is why the same photo can look noticeably better through one route than another.',
              'Page size interacts with quality as well. Forcing a small, low-resolution screenshot onto an A4 page stretches it; the text gets big and fuzzy. For screenshots and receipts, a page size that matches the image shape often looks cleaner, while formal documents belong on A4 or Letter because that is what the receiving system expects to print.',
            ],
          },
          {
            heading: 'iPhone HEIC photos and mixed formats',
            paragraphs: [
              'Newer iPhones save photos as HEIC by default, and many portals reject the format outright — the upload simply fails with an unhelpful error. You have three fixes. Use the HEIC to PDF tool, which accepts those photos directly. Or share the photo to Files first, where iOS often converts it. Or, if you do this often, switch the camera to Most Compatible in Settings, Camera, Formats, so future photos save as JPG. That last option uses a little more storage and saves repeated conversion headaches.',
              'Real submissions are rarely one format: a JPG scan, a PNG screenshot, a WebP image saved from a website. The general Image to PDF tool takes them all in one batch and produces a single document, so you do not have to convert formats one by one before assembling the file.',
            ],
          },
          {
            heading: 'Built-in phone routes vs the browser tool',
            paragraphs: [
              'Your phone already has two no-install routes, and honesty requires mentioning them. On iPhone, save the photos to the Files app, select them in order, and choose Create PDF from the More menu; or select photos, tap Share, then Print, and pinch outwards on the preview to open it as a PDF. On Android, open a photo, choose Print, and pick Save as PDF as the printer — though most gallery apps handle only one image at a time that way.',
              'The built-ins are fastest for one or two photos. The browser tool wins when you need control: several photos in a guaranteed order, a chosen page size, mixed formats in one document, and a result that is not quietly downscaled. It also keeps the photos on your phone — conversion happens in the browser tab, so ID photos, receipts and certificates are never uploaded to a server. Whichever route you use, rename the file to something meaningful before sending; IMG_4021.pdf helps nobody at the other end.',
            ],
          },
          {
            heading: 'Where did the PDF go? Finding your download',
            paragraphs: [
              'This trips up more people than the conversion itself. On iPhone with Safari, the PDF lands in the Files app, usually in the Downloads folder — it does not appear in Photos, because it is a document now, not a picture. On Android with Chrome, check the Downloads list in the browser menu or your file manager app. If a portal asks you to upload the PDF, browse to that same Downloads location in the file picker.',
              'If the PDF comes out too large — ten full-resolution photos can make a 30 MB file that email and portals refuse — run it through Compress PDF, or re-shoot documents at a lower camera resolution next time. Text stays readable long before photos start looking bad, so documents rarely need full camera resolution.',
            ],
          },
        ],
        faqs: [
          {
            question: 'Do I need to install an app to convert JPG to PDF?',
            answer:
              'No. The converter runs in your phone browser — Safari on iPhone, Chrome on Android. Nothing to install, no account, and no watermark on the PDF.',
          },
          {
            question: 'Can I put several photos into one PDF?',
            answer:
              'Yes. Select multiple JPGs at once and they become consecutive pages of a single PDF, in the order you arrange the thumbnails.',
          },
          {
            question: 'Will my photos be uploaded anywhere?',
            answer:
              'No. Conversion happens locally in the browser tab, so ID photos, receipts and certificates stay on your phone. Load the page, switch on airplane mode, and it still converts.',
          },
          {
            question: 'What page size should I choose, A4 or Letter?',
            answer:
              'A4 is the safe default for most countries. Choose US Letter when an American school, employer or agency asked for the document. For screenshots, matching the image shape can look cleaner.',
          },
          {
            question: 'My iPhone photos are HEIC, not JPG. What now?',
            answer:
              'Use the HEIC to PDF tool, which accepts them directly, or set Settings, Camera, Formats to Most Compatible so new photos save as JPG.',
          },
          {
            question: 'Why is my PDF blurry when the photo looked fine?',
            answer:
              'Either the photo itself was soft — angled shots and glare are the usual causes — or the route downscaled it. Retake flat and straight-on in even light, and use a converter that embeds the image without shrinking it.',
          },
        ],
      },
      zh: {
        title: '手机照片转PDF教程：多张JPG合成一个PDF，不用装App',
        description:
          '手机照片怎么转成PDF？安卓和iPhone不用装App、不上传，多张JPG合成一个PDF。含排序、A4尺寸选择、HEIC处理、模糊避坑和下载文件位置。',
        intro:
          '学校、公司、政务平台要的是 PDF 文件，你手机里全是 JPG 照片。这个错位每个月把无数人逼去下载扫描 App，但其实完全不用装，更不用把身份证照片上传到陌生转换网站。手机浏览器就能在本地把 JPG 转成整齐的多页 PDF，一分钟搞定，安卓和 iPhone 都行。这篇讲多张照片合成一个 PDF 的方法、页面尺寸怎么选、为什么清晰的照片转完会变糊，以及顺序、命名、文件下载到哪这些决定提交观感的细节。',
        sections: [
          {
            heading: '四步把多张照片合成一个 PDF',
            paragraphs: [
              '在手机浏览器打开「JPG 转 PDF」，点击上传区域。iPhone 会弹出照片图库，安卓从相册或文件中选，多数机型长按开始多选。把每一页的照片一次全选上——每张照片成为 PDF 的一页，六页文件就是六张照片合成一个 PDF，不用一张张单独转。',
              '转换前排好顺序。点选顺序通常就是页面顺序，但手机选择器不一定按你点的顺序来，所以在页面上拖动缩略图排好，再扫一眼确认：第一页在最前，签字页在最后。这一步最容易被跳过，也最容易被审核的人看出来。然后选页面尺寸——国内和大多数国家选 A4，美国的学校公司选 Letter——点转换下载。',
              '提交前打开 PDF 逐页翻一遍：有没有横过来的页、边缘有没有被切掉、最小的字能不能看清。花三十秒检查，省得申请被退回再重拍一轮。',
            ],
            list: [
              '从相册或文件一次选好全部 JPG 照片。',
              '拖动缩略图排好页序——第一页在最前。',
              '选 A4 尺寸并转换。',
              '下载后逐页预览检查，再提交。',
            ],
          },
          {
            heading: '拍出好转换的照片',
            paragraphs: [
              '看不清的 PDF 大多源于没拍好的照片，转换工具救不回相机拍糊的东西。把文件平放在桌面上，光线均匀，手机正对文件上方、与页面平行拍，不要斜着拍——斜拍会一边清晰一边发虚，文字行还会变成梯形。让页面尽量占满画面，别把分辨率浪费在周围的桌面上。',
              '注意光线。顶灯会在光面纸上反光，还会把你的手影投到文字上；侧面窗户的光通常更柔和均匀。拍文件关掉闪光灯，它会让中间过曝、四角发暗。转换前把每张照片放大到最大检查：在自己屏幕上都看不清的小字，对方也看不清，现在重拍一页比全部重交快得多。',
            ],
          },
          {
            heading: '画质陷阱：为什么 PDF 比照片糊',
            paragraphs: [
              'JPG 本身已经压缩过，转换不可能把清晰度加回来——照片糊，页面就糊，没有例外。陷阱还有反方向的：有些转换网站和打印转 PDF 的路线会悄悄把照片缩小，一张清晰的 1200 万像素照片变成发软的页面。把图片原样嵌入的浏览器工具保留原始细节，所以同一张照片走不同路线，效果能差出一截。',
              '页面尺寸也影响观感。把一张小尺寸低分辨率截图硬撑到 A4 页面上，文字会变大变糊。截图、票据这类图，用贴合图片形状的页面往往更干净；正式文件则老老实实用 A4，因为接收方系统就是按 A4 打印预期的。',
            ],
          },
          {
            heading: 'iPhone 的 HEIC 照片和混合格式',
            paragraphs: [
              '新款 iPhone 默认把照片存为 HEIC，很多平台直接拒绝这个格式，上传失败还不说原因。三个解决办法：一是用「HEIC 转 PDF」工具直接接收这类照片；二是先把照片分享到「文件」应用，iOS 常常顺手转好格式；三是如果经常要交材料，在设置、相机、格式里选「兼容性最佳」，以后照片直接存 JPG。第三种多占一点存储，省掉反复转换的麻烦。',
              '真实提交很少只有一种格式：一张 JPG 扫描件、一张 PNG 截图、一张从网站存的 WebP 图。用通用的「图片转 PDF」一次批量处理，生成单个文档，不用逐个转格式再拼装。',
            ],
          },
          {
            heading: '手机自带方法 vs 浏览器工具，怎么选',
            paragraphs: [
              '手机自带两条不用装 App 的路线，实话实说也介绍一下。iPhone：把照片存到「文件」应用，按顺序选中，在更多菜单里选「创建 PDF」；或者选中照片点分享、打印，在预览上双指外张，就能以 PDF 打开。安卓：打开照片选打印，把打印机选为「另存为 PDF」——不过多数相册应用这样一次只能处理一张。',
              '一两张照片时自带方法最快。需要控制权时浏览器工具胜出：多张照片顺序有保证、页面尺寸可选、混合格式一个文档、结果不被悄悄缩小。而且照片留在手机上——转换在浏览器里完成，证件照、票据、证书从未上传到服务器。无论走哪条路，发送前把文件名改成有意义的，IMG_4021.pdf 这种名字对接收方毫无帮助。',
            ],
          },
          {
            heading: 'PDF 下载到哪了？找不到文件怎么办',
            paragraphs: [
              '这一步难住的人比转换本身还多。iPhone 用 Safari 下载的 PDF 在「文件」应用里，通常在下载文件夹——它不会出现在照片里，因为现在它是文档不是图片了。安卓用 Chrome 的话，看浏览器菜单的下载列表或文件管理应用。平台让你上传 PDF 时，在文件选择器里去同一个下载位置找。',
              '如果转出的 PDF 太大——十张原始分辨率照片能拼出 30MB，邮箱和平台都会拒收——再用「压缩 PDF」处理，或者下次拍文件时把相机分辨率调低一档。文字可读性下降得比照片观感慢得多，拍文件很少需要相机最高分辨率。',
            ],
          },
        ],
        faqs: [
          {
            question: '手机照片转 PDF 需要安装 App 吗？',
            answer:
              '不用。转换在手机浏览器里运行，iPhone 用 Safari、安卓用 Chrome，无需安装、免注册，PDF 无水印。',
          },
          {
            question: '多张照片能合成一个 PDF 吗？',
            answer:
              '可以。一次选多张 JPG，它们按你排好的缩略图顺序成为同一个 PDF 的连续页面。',
          },
          {
            question: '照片会被上传吗？',
            answer:
              '不会。转换在浏览器本地完成，证件照、票据、证书都留在手机上。页面加载完开飞行模式照样能转，就是证明。',
          },
          {
            question: '页面尺寸选 A4 还是 Letter？',
            answer:
              '国内和大多数国家选 A4 最稳妥；美国学校、公司、机构要求时选 US Letter。截图类图片用贴合图片形状的页面可能更干净。',
          },
          {
            question: 'iPhone 照片是 HEIC 不是 JPG 怎么办？',
            answer:
              '用「HEIC 转 PDF」工具直接转换，或者在设置、相机、格式里选「兼容性最佳」，以后新照片直接存 JPG。',
          },
          {
            question: '转好的 PDF 能直接发微信或邮件吗？',
            answer:
              '可以。下载的 PDF 就是普通文件，微信里从文件发送、邮件里作附件都行。发之前确认大小：照片多时文件可能几十 MB，超过邮箱上限先压缩，或者在微信里用文件方式发送避免被压缩成图片。',
          },
          {
            question: '照片看着挺清晰，转成 PDF 为什么糊了？',
            answer:
              '要么照片本身发虚——斜拍和反光是最常见原因——要么转换路线把图片缩小了。平放正对、光线均匀重拍，并用原样嵌入图片的转换工具。',
          },
        ],
      },
    },
  },
  {
    slug: 'how-to-extract-pages-from-pdf',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    relatedTools: ['extract-pages', 'split-pdf', 'compress-pdf', 'decrypt-pdf'],
    content: {
      en: {
        title: 'Extract Pages from a PDF: Send Only the Pages They Asked For (Free, No Upload)',
        description:
          'Extract specific pages from a PDF into one new file, free in your browser with no upload. Page-range syntax like 1, 3, 5-7, printed vs file page numbers, privacy checks, encrypted PDFs and what to do if the extract is still too big.',
        intro:
          'They asked for the signed page. Or this month of the bank statement. Or chapter 4 of a 200-page manual. What you have is the whole document, and sending all of it is the lazy option with real costs: the other side sees pages they were never meant to see, the attachment is bigger than it needs to be, and someone has to hunt for the two pages that matter. Extracting pages means picking exactly the pages you want and saving them as one new, smaller PDF, leaving the original untouched. This guide shows how to do it free in your browser — no upload, no account, no watermark — and covers the details that trip people up: how to write page ranges, why the printed page number is often not the file page number, and how to check the result before you send it.',
        sections: [
          {
            heading: 'Extract pages in four steps',
            paragraphs: [
              'Open the Extract Pages tool and add your PDF. It takes one file at a time, which is the right shape for this job: you are carving pages out of a single document, not combining several. The tool reads the file in your browser and shows a grid of page thumbnails with page numbers underneath. Click the pages you want — selected pages get a tick and a highlighted border — or type the page numbers into the box above the grid and press Apply. Typing is faster once you know the numbers; clicking is safer when you recognise pages by sight, like a signature page or a chart.',
              'Then press the extract button and download. You get one new PDF containing only the pages you picked, in their original order, named after your file with _extracted added. Your original PDF is not modified in any way, so if you picked the wrong pages you can simply run it again. There is no sign-up and no watermark, and because everything happens in the browser tab, the document is never uploaded to a server — a point that matters when the file is a contract or a statement.',
            ],
            list: [
              'Add one PDF — it is read locally, never uploaded.',
              'Pick pages — click thumbnails, or type numbers and press Apply.',
              'Extract — the selected pages become one new PDF.',
              'Download and check — open it and count the pages before sending.',
            ],
          },
          {
            heading: 'How to write page ranges: 1, 3, 5-7',
            paragraphs: [
              'The page box understands three things mixed together: single pages, ranges with a hyphen, and commas between them. Writing 1, 3, 5-7 gives you pages 1 and 3 plus pages 5, 6 and 7 — five pages in one file. Spaces after commas are optional. Two conveniences are built in: duplicate pages are removed automatically, so overlapping input like 1-5, 3-8 does not produce page 3 twice; and the result always follows the original document order, so typing 7, 1, 3 still produces pages 1, 3, 7 in that order. If you genuinely need a different order afterwards, that is a job for the Organize PDF tool, not for extraction.',
              'There are also odd and even shortcuts, as buttons above the grid and as words you can type. They exist for the classic double-sided scanning problem: fronts scanned in one pass, backs in another, or a document where only the odd pages carry content. Typing odd selects every odd page in the file, and it can be combined with explicit pages if needed.',
              'One limit to know about in very long documents: the first 50 pages get picture thumbnails, and pages beyond that appear as numbered tiles. You can still click those tiles, but for a 300-page report it is far quicker to type the range than to scroll and click. That is exactly what the page box is for.',
            ],
          },
          {
            heading: 'The printed page number trap',
            paragraphs: [
              'Here is the mistake that sends the wrong pages more often than any other. Many documents print page numbers on the pages themselves, and those printed numbers frequently do not match the position of the page inside the file. A report with a cover, a contents page and a preface might print “1” on what is actually the fourth page of the PDF. A scanned book chapter might carry the book’s original numbering, so printed page 142 sits at file position 9. Extraction tools — all of them — count from the first page of the file, because that is the only numbering the file itself knows.',
              'The reliable workflow is to open the PDF first, jump to the page you want, and note the page number your reader shows for it (the “7 / 42” counter), not the number printed in the footer. Use the reader’s number in the extract box. Then, after downloading, open the extracted file and confirm the first page is really the page you meant. Thirty seconds of checking beats sending page 142’s neighbour to your accountant.',
            ],
          },
          {
            heading: 'Why sending fewer pages is a privacy habit, not just tidiness',
            paragraphs: [
              'Consider what a full document reveals beyond the pages requested. A year of bank statements shows every transaction, balance and account number, when the landlord only asked for proof of one salary payment. A full employment contract shows salary, bonuses and clauses when the other side only needed the signed page. A medical file shows the whole history when only one lab result was requested. Once a file is sent, you cannot unsend the extra pages — they can be forwarded, saved and searched forever.',
              'Extracting first is the simplest form of data minimisation: the recipient gets what they asked for and nothing else. It also makes you look competent — a two-page file that opens straight onto the relevant page gets processed faster than a 60-page dump with a “see page 37” note. And because extraction here runs locally in your browser, the full sensitive document is not uploaded anywhere in the process either. You can prove that to yourself: load the page, switch on airplane mode, and extract anyway. If it works offline, nothing left your device.',
            ],
          },
          {
            heading: 'Extract, split or delete? Picking the right tool',
            paragraphs: [
              'These three get confused constantly, so here is the plain version. Extract Pages keeps the pages you list and puts them in one new file — use it when the pages you want are the minority, like 3 pages out of 60. Split PDF cuts one document into several separate files, one per range or mode — use it when a single scan actually contains several documents, like twelve monthly statements stapled into one PDF, and each piece needs to be its own file. Delete Pages keeps everything except the pages you list — use it when you want almost the whole document minus a blank page or an outdated appendix.',
              'Split PDF also has modes extraction does not: every page as its own file, odd and even pages as separate outputs, splitting into a set number of equal parts, and splitting at the document’s bookmarks so each chapter becomes a file. If your goal is one tidy file to send, extraction is almost always the answer; if your goal is many files to archive, split.',
            ],
          },
          {
            heading: 'Before you send: count, flip, rename',
            paragraphs: [
              'Open the extracted PDF and do three quick checks. First, count the pages and compare with what you intended — five pages requested should mean five pages in the file. Second, flip to the first and last page and confirm they are the right ones; off-by-one errors from the printed-number trap show up at the edges. Third, look at the file size. An extract is usually much smaller than the original, but a few scanned pages can still be several megabytes each.',
              'Then rename the file to say what it is: statement-june-2026.pdf or contract-signed-page.pdf tells the recipient everything, while document_extracted.pdf tells them nothing. Keep your original full document as the record copy — the extract is a sharing copy, and one day you may need the pages you left out.',
            ],
          },
          {
            heading: 'When extraction fails or the result is still too big',
            paragraphs: [
              'The most common failure is a password-protected PDF. Bank statements and payslips are often encrypted, and an encrypted file cannot be opened to take pages out of it. If you know the password — it is frequently your date of birth or an ID number the bank told you about — run the file through the Decrypt PDF tool first, then extract from the unlocked copy. Only do this with documents you have the right to open; the password exists to keep other people out, not to be guessed at.',
              'If the extracted pages are still too large for email or an upload portal, compress the extract rather than the original: fewer pages means compression has less to do and the result shrinks faster. A signed page or a single statement month rarely needs to be more than a megabyte or two once compressed. And if the pages you need are scattered through a huge scanned file and the browser struggles, work on a computer rather than a phone — very large files are limited by device memory, not by a paywall.',
            ],
          },
        ],
        faqs: [
          {
            question: 'How do I extract only certain pages from a PDF?',
            answer:
              'Add the PDF to the Extract Pages tool, click the page thumbnails you want or type them like 1, 3, 5-7 and press Apply, then extract and download. You get one new PDF with just those pages, in original order.',
          },
          {
            question: 'Is extracting pages free, with no watermark?',
            answer:
              'Yes. It is free, needs no account, and the downloaded PDF has no watermark. One PDF at a time, processed locally in your browser.',
          },
          {
            question: 'Will my original PDF be changed?',
            answer:
              'No. Extraction reads the original and writes a new file containing the selected pages. The source document stays exactly as it was.',
          },
          {
            question: 'Why did I get the wrong pages?',
            answer:
              'Almost always the printed-number trap: the number printed on the page differs from its position in the file because of covers and front matter. Use the page counter your PDF reader shows, then check the first and last page of the result.',
          },
          {
            question: 'Can I extract pages from a password-protected PDF?',
            answer:
              'Not directly — an encrypted file cannot be opened to remove pages. If you know the password and have the right to open the document, decrypt it first, then extract from the unlocked copy.',
          },
          {
            question: 'What is the difference between extract and split?',
            answer:
              'Extract puts the pages you list into one new PDF. Split cuts the document into several separate files, such as one file per chapter or every page on its own. Sending a few pages: extract. Archiving many pieces: split.',
          },
          {
            question: 'Are my files uploaded when I extract pages?',
            answer:
              'No. Extraction runs in your browser tab, so contracts and statements stay on your device. Load the page, disconnect from the internet, and it still works — that is the proof.',
          },
        ],
      },
      zh: {
        title: 'PDF只发其中几页怎么办？提取页面免费教程（不上传）',
        description:
          'PDF只需要发其中几页？免费在线提取页面合成一个新PDF，不上传、免注册、无水印。含页码写法1,3,5-7、印刷页码和文件页码对不上的坑、加密文件处理和提取后核对方法。',
        intro:
          '对方只要签字那一页，或者只要这个月的银行流水，或者只要两百页说明书里的第四章。你手里却是整份文件。整份发过去是最省事、也最吃亏的做法：对方看到了本不该看的页，附件比需要的大得多，还得自己在一堆页面里翻找真正要的那两页。提取页面，就是把你要的那几页单独拿出来，另存成一个更小的新 PDF，原文件一动不动。这篇讲怎么在浏览器里免费完成这件事——不上传、免注册、无水印——并把最容易踩的坑说清楚：页码怎么写、为什么页脚印的页码常常和文件里的实际页数对不上、提取完发送前要核对什么。',
        sections: [
          {
            heading: '四步提取出你要的几页',
            paragraphs: [
              '打开「提取页面」工具，添加你的 PDF。这个工具一次处理一个文件，正适合这个场景：你是从一份文档里取页，不是把几份拼起来。文件在浏览器本地被读取，页面会以缩略图网格显示，每张图下面标着页码。点选你要的页面，被选中的会出现对勾和高亮边框；也可以在网格上方的输入框里直接填页码，点「应用」。知道页码时打字最快；靠样子认页时点选更稳，比如签字页、带图表的那页，一眼就能认出来。',
              '然后点提取按钮下载。你得到的是一个只包含所选页面的新 PDF，页序和原文件一致，文件名是原名加 _extracted。原文件不会被修改，选错了重新提取一遍就行。免注册、无水印，而且全程在浏览器里完成，文件不上传到任何服务器——合同、流水这类文件，这一点尤其重要。',
            ],
            list: [
              '添加一个 PDF——本地读取，绝不上传。',
              '选页——点缩略图，或填页码后点「应用」。',
              '提取——所选页面合成一个新 PDF。',
              '下载核对——打开数一遍页数再发送。',
            ],
          },
          {
            heading: '页码怎么写：1, 3, 5-7',
            paragraphs: [
              '页码输入框认三种写法，可以混着用：单个页码、用连字符表示的区间、逗号分隔。写 1, 3, 5-7，得到的就是第 1 页、第 3 页，再加上第 5、6、7 页，一共五页一个文件。逗号后面加不加空格都行。还有两个省心的细节：重复页会自动去重，写成 1-5, 3-8 这种重叠的输入，第 3 页也不会出现两次；结果永远按原文件顺序排列，你写 7, 1, 3，出来的也是 1、3、7 的顺序。真需要调整页序，那是「整理 PDF」工具的活，不是提取时该做的事。',
              '另外还有奇数页、偶数页的快捷选择，网格上方有按钮，也可以直接在输入框里写 odd 或 even。它解决的是双面扫描的经典问题：正面扫一遍、反面扫一遍，或者文档只有奇数页有内容。填 odd 就是选中文件里所有奇数页，需要时还能和具体页码混写。',
              '长文档有个细节要知道：前 50 页显示图片缩略图，50 页之后显示的是带页码的方块，照样可以点选。但面对三百页的报告，滚动点选远不如直接填页码区间快——输入框就是为这种情况准备的。',
            ],
          },
          {
            heading: '最大的坑：页脚印的页码 ≠ 文件里的页码',
            paragraphs: [
              '发错页的原因里，这一个占了大头。很多文档页脚印着页码，而这个印刷页码经常和页面在文件中的实际位置对不上。一份报告有封面、目录、前言，印着「1」的那页其实是文件里的第 4 页；扫描的书本章节带着原书页码，印着 142 的那页在文件里可能只是第 9 页。所有提取工具数页码的方式都一样：从文件的第一页数起，因为这是文件自己唯一知道的编号。',
              '靠谱的做法是先打开 PDF，翻到你要的那页，看阅读器显示的页码计数（比如「7 / 42」里的 7），而不是页脚印的数字。把阅读器的页码填进提取框。下载后再打开提取出的文件，确认第一页确实是你要的那页。花三十秒核对，胜过把 142 页的邻居发给会计之后再解释。',
            ],
          },
          {
            heading: '只发几页是隐私习惯，不只是图整齐',
            paragraphs: [
              '想想整份文件多暴露了什么。一整年的银行流水里有每一笔交易、余额和账号，房东其实只要一笔工资到账的证明。整份劳动合同里有薪资、奖金和各种条款，对方其实只要签字页。整份病历里有全部就诊记录，对方其实只要一张化验单。文件一旦发出去，多发的页就收不回来了——可以被转发、保存、长期检索。',
              '先提取再发送，是最简单的数据最小化：对方拿到他要的，仅此而已。观感上也完全不同——一个打开就是正文的两页文件，处理速度远快于六十页的大文件加一句「看第 37 页」。而且这里提取在浏览器本地完成，整份敏感文件在处理过程中同样没有上传到任何地方。不信可以自己验证：页面加载完开飞行模式，照样能提取，就说明文件没离开过你的设备。',
            ],
          },
          {
            heading: '提取、拆分、删页，到底用哪个',
            paragraphs: [
              '这三个最容易混，一句话说清。「提取页面」保留你列出的页，合成一个新文件——你要的页是少数时用它，比如六十页里只要三页。「拆分 PDF」把一份文档切成多个独立文件，每个区间或每种模式一份——一个扫描件里其实粘着好几份材料时用它，比如十二个月的账单粘在一个 PDF 里，每份要单独成文件。「删除页面」保留除你列出之外的全部——你要几乎整份、只去掉空白页或过时附件时用它。',
              '拆分还有提取没有的模式：每页一个文件、奇偶页分别输出、平均切成指定份数、按文档书签切分让每一章成一个文件。目标是发一个整齐的小文件，几乎总是选提取；目标是归档成很多份，就选拆分。',
            ],
          },
          {
            heading: '发送前三件事：数页数、翻首尾、改文件名',
            paragraphs: [
              '打开提取出的 PDF 做三个快速检查。第一数页数，和你打算提取的对照——要五页，文件里就该是五页。第二翻到第一页和最后一页确认没拿错，印刷页码那个坑造成的错位最容易在首尾露馅。第三看文件大小：提取出的文件通常比原文件小很多，但几页扫描件每页仍可能好几 MB。',
              '然后把文件名改成能说明内容的样子：「2026年6月流水.pdf」「合同签字页.pdf」对方一看就懂，「document_extracted.pdf」什么都说明不了。原文件留好当存档底本——提取件是分享副本，哪天你可能还需要当初没发的那几页。',
            ],
          },
          {
            heading: '提取失败、或提取完还是太大怎么办',
            paragraphs: [
              '最常见的失败原因是文件加密。银行流水、工资单经常带密码，加密文件打不开，自然取不出页面。如果你知道密码——常见的是生日或银行告知过的证件号——先用「解密 PDF」工具解锁，再从解锁后的副本提取。前提是你有权打开这份文件；密码是用来挡外人的，不是用来猜的。',
              '提取出的几页还是超过邮箱或平台上限时，压缩提取件而不是原文件：页数少，压缩更快，效果也更明显。一页签字页或一个月的流水，压缩后很少需要超过一两 MB。如果要在巨大的扫描文件里挑散落的几页、手机浏览器吃力，就换电脑处理——超大文件受的是设备内存限制，不是付费墙。',
            ],
          },
        ],
        faqs: [
          {
            question: '怎么只提取 PDF 的其中几页？',
            answer:
              '把 PDF 添加到「提取页面」工具，点选缩略图，或填 1, 3, 5-7 这样的页码点「应用」，然后提取下载。得到的是一个只含这些页面、页序与原文件一致的新 PDF。',
          },
          {
            question: '提取页面免费吗？有水印吗？',
            answer:
              '免费，免注册，下载的 PDF 无水印。一次处理一个 PDF，在浏览器本地完成。',
          },
          {
            question: '原文件会被改动吗？',
            answer:
              '不会。提取是读取原文件、把所选页面写成新文件，原文档保持原样。',
          },
          {
            question: '为什么提取出来的页不对？',
            answer:
              '基本都是印刷页码的坑：页脚印的数字和页面在文件中的位置不一致，因为前面有封面目录。应该用阅读器显示的页码计数，提取后再核对首尾页。',
          },
          {
            question: '加密的 PDF 能提取页面吗？',
            answer:
              '不能直接提取，加密文件打不开就取不出页。如果你知道密码且有权打开，先解密，再从解锁副本提取。',
          },
          {
            question: '提取和拆分有什么区别？',
            answer:
              '提取把你列出的页合成一个新 PDF；拆分把文档切成多个独立文件，比如每章一份或每页一份。发几页用提取，归档多份用拆分。',
          },
          {
            question: '提取时文件会上传吗？',
            answer:
              '不会。提取在浏览器本地运行，合同流水都留在你的设备上。页面加载完断网照样能提取，就是证明。',
          },
        ],
      },
    },
  },
];

/**
 * Guides newest-first for index/listing pages: sort by datePublished
 * descending (dateModified breaks ties), so a newly added guide always
 * appears at the top of the list regardless of its position above.
 */
export const guidesByNewest: Guide[] = [...guides].sort(
  (a, b) =>
    b.datePublished.localeCompare(a.datePublished) ||
    b.dateModified.localeCompare(a.dateModified),
);

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function isGuideLocale(locale: string): locale is GuideLocale {
  return (GUIDE_LOCALES as readonly string[]).includes(locale);
}
