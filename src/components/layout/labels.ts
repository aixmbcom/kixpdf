import type { Locale } from '@/lib/i18n/config';

/**
 * Short UI labels that live outside the message catalogs (header/footer/home
 * chrome). Every locale must have an entry so non-English pages never fall
 * back to English wording.
 */
export interface ChromeLabels {
  guides: string;
  openStudio: string;
  resources: string;
  security: string;
  clientSide: string;
  filesNeverLeave: string;
  noUploads: string;
  privateSecure: string;
  compliance: string;
  terms: string;
  cookies: string;
}

export const chromeLabels: Record<Locale, ChromeLabels> = {
  en: { guides: 'Guides', openStudio: 'Open PDF Studio', resources: 'Resources', security: 'Security', clientSide: 'Client-side processing', filesNeverLeave: 'Files never leave your device', noUploads: 'No file uploads', privateSecure: '100% private & secure', compliance: 'Compliance', terms: 'Terms', cookies: 'Cookies' },
  ja: { guides: 'ガイド', openStudio: 'PDF Studioを開く', resources: 'リソース', security: 'セキュリティ', clientSide: 'ブラウザ内で処理', filesNeverLeave: 'ファイルは端末から出ません', noUploads: 'アップロードなし', privateSecure: '100%プライベートで安全', compliance: 'コンプライアンス', terms: '利用規約', cookies: 'Cookie' },
  ko: { guides: '가이드', openStudio: 'PDF Studio 열기', resources: '리소스', security: '보안', clientSide: '브라우저에서 처리', filesNeverLeave: '파일이 기기를 떠나지 않습니다', noUploads: '파일 업로드 없음', privateSecure: '100% 비공개·안전', compliance: '컴플라이언스', terms: '이용약관', cookies: '쿠키' },
  es: { guides: 'Guías', openStudio: 'Abrir PDF Studio', resources: 'Recursos', security: 'Seguridad', clientSide: 'Procesamiento en el navegador', filesNeverLeave: 'Tus archivos nunca salen de tu dispositivo', noUploads: 'Sin subidas de archivos', privateSecure: '100% privado y seguro', compliance: 'Cumplimiento', terms: 'Términos', cookies: 'Cookies' },
  fr: { guides: 'Guides', openStudio: 'Ouvrir PDF Studio', resources: 'Ressources', security: 'Sécurité', clientSide: 'Traitement dans le navigateur', filesNeverLeave: 'Vos fichiers ne quittent jamais votre appareil', noUploads: 'Aucun envoi de fichier', privateSecure: '100 % privé et sécurisé', compliance: 'Conformité', terms: 'Conditions', cookies: 'Cookies' },
  de: { guides: 'Anleitungen', openStudio: 'PDF Studio öffnen', resources: 'Ressourcen', security: 'Sicherheit', clientSide: 'Verarbeitung im Browser', filesNeverLeave: 'Dateien verlassen Ihr Gerät nie', noUploads: 'Kein Datei-Upload', privateSecure: '100 % privat & sicher', compliance: 'Compliance', terms: 'Nutzungsbedingungen', cookies: 'Cookies' },
  zh: { guides: '指南', openStudio: '进入 Studio 工作台', resources: '资源', security: '安全', clientSide: '浏览器本地处理', filesNeverLeave: '文件不离开你的设备', noUploads: '不上传文件', privateSecure: '100% 私密安全', compliance: '合规', terms: '服务条款', cookies: 'Cookie' },
  'zh-TW': { guides: '指南', openStudio: '進入 Studio 工作台', resources: '資源', security: '安全', clientSide: '瀏覽器本機處理', filesNeverLeave: '檔案不離開你的裝置', noUploads: '不上傳檔案', privateSecure: '100% 私密安全', compliance: '合規', terms: '服務條款', cookies: 'Cookie' },
  pt: { guides: 'Guias', openStudio: 'Abrir o PDF Studio', resources: 'Recursos', security: 'Segurança', clientSide: 'Processamento no navegador', filesNeverLeave: 'Os arquivos nunca saem do seu dispositivo', noUploads: 'Sem upload de arquivos', privateSecure: '100% privado e seguro', compliance: 'Conformidade', terms: 'Termos', cookies: 'Cookies' },
  ar: { guides: 'الأدلة', openStudio: 'فتح PDF Studio', resources: 'الموارد', security: 'الأمان', clientSide: 'المعالجة داخل المتصفح', filesNeverLeave: 'ملفاتك لا تغادر جهازك أبدًا', noUploads: 'لا يتم رفع الملفات', privateSecure: 'خصوصية وأمان 100%', compliance: 'الامتثال', terms: 'الشروط', cookies: 'ملفات تعريف الارتباط' },
  he: { guides: 'מדריכים', openStudio: 'פתיחת PDF Studio', resources: 'משאבים', security: 'אבטחה', clientSide: 'עיבוד בדפדפן', filesNeverLeave: 'הקבצים לא עוזבים את המכשיר', noUploads: 'ללא העלאת קבצים', privateSecure: '100% פרטי ומאובטח', compliance: 'תאימות', terms: 'תנאי שימוש', cookies: 'עוגיות' },
  it: { guides: 'Guide', openStudio: 'Apri PDF Studio', resources: 'Risorse', security: 'Sicurezza', clientSide: 'Elaborazione nel browser', filesNeverLeave: 'I file non lasciano mai il tuo dispositivo', noUploads: 'Nessun caricamento di file', privateSecure: '100% privato e sicuro', compliance: 'Conformità', terms: 'Termini', cookies: 'Cookie' },
  id: { guides: 'Panduan', openStudio: 'Buka PDF Studio', resources: 'Sumber Daya', security: 'Keamanan', clientSide: 'Diproses di browser', filesNeverLeave: 'File tidak pernah meninggalkan perangkat Anda', noUploads: 'Tanpa unggah file', privateSecure: '100% pribadi & aman', compliance: 'Kepatuhan', terms: 'Ketentuan', cookies: 'Cookie' },
  vi: { guides: 'Hướng dẫn', openStudio: 'Mở PDF Studio', resources: 'Tài nguyên', security: 'Bảo mật', clientSide: 'Xử lý trong trình duyệt', filesNeverLeave: 'Tệp không bao giờ rời khỏi thiết bị của bạn', noUploads: 'Không tải tệp lên', privateSecure: '100% riêng tư & an toàn', compliance: 'Tuân thủ', terms: 'Điều khoản', cookies: 'Cookie' },
  ro: { guides: 'Ghiduri', openStudio: 'Deschide PDF Studio', resources: 'Resurse', security: 'Securitate', clientSide: 'Procesare în browser', filesNeverLeave: 'Fișierele nu părăsesc niciodată dispozitivul', noUploads: 'Fără încărcare de fișiere', privateSecure: '100% privat și sigur', compliance: 'Conformitate', terms: 'Termeni', cookies: 'Cookie-uri' },
  pl: { guides: 'Poradniki', openStudio: 'Otwórz PDF Studio', resources: 'Zasoby', security: 'Bezpieczeństwo', clientSide: 'Przetwarzanie w przeglądarce', filesNeverLeave: 'Pliki nigdy nie opuszczają Twojego urządzenia', noUploads: 'Bez wysyłania plików', privateSecure: '100% prywatnie i bezpiecznie', compliance: 'Zgodność', terms: 'Regulamin', cookies: 'Pliki cookie' },
  cs: { guides: 'Návody', openStudio: 'Otevřít PDF Studio', resources: 'Zdroje', security: 'Zabezpečení', clientSide: 'Zpracování v prohlížeči', filesNeverLeave: 'Soubory nikdy neopustí vaše zařízení', noUploads: 'Bez nahrávání souborů', privateSecure: '100% soukromé a bezpečné', compliance: 'Soulad s předpisy', terms: 'Podmínky', cookies: 'Cookies' },
  hi: { guides: 'गाइड', openStudio: 'PDF Studio खोलें', resources: 'संसाधन', security: 'सुरक्षा', clientSide: 'ब्राउज़र में प्रोसेसिंग', filesNeverLeave: 'फ़ाइलें आपके डिवाइस से कभी बाहर नहीं जातीं', noUploads: 'कोई फ़ाइल अपलोड नहीं', privateSecure: '100% निजी और सुरक्षित', compliance: 'अनुपालन', terms: 'शर्तें', cookies: 'कुकीज़' },
};
