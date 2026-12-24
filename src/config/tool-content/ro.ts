/**
 * Romanian tool content for SEO
 * Detailed descriptions, how-to steps, use cases, and FAQs for all tools,
 * localized with Romanian search terms (îmbinare PDF, comprimare PDF,
 * convertire PDF în Word etc.)
 */

import { ToolContent } from '@/types/tool';

export const toolContentRo: Record<string, ToolContent> = {
'pdf-multi-tool': {
    title: 'Instrument PDF Multifuncțional Online Gratuit',
    metaDescription: 'Editor PDF all-in-one: îmbină, separă, organizează, șterge, rotește și extrage pagini într-un singur instrument puternic. Gratuit online, fără încărcare pe server — fișierele rămân în browser-ul tău.',
    keywords: ['instrument pdf multifuncțional', 'editor pdf online', 'îmbinare pdf online gratuit', 'separare pdf', 'organizare pagini pdf', 'pdf all in one'],
    description: `
      <p>Cu instrumentul PDF multifuncțional ar trebui să termini în câteva secunde, nu după instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF în zona de încărcare sau dă clic pentru a răsfoi și a selecta fișiere de pe dispozitivul tău.' },
      { step: 2, title: 'Alege operația', description: 'Alege dintre operațiile disponibile: îmbinare, separare, organizare, ștergere de pagini, rotire, adăugare de pagini goale sau extragere de pagini.' },
      { step: 3, title: 'Configurează opțiunile', description: 'Ajustează setările specifice operației alese, cum ar fi intervalele de pagini, unghiurile de rotire sau ordinea de îmbinare.' },
      { step: 4, title: 'Procesează și descarcă', description: 'Apasă butonul de procesare și descarcă PDF-ul modificat după finalizarea operației.' },
    ],
    useCases: [
      { title: 'Pregătirea documentelor', description: 'Pregătește documentele pentru depunere eliminând paginile inutile, reordonând conținutul și combinând mai multe fișiere.', icon: 'file-check' },
      { title: 'Asamblarea rapoartelor', description: 'Combină mai multe secțiuni de raport, adaugă pagini de copertă și organizează capitolele într-un singur document profesional.', icon: 'book-open' },
      { title: 'Gestionarea arhivelor', description: 'Separă fișierele mari de arhivă în secțiuni ușor de gestionat, extrage paginile relevante și reorganizează documentele vechi.', icon: 'archive' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Câte PDF-uri pot procesa simultan?', answer: 'Poți încărca și procesa până la 10 fișiere PDF simultan, cu o dimensiune totală maximă de 500 MB.' },
      { question: 'Semnele de carte se păstrează?', answer: 'Da, la îmbinarea PDF-urilor instrumentul păstrează semnele de carte existente și le poate combina opțional într-o structură unificată.' },
      { question: 'Există o limită de pagini?', answer: 'Nu există o limită strictă de pagini. Instrumentul poate gestiona documente cu sute de pagini, deși fișierele foarte mari pot dura mai mult.' },
    ],
  },
  'merge-pdf': {
    title: 'Îmbinare PDF Online Gratuit – Combină Fișiere',
    metaDescription: 'Combină mai multe fișiere PDF, imagini (JPG/PNG), documente Office (Word/Excel/PPT) și text într-un singur PDF. Instrument gratuit online, cu reordonare prin tragere și plasare.',
    keywords: ['îmbinare pdf online gratuit', 'combinare pdf', 'unire pdf', 'combină fișiere pdf', 'imagini în pdf', 'word în pdf îmbinare', 'îmbină pdf-uri', 'îmbinare fișiere online'],
    description: `
      <p>Această pagină are un singur scop: să îmbine și să combine fișierele tale în PDF, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele', description: 'Trage și plasează PDF-uri, imagini (JPG/PNG), documente Office (Word/Excel/PPT) sau fișiere text în zona de încărcare.' },
      { step: 2, title: 'Stabilește ordinea', description: 'Trage cardurile fișierelor pentru a le aranja în ordinea dorită. Pentru imagini vezi previzualizări în timp real.' },
      { step: 3, title: 'Îmbină și descarcă', description: 'Apasă butonul de îmbinare pentru a converti și combina automat toate fișierele într-un singur PDF, apoi descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Arhivare mixtă', description: 'Combină contracte, fotografii ale actelor de identitate, chitanțe și notițe într-un dosar complet de arhivă.', icon: 'briefcase' },
      { title: 'Consolidarea rapoartelor de afaceri', description: 'Îmbină analize Word, tabele financiare Excel și slide-uri PowerPoint într-un singur raport.', icon: 'file-text' },
      { title: 'Asamblarea portofoliilor', description: 'Combină mai multe imagini de design (JPG/PNG) și descrieri textuale într-un portofoliu profesional îngrijit.', icon: 'image' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Ce formate de fișiere pot combina?', answer: 'Poți combina fișiere PDF standard, imagini (JPG, PNG, WebP, BMP, SVG), documente Office (Word .docx/.doc, Excel .xlsx/.xls, PowerPoint .pptx/.ppt) și fișiere text (.txt, .md).' },
      { question: 'Câte fișiere pot îmbina simultan?', answer: 'Poți îmbina până la 100 de fișiere simultan, cu o dimensiune totală de până la 500 MB.' },
      { question: 'Fișierele care nu sunt PDF își păstrează calitatea vizuală?', answer: 'Da! Imaginile și documentele sunt randate la rezoluție mare și încadrate pe pagini standard, fără compresie cu pierderi.' },
      { question: 'Pot îmbina PDF-uri protejate cu parolă?', answer: 'PDF-urile protejate cu parolă trebuie mai întâi decriptate. Folosește instrumentul nostru de decriptare PDF pentru a elimina parola înainte de îmbinare.' },
    ],
  },
  'rotate-custom': {
    title: 'Rotire PDF la Unghi Personalizat Online Gratuit',
    metaDescription: 'Rotește paginile PDF la orice unghi. Rotire personalizată precisă pentru îndreptarea documentelor scanate. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['rotire pdf unghi personalizat', 'îndreptare pdf scanat', 'rotire pagini pdf', 'întoarcere pdf online'],
    description: `
      <p>Vrei să rotești paginile la un unghi exact, fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă fișierul PDF care conține paginile pe care vrei să le rotești.' },
      { step: 2, title: 'Setează unghiul de rotire', description: 'Introdu gradul exact de rotire pentru fiecare pagină sau setează un unghi comun pentru toate paginile.' },
      { step: 3, title: 'Previzualizează și ajustează', description: 'Folosește previzualizarea în timp real pentru a te asigura că paginile sunt perfect aliniate.' },
      { step: 4, title: 'Aplică și descarcă', description: 'Apasă pe Rotire pentru a aplica modificările și descarcă PDF-ul îndreptat.' },
    ],
    useCases: [
      { title: 'Documente scanate', description: 'Îndreaptă paginile scanate care au intrat în scanner strâmb.', icon: 'scan' },
      { title: 'Desene tehnice', description: 'Ajustează cu precizie orientarea diagramelor și planurilor tehnice.', icon: 'ruler' },
      { title: 'Machete creative', description: 'Creează machete unice rotind paginile la unghiuri artistice precise.', icon: 'pen-tool' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot roti cu zecimale, de exemplu 45,5 grade?', answer: 'Momentan instrumentul acceptă grade întregi, dar lucrăm la activarea preciziei cu zecimale.' },
      { question: 'Afectează acest lucru conținutul paginii?', answer: 'Conținutul este rotit vizual. Dimensiunea paginii se ajustează automat pentru a cuprinde conținutul rotit.' },
      { question: 'Pot roti o singură pagină?', answer: 'Da, poți seta un unghi de rotire personalizat pentru orice pagină individuală, lăsându-le pe celelalte neschimbate.' },
    ],
  },
  'grid-combine': {
    title: 'Combinare PDF în Grilă Online Gratuit',
    metaDescription: 'Combină mai multe fișiere PDF pe pagini unice, cu o machetă flexibilă în grilă. Aranjează 2, 4, 6, 9 sau mai multe PDF-uri pe pagină, cu borduri și spațiere. Instrument gratuit online.',
    keywords: ['combinare pdf în grilă', 'îmbinare pdf grilă', 'colaj pdf', 'mai multe pdf-uri pe o pagină', 'pdf n-up', 'combină pdf-uri în grilă'],
    description: `
      <p>Combinarea PDF-urilor în grilă ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele PDF', description: 'Încarcă două sau mai multe fișiere PDF pe care vrei să le combini. Le poți reordona cum dorești.' },
      { step: 2, title: 'Alege macheta în grilă', description: 'Selectează macheta dorită (de exemplu 2x2 pentru 4 fișiere pe pagină, 3x3 pentru 9 fișiere pe pagină).' },
      { step: 3, title: 'Personalizează aspectul', description: 'Ajustează setări precum dimensiunea paginii (A4, Letter), orientarea, spațierea dintre elemente și bordurile.' },
      { step: 4, title: 'Combină și descarcă', description: 'Apasă „Combină PDF-urile” pentru a genera documentul cu noua machetă în grilă și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Comparație vizuală', description: 'Pune versiuni diferite ale unui design sau document una lângă alta, pe o singură pagină, pentru o comparație ușoară.', icon: 'layout-grid' },
      { title: 'Tipărirea materialelor de curs', description: 'Combină mai multe documente scurte sau slide-uri pe o singură foaie pentru a economisi costurile de tipărire.', icon: 'printer' },
      { title: 'Crearea portofoliilor', description: 'Prezintă mai multe fișiere de proiect într-o privire de ansamblu curată și organizată, în grilă.', icon: 'image' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Prin ce diferă de N-Up?', answer: 'N-Up ia pagini dintr-un SINGUR PDF și le pune pe o foaie. Combinarea în grilă ia MAI MULTE fișiere PDF DIFERITE și le pune pe o foaie.' },
      { question: 'Câte fișiere pot combina?', answer: 'Poți combina până la 100 de fișiere, în funcție de memoria browser-ului, dar machete precum 4x4 cuprind până la 16 fișiere pe pagină.' },
      { question: 'Pot adăuga borduri?', answer: 'Da, poți adăuga borduri în jurul fiecărui fișier PDF și poți personaliza culoarea bordurii.' },
    ],
  },
  'split-pdf': {
    title: 'Separare PDF Online Gratuit – Divizează PDF',
    metaDescription: 'Separă fișierele PDF în mai multe documente. Extrage pagini specifice sau împarte după intervale de pagini. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['separare pdf online gratuit', 'divizare pdf', 'împărțire pdf', 'extragere pagini pdf', 'separă pdf în pagini'],
    description: `
      <p>Această pagină are un singur scop: să separe PDF-ul tău, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a răsfoi și a selecta fișierul pe care vrei să-l separi.' },
      { step: 2, title: 'Alege metoda de separare', description: 'Alege cum separi: după intervale de pagini, extragi pagini specifice sau separi la intervale regulate.' },
      { step: 3, title: 'Definește intervalele de pagini', description: 'Introdu numerele paginilor sau intervalele pe care vrei să le extragi (de exemplu 1-5, 8, 10-15).' },
      { step: 4, title: 'Separă și descarcă', description: 'Apasă Separă pentru a crea noile fișiere PDF și descarcă-le individual sau ca arhivă ZIP.' },
    ],
    useCases: [
      { title: 'Extragerea capitolelor', description: 'Separă o carte sau un manual în capitole individuale, pentru citire sau distribuire mai ușoară.', icon: 'book' },
      { title: 'Separarea scanărilor combinate', description: 'Împarte un document scanat în lot în fișiere individuale pentru fiecare document original.', icon: 'copy' },
      { title: 'Crearea materialelor de curs', description: 'Extrage slide-uri sau pagini specifice dintr-o prezentare pentru a crea materiale concentrate.', icon: 'presentation' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot separa un PDF în pagini individuale?', answer: 'Da, poți separa un PDF în fișiere cu câte o singură pagină alegând opțiunea „Separă fiecare pagină”.' },
      { question: 'Ce se întâmplă cu semnele de carte la separare?', answer: 'Semnele de carte care cad în intervalul de pagini extras se păstrează în fișierele PDF rezultate.' },
      { question: 'Pot separa PDF-uri protejate cu parolă?', answer: 'Trebuie mai întâi să decriptezi PDF-ul cu instrumentul nostru de decriptare PDF, înainte de separare.' },
    ],
  },
  'compress-pdf': {
    title: 'Comprimare PDF Online Gratuit',
    metaDescription: 'Redu dimensiunea fișierului PDF păstrând calitatea. Compresor PDF gratuit online pentru fișiere mai mici, fără încărcare — fișierele rămân în browser-ul tău.',
    keywords: ['comprimare pdf online gratuit', 'reducere dimensiune pdf', 'compresor pdf', 'micșorare pdf', 'optimizare pdf'],
    description: `
      <p>Vrei să comprimi un PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul pe care vrei să-l comprimi.' },
      { step: 2, title: 'Alege nivelul de comprimare', description: 'Selectează nivelul preferat de comprimare: Mic (cea mai bună calitate), Mediu (echilibrat) sau Mare (cea mai mică dimensiune).' },
      { step: 3, title: 'Comprimă și descarcă', description: 'Apasă Comprimă pentru a reduce dimensiunea fișierului, apoi descarcă PDF-ul optimizat.' },
    ],
    useCases: [
      { title: 'Atașamente de e-mail', description: 'Redu dimensiunea PDF-ului pentru a respecta limitele atașamentelor și a asigura o livrare mai rapidă.', icon: 'mail' },
      { title: 'Publicare pe web', description: 'Optimizează PDF-urile pentru descărcare de pe web, pentru timpi de încărcare mai buni și o experiență mai plăcută.', icon: 'globe' },
      { title: 'Optimizarea stocării', description: 'Comprimă documentele arhivate pentru a economisi spațiu pe disc, păstrându-le accesibile.', icon: 'hard-drive' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Cu cât pot reduce dimensiunea fișierului?', answer: 'Rezultatele comprimării variază în funcție de conținutul PDF-ului. PDF-urile cu multe imagini pot fi adesea reduse cu 50-80%, în timp ce PDF-urile doar cu text pot avea reduceri mai mici.' },
      { question: 'Comprimarea afectează calitatea textului?', answer: 'Textul rămâne clar și lizibil la toate nivelurile de comprimare. Doar imaginile și graficele sunt afectate.' },
      { question: 'Pot comprima mai multe PDF-uri simultan?', answer: 'Da, poți încărca și comprima până la 10 fișiere PDF simultan.' },
    ],
  },
  'edit-pdf': {
    title: 'Editare PDF Online Gratuit',
    metaDescription: 'Editează direct textul și imaginile din PDF, online. Dă clic pe paragrafe pentru a le edita pe loc, cu reașezare în timp real, înlocuiește imagini și caută și înlocuiește în tot documentul.',
    keywords: ['editare pdf online gratuit', 'editor pdf', 'editare text pdf', 'modificare pdf online', 'editor pdf pe loc', 'modifică text pdf'],
    description: `
      <p>Editarea unui PDF ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul pe care vrei să-l editezi.' },
      { step: 2, title: 'Dă clic pentru a edita textul direct', description: 'Dă clic sau dublu clic pe orice paragraf sau titlu pentru a începe editarea, cu reașezarea textului în timp real.' },
      { step: 3, title: 'Formatează și modifică imaginile', description: 'Ajustează tipografia din panoul de inspecție sau dă clic dreapta pe imagini pentru a le înlocui ori întoarce.' },
      { step: 4, title: 'Salvează și descarcă', description: 'Apasă Salvează modificările în bara de instrumente din dreapta sus pentru a exporta PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Corectarea greșelilor de tipar', description: 'Corectează greșeli, nume, date sau prețuri direct în documentul original, fără să deschizi fișierele sursă.', icon: 'edit-3' },
      { title: 'Căutare și înlocuire globală', description: 'Caută cuvinte-cheie în toate paginile și înlocuiește-le fără probleme, pe loc.', icon: 'search' },
      { title: 'Actualizarea graficelor și siglelor', description: 'Înlocuiește siglele, diagramele sau semnăturile învechite cu imagini nou încărcate.', icon: 'image' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot edita direct textul existent din PDF?', answer: 'Da! Editorul permite editarea directă a conținutului. Dă clic pe orice bloc de text sau paragraf existent pentru a scrie, șterge și reformata, cu reașezare în timp real.' },
      { question: 'Pot adăuga în continuare adnotări, ștampile și semnături?', answer: 'Da! Folosește oricând comutatorul de mod din antet pentru a trece la modul clasic de adnotare, pentru ștampile, desen liber și formulare.' },
      { question: 'Fișierele mele rămân private și sigure?', answer: 'Absolut. Toată decodarea PDF, gruparea textului, reașezarea și îmbinarea fluxurilor rulează integral în browser-ul tău local, prin WebAssembly.' },
    ],
  },
  'jpg-to-pdf': {
    title: 'Convertire JPG în PDF Online Gratuit',
    metaDescription: 'Convertește imagini JPG în PDF. Combină mai multe fișiere JPG într-un singur document PDF. Gratuit online, fără încărcare — fișierele rămân în browser-ul tău.',
    keywords: ['convertire jpg în pdf', 'jpeg în pdf', 'jpg în pdf online gratuit', 'imagine în pdf', 'fotografie în pdf'],
    description: `
      <p>Această pagină are un singur scop: să convertească JPG în PDF, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă imaginile JPG', description: 'Trage și plasează fișierele JPG sau dă clic pentru a selecta imagini de pe dispozitivul tău.' },
      { step: 2, title: 'Aranjează și configurează', description: 'Reordonează imaginile trăgându-le și selectează dimensiunea paginii și opțiunile de orientare.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Apasă Convertește pentru a crea PDF-ul și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Albume foto', description: 'Creează albume foto PDF din poze de vacanță sau de la evenimente, pentru distribuire ușoară.', icon: 'image' },
      { title: 'Scanarea documentelor', description: 'Convertește fotografiile făcute cu telefonul documentelor în fișiere PDF propriu-zise.', icon: 'camera' },
      { title: 'Crearea portofoliilor', description: 'Adună lucrări de fotografie sau mostre de design într-un portofoliu PDF profesional.', icon: 'folder' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Câte imagini pot converti?', answer: 'Poți converti până la 100 de imagini JPG într-un singur document PDF.' },
      { question: 'Calitatea imaginii se păstrează?', answer: 'Da, imaginile sunt încorporate la calitatea lor originală. Le poți comprima opțional pentru a reduce dimensiunea fișierului.' },
      { question: 'Pot seta dimensiuni diferite de pagină pentru imagini diferite?', answer: 'Instrumentul aplică o dimensiune uniformă de pagină tuturor paginilor. Fiecare imagine este scalată pentru a se încadra în dimensiunea aleasă, păstrând raportul de aspect.' },
    ],
  },
  'sign-pdf': {
    title: 'Semnare PDF Online Gratuit',
    metaDescription: 'Adaugă semnături electronice pe documentele PDF. Desenează, tastează sau încarcă semnătura ta. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['semnare pdf online gratuit', 'semnătură electronică pdf', 'semnează pdf', 'semnătură digitală pdf', 'adaugă semnătură pdf'],
    description: `
      <p>Vrei să semnezi un PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul pe care trebuie să-l semnezi.' },
      { step: 2, title: 'Creează-ți semnătura', description: 'Desenează semnătura cu mouse-ul sau cu degetul, tastează-ți numele pentru a genera o semnătură sau încarcă o imagine cu semnătura. Poți scana și o fotografie a unei semnături scrise pe hârtie.' },
      { step: 3, title: 'Plasează și ajustează', description: 'Dă clic pe document pentru a plasa semnătura, apoi trage-o pentru a o poziționa și redimensiona după nevoie.' },
      { step: 4, title: 'Salvează și descarcă', description: 'Apasă Salvează pentru a aplica semnătura și descarcă PDF-ul semnat.' },
    ],
    useCases: [
      { title: 'Semnarea contractelor', description: 'Semnează contracte și acorduri electronic, fără tipărire și scanare.', icon: 'file-signature' },
      { title: 'Completarea formularelor', description: 'Adaugă-ți semnătura pe cereri, formulare de consimțământ și documente oficiale.', icon: 'clipboard' },
      { title: 'Fluxuri de aprobare', description: 'Semnează documente ca parte a proceselor de revizuire și aprobare.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Semnătura electronică are valoare juridică?', answer: 'Semnăturile electronice sunt recunoscute legal în majoritatea țărilor. Totuși, unele documente pot necesita tipuri specifice de semnături digitale. Verifică reglementările locale.' },
      { question: 'Îmi pot salva semnătura pentru utilizare ulterioară?', answer: 'Da, îți poți salva semnătura în stocarea locală a browser-ului pentru acces rapid la semnarea documentelor viitoare.' },
      { question: 'Pot adăuga mai multe semnături într-un document?', answer: 'Da, poți adăuga câte semnături ai nevoie, poziționând fiecare independent, pe orice pagină.' },
    ],
  },
  'crop-pdf': {
    title: 'Decupare PDF Online Gratuit',
    metaDescription: 'Decupează paginile PDF pentru a elimina marginile și zonele nedorite. Taie documentele PDF cu precizie. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['decupare pdf online gratuit', 'tăiere margini pdf', 'redimensionare pagini pdf', 'decupează pdf', 'taie pdf online'],
    description: `
      <p>Decuparea unui PDF ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul pe care vrei să-l decupezi.' },
      { step: 2, title: 'Definește zona de decupare', description: 'Trage mânerele de decupare pentru a defini zona pe care vrei s-o păstrezi sau introdu măsurători precise.' },
      { step: 3, title: 'Aplică pe pagini', description: 'Alege să aplici decuparea pe toate paginile sau selectează paginile specifice de decupat.' },
      { step: 4, title: 'Decupează și descarcă', description: 'Apasă Decupează pentru a aplica modificările și descarcă PDF-ul decupat.' },
    ],
    useCases: [
      { title: 'Eliminarea marginilor', description: 'Taie marginile excesive din documentele scanate sau din PDF-urile cu borduri mari.', icon: 'maximize-2' },
      { title: 'Concentrarea pe conținut', description: 'Decupează pentru a evidenția zone specifice de conținut, eliminând anteturile, subsolurile sau barele laterale.', icon: 'target' },
      { title: 'Standardizarea paginilor', description: 'Fă toate paginile de aceeași dimensiune decupându-le la mărimi uniforme.', icon: 'square' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Decuparea elimină definitiv conținutul?', answer: 'Da, decuparea elimină conținutul din afara zonei decupate. Asigură-te că păstrezi o copie de rezervă a fișierului original.' },
      { question: 'Pot decupa pagini diferite în mod diferit?', answer: 'Da, poți aplica setări de decupare diferite paginilor individuale sau grupurilor de pagini.' },
      { question: 'Decuparea afectează calitatea textului?', answer: 'Nu, decuparea elimină doar zonele din afara limitei de decupare. Conținutul rămas își păstrează calitatea originală.' },
    ],
  },
  'extract-pages': {
    title: 'Extragere Pagini PDF Online Gratuit',
    metaDescription: 'Extrage pagini specifice din fișierele PDF. Selectează și salvează pagini individuale ca documente noi. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['extragere pagini pdf', 'salvare pagini pdf', 'copiere pagini pdf', 'extrage pagini din pdf online'],
    description: `
      <p>Această pagină are un singur scop: să extragă paginile de care ai nevoie, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul din care vrei să extragi pagini.' },
      { step: 2, title: 'Selectează paginile', description: 'Dă clic pe miniaturile paginilor pentru a le selecta sau introdu numerele și intervalele de pagini în câmpul de introducere.' },
      { step: 3, title: 'Extrage și descarcă', description: 'Apasă Extrage pentru a crea un PDF nou cu paginile selectate și descarcă-l.' },
    ],
    useCases: [
      { title: 'Crearea extraselor', description: 'Extrage paginile relevante din rapoarte sau cărți pentru a crea documente de referință concentrate.', icon: 'file-minus' },
      { title: 'Distribuirea conținutului specific', description: 'Scoate pagini specifice pentru a le distribui fără să trimiți întregul document.', icon: 'share-2' },
      { title: 'Arhivarea paginilor importante', description: 'Extrage și salvează paginile-cheie din documente pentru arhivare pe termen lung.', icon: 'archive' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot extrage pagini neconsecutive?', answer: 'Da, poți selecta orice combinație de pagini, fie consecutive, fie răspândite în tot documentul.' },
      { question: 'Semnele de carte se păstrează?', answer: 'Semnele de carte care indică paginile extrase se păstrează în noul document.' },
      { question: 'Pot extrage pagini din mai multe PDF-uri?', answer: 'Acest instrument lucrează cu câte un PDF. Pentru a combina pagini din mai multe PDF-uri, folosește instrumentul de îmbinare PDF.' },
    ],
  },
  'organize-pdf': {
    title: 'Organizare Pagini PDF Online Gratuit',
    metaDescription: 'Reordonează, dublează și șterge pagini PDF. Trage și plasează pentru a-ți reorganiza documentele. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['organizare pagini pdf', 'reordonare pagini pdf', 'rearanjare pdf online', 'organizează pdf gratuit'],
    description: `
      <p>Vrei să organizezi un PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul pe care vrei să-l organizezi.' },
      { step: 2, title: 'Rearanjează paginile', description: 'Trage miniaturile paginilor pentru a le reordona. Dă clic pe butoanele de dublare sau ștergere de pe fiecare pagină, după nevoie.' },
      { step: 3, title: 'Salvează și descarcă', description: 'Apasă Salvează pentru a aplica modificările și descarcă PDF-ul reorganizat.' },
    ],
    useCases: [
      { title: 'Corectarea ordinii paginilor', description: 'Corectează ordinea paginilor scanate sau combinate greșit.', icon: 'arrow-up-down' },
      { title: 'Crearea unei ordini personalizate', description: 'Aranjează paginile într-o secvență specifică pentru prezentări sau rapoarte.', icon: 'list' },
      { title: 'Eliminarea paginilor nedorite', description: 'Șterge paginile goale, duplicatele sau conținutul irelevant din documente.', icon: 'trash-2' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot dubla pagini?', answer: 'Da, poți dubla orice pagină și poți plasa copia oriunde în document.' },
      { question: 'Există o funcție de anulare?', answer: 'Da, poți anula și reface modificările. Poți reveni oricând și la ordinea originală.' },
      { question: 'Pot organiza mai multe PDF-uri împreună?', answer: 'Acest instrument lucrează cu câte un PDF. Pentru a combina și organiza mai multe PDF-uri, îmbină-le mai întâi cu instrumentul de îmbinare PDF.' },
    ],
  },
  'delete-pages': {
    title: 'Ștergere Pagini PDF Online Gratuit',
    metaDescription: 'Elimină paginile nedorite din fișierele PDF. Selectează și șterge ușor pagini specifice. Gratuit online, fără încărcare — fișierele rămân în browser-ul tău.',
    keywords: ['ștergere pagini pdf', 'eliminare pagini pdf', 'șterge pagini din pdf online gratuit', 'elimină pagini din pdf'],
    description: `
      <p>Ștergerea paginilor ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul din care vrei să ștergi pagini.' },
      { step: 2, title: 'Selectează paginile de șters', description: 'Dă clic pe miniaturile paginilor pentru a le marca pentru ștergere sau introdu numerele paginilor în câmpul de introducere.' },
      { step: 3, title: 'Șterge și descarcă', description: 'Apasă Șterge pentru a elimina paginile selectate și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Eliminarea paginilor goale', description: 'Curăță documentele eliminând paginile goale incluse din greșeală.', icon: 'file-x' },
      { title: 'Eliminarea conținutului sensibil', description: 'Șterge paginile care conțin informații confidențiale înainte de a distribui documentele.', icon: 'shield' },
      { title: 'Simplificarea documentelor', description: 'Elimină paginile învechite sau irelevante pentru a crea documente mai concentrate.', icon: 'filter' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot recupera paginile șterse?', answer: 'Ștergerea este permanentă în fișierul rezultat. Păstrează o copie de rezervă a documentului original dacă s-ar putea să ai nevoie de pagini mai târziu.' },
      { question: 'Pot șterge mai multe pagini simultan?', answer: 'Da, poți selecta și șterge mai multe pagini simultan.' },
      { question: 'Ștergerea paginilor afectează semnele de carte?', answer: 'Semnele de carte care indică paginile șterse vor fi eliminate. Cele către paginile rămase se păstrează.' },
    ],
  },
  'bookmark': {
    title: 'Editare Semne de Carte PDF Online Gratuit',
    metaDescription: 'Adaugă, editează și gestionează semnele de carte din PDF. Creează o structură de navigare pentru documentele tale. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['semne de carte pdf', 'editare semne de carte', 'adăugare semne de carte pdf', 'navigare pdf', 'cuprins pdf'],
    description: `
      <p>Această pagină are un singur scop: să editeze semnele de carte, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul pe care vrei să-l editezi.' },
      { step: 2, title: 'Gestionează semnele de carte', description: 'Adaugă semne de carte noi, editează-le pe cele existente sau trage-le pentru a reorganiza ierarhia.' },
      { step: 3, title: 'Salvează și descarcă', description: 'Apasă Salvează pentru a aplica modificările și descarcă PDF-ul cu semnele de carte actualizate.' },
    ],
    useCases: [
      { title: 'Crearea navigării', description: 'Adaugă semne de carte documentelor lungi pentru a ajuta cititorii să ajungă rapid la secțiunile specifice.', icon: 'navigation' },
      { title: 'Organizarea capitolelor', description: 'Creează o structură ierarhică de semne de carte care oglindește organizarea pe capitole a documentului tău.', icon: 'book-open' },
      { title: 'Îmbunătățirea accesibilității', description: 'Adaugă semne de carte pentru a face documentele mai accesibile și mai ușor de folosit.', icon: 'accessibility' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot crea semne de carte imbricate?', answer: 'Da, poți crea o structură ierarhică, cu semne de carte părinte și copil.' },
      { question: 'Pot importa semne de carte dintr-un fișier?', answer: 'Da, poți importa structuri de semne de carte din fișiere JSON sau text.' },
      { question: 'Semnele de carte funcționează în toate cititoarele PDF?', answer: 'Da, semnele de carte sunt o funcție standard PDF, acceptată de toate cititoarele PDF importante.' },
    ],
  },
  'table-of-contents': {
    title: 'Cuprins PDF Online Gratuit',
    metaDescription: 'Generează un cuprins pentru PDF-ul tău. Creează navigare accesibilă prin clic din semnele de carte. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['cuprins pdf', 'generator cuprins pdf', 'index pdf', 'adaugă cuprins în pdf'],
    description: `
      <p>Vrei un cuprins fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Configurează cuprinsul', description: 'Alege să-l generezi din semnele de carte sau să creezi intrări personalizate. Selectează stilul și opțiunile de poziționare.' },
      { step: 3, title: 'Generează și descarcă', description: 'Apasă Generează pentru a crea cuprinsul și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Lucrări academice', description: 'Adaugă un cuprins profesional tezelor, dizertațiilor și lucrărilor de cercetare.', icon: 'graduation-cap' },
      { title: 'Rapoarte de afaceri', description: 'Creează rapoarte ușor de parcurs, cu liste clare de secțiuni pentru părțile interesate.', icon: 'bar-chart' },
      { title: 'Manuale de utilizare', description: 'Generează cuprinsuri cuprinzătoare pentru documentația tehnică și ghidurile de utilizare.', icon: 'book' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot personaliza aspectul cuprinsului?', answer: 'Da, poți alege dintre diferite stiluri, fonturi și machete pentru cuprinsul tău.' },
      { question: 'Unde este inserat cuprinsul?', answer: 'Implicit, cuprinsul este inserat la începutul documentului, dar poți alege o altă locație.' },
      { question: 'Intrările din cuprins sunt accesibile prin clic?', answer: 'Da, fiecare intrare este un link accesibil prin clic, care te duce la pagina corespunzătoare.' },
    ],
  },
  'page-numbers': {
    title: 'Numere de Pagină PDF Online Gratuit',
    metaDescription: 'Adaugă numere de pagină documentelor PDF. Personalizează poziția, formatul și numărul de pornire. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['numere de pagină pdf', 'adăugare numere de pagină', 'numerotare pagini pdf', 'paginare pdf online'],
    description: `
      <p>Adăugarea numerelor de pagină ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Configurează numerotarea', description: 'Alege poziția, formatul, numărul de pornire și paginile care vor fi numerotate.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Apasă Aplică pentru a adăuga numerele de pagină și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Documente profesionale', description: 'Adaugă numere de pagină rapoartelor, propunerilor și documentelor de afaceri.', icon: 'file-text' },
      { title: 'Lucrări academice', description: 'Numerotează paginile conform cerințelor de formatare academică.', icon: 'graduation-cap' },
      { title: 'Documente juridice', description: 'Adaugă paginare corespunzătoare contractelor și dosarelor juridice.', icon: 'scale' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot sări peste prima pagină?', answer: 'Da, poți specifica ce pagini să fie numerotate și care să fie sărite, cum ar fi paginile de titlu sau copertele.' },
      { question: 'Ce formate de numere sunt disponibile?', answer: 'Poți folosi cifre arabe (1, 2, 3), cifre romane (i, ii, iii sau I, II, III) sau litere (a, b, c).' },
      { question: 'Pot adăuga formatul „Pagina X din Y”?', answer: 'Da, poți include numărul total de pagini în formatul de numerotare.' },
    ],
  },
  'add-watermark': {
    title: 'Adăugare Filigran PDF Online Gratuit',
    metaDescription: 'Adaugă filigrane text sau imagine fișierelor PDF. Protejează-ți și marchează-ți documentele cu brandul tău. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['filigran pdf', 'adăugare filigran în pdf', 'watermark pdf online gratuit', 'protejare pdf cu filigran', 'ștampilă filigran pdf'],
    description: `
      <p>Această pagină are un singur scop: să adauge un filigran, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Creează filigranul', description: 'Introdu text sau încarcă o imagine pentru filigran. Ajustează poziția, dimensiunea, opacitatea și rotirea.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Apasă Aplică pentru a adăuga filigranul și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Protejarea documentelor', description: 'Adaugă filigrane „Confidențial” sau „Ciornă” pentru a indica starea documentului.', icon: 'shield' },
      { title: 'Marcarea documentelor cu brandul', description: 'Adaugă sigle sau nume de companie documentelor oficiale.', icon: 'award' },
      { title: 'Mențiune de drepturi de autor', description: 'Adaugă informații despre drepturile de autor pentru a proteja proprietatea intelectuală.', icon: 'copyright' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot folosi o imagine ca filigran?', answer: 'Da, poți încărca imagini PNG, JPG sau SVG pentru a le folosi ca filigrane.' },
      { question: 'Pot face filigranul semitransparent?', answer: 'Da, poți ajusta opacitatea de la complet transparent la complet opac.' },
      { question: 'Pot aplica filigrane diferite pe pagini diferite?', answer: 'Instrumentul aplică același filigran paginilor selectate. Pentru filigrane diferite, procesează documentul de mai multe ori.' },
    ],
  },
  'header-footer': {
    title: 'Antet și Subsol PDF Online Gratuit',
    metaDescription: 'Adaugă anteturi și subsoluri documentelor PDF. Include numere de pagină, date și text personalizat. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['antet și subsol pdf', 'antet pdf', 'subsol pdf', 'adăugare antet și subsol în pdf online'],
    description: `
      <p>Vrei antet și subsol fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Configurează antetul și subsolul', description: 'Introdu text pentru zonele de antet și subsol. Adaugă numere de pagină, date sau text personalizat.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Apasă Aplică pentru a adăuga anteturile și subsolurile și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Documente de afaceri', description: 'Adaugă numele companiei și numerele de pagină documentelor profesionale.', icon: 'briefcase' },
      { title: 'Documente juridice', description: 'Include numere de dosar, date și trimiteri la pagini în dosarele juridice.', icon: 'scale' },
      { title: 'Lucrări academice', description: 'Adaugă anteturi curente cu titlul lucrării și numele autorului.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Pot avea anteturi diferite pe paginile pare și impare?', answer: 'Da, poți configura conținut diferit pentru paginile pare și cele impare.' },
      { question: 'Pot include data curentă?', answer: 'Da, poți insera câmpuri dinamice de dată care afișează data curentă.' },
      { question: 'Pot sări antetul și subsolul pe anumite pagini?', answer: 'Da, poți specifica ce pagini să aibă antet și subsol și care să fie sărite.' },
    ],
  },
  'invert-colors': {
    title: 'Inversare Culori PDF Online Gratuit',
    metaDescription: 'Inversează culorile PDF-ului pentru citire în modul întunecat. Convertește documentele în culori negative. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['inversare culori pdf', 'pdf mod întunecat', 'pdf negativ', 'inversează culorile pdf online'],
    description: `
      <p>Inversarea culorilor ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Alege dacă inversezi tot conținutul sau păstrezi imaginile.' },
      { step: 3, title: 'Inversează și descarcă', description: 'Apasă Inversează pentru a procesa documentul și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Citire pe timp de noapte', description: 'Creează versiuni în mod întunecat ale documentelor, pentru citire confortabilă noaptea.', icon: 'moon' },
      { title: 'Reducerea oboselii ochilor', description: 'Inversează documentele luminoase pentru a reduce oboseala ochilor la citire îndelungată.', icon: 'eye' },
      { title: 'Economii la tipărire', description: 'Inversează documentele pentru a reduce consumul de cerneală la tipărirea ciornelor.', icon: 'printer' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Imaginile vor fi și ele inversate?', answer: 'Implicit, da. Poți alege să păstrezi imaginile originale, inversând doar textul și fundalurile.' },
      { question: 'Pot inversa doar anumite pagini?', answer: 'Da, poți selecta ce pagini să fie inversate.' },
      { question: 'Inversarea este reversibilă?', answer: 'Poți inversa documentul din nou pentru a reveni aproximativ la culorile originale.' },
    ],
  },
  'background-color': {
    title: 'Culoare de Fundal PDF Online Gratuit',
    metaDescription: 'Schimbă culoarea de fundal a PDF-ului. Adaugă fundaluri colorate paginilor documentului. Gratuit online, fără încărcare — fișierele rămân în browser-ul tău.',
    keywords: ['culoare fundal pdf', 'schimbare fundal pdf', 'pdf colorat', 'culoare pagină pdf online'],
    description: `
      <p>Această pagină are un singur scop: să schimbe culoarea de fundal, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele bazate pe încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce păstrează paginile sensibile private și te scutește de așteptarea la coada unui server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Alege culoarea', description: 'Selectează o culoare de fundal cu selectorul de culori sau introdu un cod hex.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Apasă Aplică pentru a adăuga fundalul și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Îmbunătățirea lizibilității', description: 'Adaugă un fundal crem deschis sau sepia pentru a reduce oboseala ochilor.', icon: 'eye' },
      { title: 'Marcarea documentelor cu brandul', description: 'Folosește culorile brandului ca fundal pentru materialele de marketing.', icon: 'palette' },
      { title: 'Evidențierea secțiunilor', description: 'Folosește culori de fundal diferite pentru a distinge secțiunile documentului.', icon: 'layers' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Fundalul va acoperi conținutul existent?', answer: 'Nu, fundalul este adăugat în spatele conținutului existent, păstrând tot textul și imaginile.' },
      { question: 'Pot folosi culori diferite pentru pagini diferite?', answer: 'Va trebui să procesezi documentul de mai multe ori pentru culori diferite pe pagini diferite.' },
      { question: 'Pot elimina un fundal existent?', answer: 'Acest instrument adaugă fundaluri. Pentru a elimina fundaluri, s-ar putea să ai nevoie de instrumentul de editare PDF.' },
    ],
  },
  'text-color': {
    title: 'Schimbare Culoare Text PDF Online Gratuit',
    metaDescription: 'Schimbă culoarea textului în documentele PDF. Modifică culoarea întregului conținut text. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['schimbare culoare text pdf', 'culoare text pdf', 'modificare culoare text', 'recolorează textul pdf online'],
    description: `
      <p>Vrei să schimbi culoarea textului fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browser-ului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Deoarece totul este procesat local pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor de identitate nu îți părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori următorul fișier îți ajunge în căsuța de e-mail — pune-o la semne de carte și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Alege culoarea', description: 'Selectează o nouă culoare pentru text cu selectorul de culori sau introdu un cod hex.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Apasă Aplică pentru a schimba culoarea textului și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Îmbunătățirea contrastului', description: 'Schimbă culoarea textului pentru a îmbunătăți lizibilitatea pe fundal.', icon: 'contrast' },
      { title: 'Coerența brandului', description: 'Actualizează culorile textului pentru a respecta ghidurile de brand.', icon: 'palette' },
      { title: 'Accesibilitate', description: 'Ajustează culorile textului pentru a îndeplini cerințele de contrast pentru accesibilitate.', icon: 'accessibility' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Tot textul va fi schimbat?', answer: 'Da, instrumentul schimbă culoarea tuturor elementelor de text din document.' },
      { question: 'Pot schimba doar un text anume?', answer: 'Acest instrument schimbă tot textul. Pentru modificări selective, folosește instrumentul de editare PDF.' },
      { question: 'Textul formatat (îngroșat, cursiv) se păstrează?', answer: 'Da, formatarea textului se păstrează; se schimbă doar culoarea.' },
    ],
  },
  'add-stamps': {
    title: 'Adăugare Ștampile PDF Online Gratuit',
    metaDescription: 'Adaugă ștampile documentelor PDF. Folosește ștampile prestabilite sau personalizate pentru aprobare, revizuire și altele. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['ștampile pdf', 'adăugare ștampilă în pdf', 'ștampilă de aprobare pdf', 'ștampilă pdf online gratuit'],
    description: `
      <p>Adăugarea ștampilelor ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără să-ți faci cont.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau distribuit. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic pentru a selecta documentul.' },
      { step: 2, title: 'Selectează ștampila', description: 'Alege o ștampilă prestabilită sau încarcă o imagine personalizată de ștampilă.' },
      { step: 3, title: 'Poziționează și aplică', description: 'Dă clic pentru a plasa ștampila, ajustează poziția și dimensiunea, apoi descarcă.' },
    ],
    useCases: [
      { title: 'Aprobarea documentelor', description: 'Adaugă ștampile „Aprobat” sau „Respins” documentelor din fluxurile de revizuire.', icon: 'check-circle' },
      { title: 'Indicarea stării', description: 'Marchează documentele ca „Ciornă”, „Final” sau „Confidențial”.', icon: 'tag' },
      { title: 'Controlul calității', description: 'Adaugă ștampile de control al calității pentru a indica finalizarea inspecției sau revizuirii.', icon: 'clipboard-check' },
    ],
    faq: [
      { question: 'Este instrumentul cu adevărat gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browser-ul tău, așa că fișierele nu îți părăsesc niciodată dispozitivul.' },
      { question: 'Ce ștampile prestabilite sunt disponibile?', answer: 'Presetările includ Aprobat, Respins, Ciornă, Final, Confidențial, Copie și altele.' },
      { question: 'Pot încărca ștampile personalizate?', answer: 'Da, poți încărca imagini PNG sau JPG pentru a le folosi ca ștampile personalizate.' },
      { question: 'Pot adăuga mai multe ștampile într-un document?', answer: 'Da, poți adăuga mai multe ștampile și le poți poziționa pe fiecare independent.' },
    ],
  },

'remove-annotations': {
    title: 'Eliminare adnotări PDF online gratuit',
    metaDescription: 'Elimină adnotările din fișierele PDF. Șterge comentariile, evidențierile și marcajele. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['eliminare adnotări pdf', 'ștergere comentarii pdf', 'eliminare evidențieri pdf', 'curățare pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să elimine adnotările rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau fă clic pentru a selecta documentul.' },
      { step: 2, title: 'Alege tipurile de adnotări', description: 'Selectează ce tipuri de adnotări vrei să elimini: comentarii, evidențieri, linkuri etc.' },
      { step: 3, title: 'Elimină și descarcă', description: 'Fă clic pe Elimină pentru a șterge adnotările și a descărca PDF-ul curat.' },
    ],
    useCases: [
      { title: 'Finalizarea documentelor', description: 'Elimină comentariile de revizuire și marcajele înainte de a publica documentul final.', icon: 'file-check' },
      { title: 'Protecția confidențialității', description: 'Șterge comentariile care ar putea conține informații sensibile înainte de a trimite fișierul.', icon: 'shield' },
      { title: 'Distribuire curată', description: 'Creează copii curate ale documentelor adnotate, gata de distribuit.', icon: 'copy' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce tipuri de adnotări pot fi eliminate?', answer: 'Pot fi eliminate comentariile, evidențierile, sublinierile, tăierile, notițele adezive, ștampilele și linkurile.' },
      { question: 'Pot păstra unele adnotări?', answer: 'Da, poți alege ce tipuri de adnotări elimini și pe care le păstrezi.' },
      { question: 'Se poate reveni asupra eliminării?', answer: 'Nu, eliminarea adnotărilor este permanentă. Păstrează o copie a originalului dacă ai nevoie de el.' },
    ],
  },

  'form-filler': {
    title: 'Completare formular PDF online gratuit',
    metaDescription: 'Completează formulare PDF online. Umple formulare PDF interactive fără să le printezi. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['completare formular pdf', 'completează pdf online', 'formular pdf interactiv', 'completare pdf gratuit'],
    description: `
      <p>Ai de completat un formular PDF și nu vrei să instalezi programe sau să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, completează câmpurile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un formular în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă formularul PDF', description: 'Trage și plasează formularul PDF sau fă clic pentru a selecta fișierul.' },
      { step: 2, title: 'Completează formularul', description: 'Fă clic pe câmpuri pentru a scrie text, a bifa căsuțe sau a alege opțiuni.' },
      { step: 3, title: 'Salvează și descarcă', description: 'Fă clic pe Salvează pentru a păstra datele introduse și a descărca formularul completat.' },
    ],
    useCases: [
      { title: 'Formulare de înscriere', description: 'Completează cereri de angajare, cereri de autorizație și formulare de înregistrare.', icon: 'clipboard' },
      { title: 'Formulare fiscale', description: 'Completează electronic documente fiscale și formulare financiare.', icon: 'file-text' },
      { title: 'Contracte', description: 'Completează formularele de contract cu datele tale înainte de semnare.', icon: 'file-signature' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Îmi pot salva progresul?', answer: 'Da, poți salva formularele completate parțial și continua mai târziu.' },
      { question: 'Ce înseamnă aplatizarea formularului?', answer: 'Aplatizarea transformă câmpurile formularului în conținut static, astfel încât nu mai pot fi editate.' },
      { question: 'Formularele XFA sunt acceptate?', answer: 'Da, instrumentul acceptă atât AcroForms standard, cât și formulare XFA.' },
    ],
  },

  'form-creator': {
    title: 'Creare formular PDF completabil online gratuit',
    metaDescription: 'Creează formulare PDF completabile. Adaugă câmpuri de text, căsuțe de bifat și liste derulante în documente. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['creare formular pdf', 'formular pdf completabil', 'pdf completabil online', 'adăugare câmpuri formular pdf'],
    description: `
      <p>Crearea unui formular PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau fă clic pentru a selecta documentul pe care vrei să îl transformi în formular.' },
      { step: 2, title: 'Adaugă câmpuri de formular', description: 'Alege tipurile de câmpuri din bara de instrumente și fă clic pentru a le plasa pe document.' },
      { step: 3, title: 'Configurează și salvează', description: 'Setează proprietățile câmpurilor, apoi salvează și descarcă formularul PDF completabil.' },
    ],
    useCases: [
      { title: 'Formulare de înscriere', description: 'Creează cereri de angajare, formulare de membru și înregistrări completabile.', icon: 'user-plus' },
      { title: 'Sondaje', description: 'Construiește sondaje și chestionare interactive pentru colectarea datelor.', icon: 'clipboard-list' },
      { title: 'Formulare de comandă', description: 'Creează formulare de comandă cu câmpuri pentru cantități și căsuțe de bifat.', icon: 'shopping-cart' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce tipuri de câmpuri pot adăuga?', answer: 'Câmpuri de text, căsuțe de bifat, butoane radio, liste derulante, selectoare de dată și câmpuri de semnătură.' },
      { question: 'Pot face câmpurile obligatorii?', answer: 'Da, poți marca câmpurile ca obligatorii și poți adăuga reguli de validare.' },
      { question: 'Pot adăuga calcule?', answer: 'La câmpurile numerice pot fi adăugate calcule simple, precum suma și media.' },
    ],
  },

  'remove-blank-pages': {
    title: 'Eliminare pagini goale PDF online gratuit',
    metaDescription: 'Detectează și elimină automat paginile goale din documentele PDF. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['eliminare pagini goale pdf', 'ștergere pagini goale', 'curățare pdf', 'eliminare pagini albe pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să elimine paginile goale rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau fă clic pentru a selecta documentul.' },
      { step: 2, title: 'Ajustează pragul', description: 'Setează pragul de detectare a paginilor goale, dacă e nevoie (valoarea implicită merge pentru majoritatea documentelor).' },
      { step: 3, title: 'Elimină și descarcă', description: 'Fă clic pe Elimină pentru a șterge paginile goale și a descărca PDF-ul curățat.' },
    ],
    useCases: [
      { title: 'Curățarea documentelor scanate', description: 'Elimină paginile goale din documentele scanate în lot.', icon: 'scan' },
      { title: 'Eliminarea separatoarelor', description: 'Șterge paginile separatoare goale din documentele îmbinate.', icon: 'minus' },
      { title: 'Reducerea dimensiunii fișierului', description: 'Elimină paginile goale inutile ca să micșorezi documentul.', icon: 'minimize-2' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Cum funcționează detectarea paginilor goale?', answer: 'Instrumentul analizează conținutul paginilor și le consideră goale pe cele cu conținut vizibil minim sau inexistent.' },
      { question: 'Pot vedea dinainte ce pagini vor fi eliminate?', answer: 'Da, paginile goale detectate sunt evidențiate pentru verificare înainte de eliminare.' },
      { question: 'Ce se întâmplă dacă o pagină are doar antet sau subsol?', answer: 'Poți ajusta pragul ca să decizi dacă paginile cu conținut minim sunt considerate goale.' },
    ],
  },

  'image-to-pdf': {
    title: 'Imagine în PDF online gratuit',
    metaDescription: 'Convertește orice imagine în PDF. Acceptă formatele JPG, PNG, WebP, BMP, TIFF, SVG și HEIC. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['imagine în pdf', 'convertire imagine în pdf', 'poză în pdf', 'fotografie în pdf'],
    description: `
      <p>Vrei să transformi o imagine în PDF fără să instalezi programe și fără să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un fișier în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă imaginile', description: 'Trage și plasează imagini în orice format acceptat sau fă clic pentru a selecta fișierele.' },
      { step: 2, title: 'Aranjează și configurează', description: 'Reordonează imaginile și alege dimensiunea paginii și orientarea.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul și a descărca rezultatul.' },
    ],
    useCases: [
      { title: 'Colecții de fotografii', description: 'Combină fotografii din surse diferite într-un singur album PDF.', icon: 'images' },
      { title: 'Documente cu formate mixte', description: 'Convertește imagini din formate diferite într-un PDF unitar.', icon: 'file-stack' },
      { title: 'Crearea arhivelor', description: 'Creează arhive PDF din colecții de imagini, pentru păstrare pe termen lung.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce formate de imagine sunt acceptate?', answer: 'Sunt acceptate formatele JPG, JPEG, PNG, WebP, BMP, TIFF, TIF, SVG, HEIC și HEIF.' },
      { question: 'Pot amesteca formate diferite de imagine?', answer: 'Da, poți combina imagini din formate diferite într-un singur PDF.' },
      { question: 'Calitatea imaginii se păstrează?', answer: 'Da, imaginile sunt incluse la calitatea lor originală, dacă nu alegi tu să le comprimi.' },
    ],
  },

  'png-to-pdf': {
    title: 'PNG în PDF online gratuit',
    metaDescription: 'Convertește imagini PNG în PDF. Păstrează transparența și combină mai multe fișiere PNG. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['png în pdf', 'convertire png în pdf', 'convertor png', 'imagine transparentă în pdf'],
    description: `
      <p>Convertirea PNG în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele PNG', description: 'Trage și plasează imaginile PNG sau fă clic pentru a selecta fișierele.' },
      { step: 2, title: 'Aranjează și configurează', description: 'Reordonează imaginile și alege opțiunile pentru dimensiunea paginii.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul și a-l descărca.' },
    ],
    useCases: [
      { title: 'Portofoliu grafic', description: 'Adună grafica și designurile PNG într-un portofoliu profesionist.', icon: 'palette' },
      { title: 'Documentație cu capturi de ecran', description: 'Transformă capturile de ecran în documentație PDF.', icon: 'monitor' },
      { title: 'Colecții de logo-uri', description: 'Creează cataloage PDF cu logo-uri și elemente de identitate vizuală.', icon: 'award' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Transparența se păstrează?', answer: 'Da, transparența PNG este păstrată în PDF-ul rezultat.' },
      { question: 'Ce se întâmplă cu animațiile PNG?', answer: 'PNG-urile animate sunt convertite ca imagini statice, folosind primul cadru.' },
      { question: 'Pot seta o culoare de fundal?', answer: 'Da, poți alege o culoare de fundal pentru zonele transparente.' },
    ],
  },

  'webp-to-pdf': {
    title: 'WebP în PDF online gratuit',
    metaDescription: 'Convertește imagini WebP în PDF. Convertire modernă de format, cu păstrarea calității. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['webp în pdf', 'convertire webp în pdf', 'convertor webp', 'imagine web în pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să convertească WebP în PDF rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele WebP', description: 'Trage și plasează imaginile WebP sau fă clic pentru a selecta fișierele.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Aranjează imaginile și alege dimensiunea paginii și orientarea.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul.' },
    ],
    useCases: [
      { title: 'Arhivarea conținutului web', description: 'Convertește imaginile de pe web în PDF, pentru arhivare offline.', icon: 'globe' },
      { title: 'Pregătirea pentru printare', description: 'Convertește imaginile WebP în PDF pentru a le printa.', icon: 'printer' },
      { title: 'Standardizarea formatului', description: 'Transformă WebP-ul modern într-un PDF compatibil universal.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce este formatul WebP?', answer: 'WebP este un format modern de imagine, dezvoltat de Google, care oferă o compresie superioară pentru imaginile web.' },
      { question: 'Calitatea se păstrează?', answer: 'Da, convertirea păstrează calitatea originală a imaginii.' },
      { question: 'Pot converti WebP animat?', answer: 'Fișierele WebP animate sunt convertite ca imagini statice.' },
    ],
  },

  'svg-to-pdf': {
    title: 'SVG în PDF online gratuit',
    metaDescription: 'Convertește grafica vectorială SVG în PDF. Păstrează scalabilitatea și calitatea. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['svg în pdf', 'convertire svg în pdf', 'vector în pdf', 'grafică scalabilă în pdf'],
    description: `
      <p>Vrei să transformi SVG în PDF fără să instalezi programe și fără să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un fișier în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele SVG', description: 'Trage și plasează fișierele SVG sau fă clic pentru a le selecta.' },
      { step: 2, title: 'Configurează setările', description: 'Alege dimensiunea paginii și opțiunile de aranjare.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul vectorial.' },
    ],
    useCases: [
      { title: 'Convertirea logo-urilor', description: 'Convertește logo-uri SVG în PDF pentru materiale printate.', icon: 'award' },
      { title: 'Desene tehnice', description: 'Convertește exporturi CAD și ilustrații tehnice în PDF.', icon: 'ruler' },
      { title: 'Colecții de pictograme', description: 'Creează cataloage PDF cu seturi de pictograme și grafică.', icon: 'grid' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Calitatea vectorială se păstrează?', answer: 'Da, calitatea vectorială a SVG-ului este păstrată integral în PDF-ul rezultat.' },
      { question: 'Pot converti SVG-uri complexe?', answer: 'Da, sunt acceptate SVG-uri complexe, cu degradeuri, filtre și efecte.' },
      { question: 'Ce se întâmplă cu fonturile încorporate?', answer: 'Fonturile încorporate în fișierele SVG sunt păstrate în PDF.' },
    ],
  },

  'bmp-to-pdf': {
    title: 'BMP în PDF online gratuit',
    metaDescription: 'Convertește imagini bitmap BMP în PDF. Acceptă formatul vechi, cu păstrarea calității. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['bmp în pdf', 'convertire bmp în pdf', 'bitmap în pdf', 'convertor bmp'],
    description: `
      <p>Convertirea BMP în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele BMP', description: 'Trage și plasează imaginile BMP sau fă clic pentru a selecta fișierele.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Aranjează imaginile și alege setările paginii.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul.' },
    ],
    useCases: [
      { title: 'Convertirea fișierelor vechi', description: 'Transformă fișierele BMP vechi în formatul modern PDF.', icon: 'history' },
      { title: 'Capturi de ecran Windows', description: 'Convertește capturile bitmap din Windows în PDF.', icon: 'monitor' },
      { title: 'Modernizarea arhivelor', description: 'Actualizează arhivele vechi de imagini la formatul PDF.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Dimensiunea fișierului se va reduce?', answer: 'Da, fișierele BMP sunt de obicei comprimate considerabil la convertirea în PDF.' },
      { question: 'Calitatea se păstrează?', answer: 'Da, calitatea imaginii este menținută în timpul convertirii.' },
      { question: 'Ce adâncimi de culoare BMP sunt acceptate?', answer: 'Sunt acceptate toate adâncimile standard de culoare BMP, inclusiv 24 de biți și 32 de biți.' },
    ],
  },

  'psd-to-pdf': {
    title: 'PSD în PDF online gratuit',
    metaDescription: 'Convertește fișiere Adobe Photoshop (PSD) în format PDF. Acceptă mai multe fișiere și păstrează calitatea imaginii. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['psd în pdf', 'convertire psd în pdf', 'photoshop în pdf', 'convertor psd', 'adobe psd în pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să convertească PSD în PDF rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele PSD', description: 'Trage și plasează fișierele PSD sau PSB ori fă clic pentru a le selecta de pe dispozitiv.' },
      { step: 2, title: 'Aranjează ordinea', description: 'Trage miniaturile fișierelor pentru a le pune în ordinea dorită.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a reda PSD-urile și a descărca documentul PDF.' },
    ],
    useCases: [
      { title: 'Partajarea designurilor', description: 'Trimite designuri Photoshop clienților sau colegilor care nu au Photoshop.', icon: 'share-2' },
      { title: 'Crearea portofoliului', description: 'Adună-ți lucrările de design într-un portofoliu PDF profesionist.', icon: 'layout' },
      { title: 'Pregătirea pentru printare', description: 'Convertește designurile în PDF pentru printare.', icon: 'printer' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Am nevoie de Photoshop instalat?', answer: 'Nu, instrumentul funcționează integral în browser, fără Adobe Photoshop.' },
      { question: 'Straturile se păstrează?', answer: 'Instrumentul redă starea vizibilă a PSD-ului (imaginea compozită). Straturile individuale sunt aplatizate în PDF.' },
      { question: 'Care este dimensiunea maximă a fișierului?', answer: 'Poți încărca fișiere de până la 100 MB fiecare. PSD-urile mari pot dura puțin la procesare.' },
    ],
  },

  'heic-to-pdf': {
    title: 'HEIC în PDF online gratuit',
    metaDescription: 'Convertește fotografiile HEIC de pe iPhone în PDF. Convertirea formatului de imagine Apple, fără bătăi de cap. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['heic în pdf', 'convertire heic în pdf', 'poză iphone în pdf', 'imagine apple în pdf'],
    description: `
      <p>Vrei să transformi HEIC în PDF fără să instalezi programe și fără să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un fișier în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele HEIC', description: 'Trage și plasează fotografiile HEIC sau fă clic pentru a selecta fișierele.' },
      { step: 2, title: 'Aranjează fotografiile', description: 'Reordonează fotografiile și alege setările paginii.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul.' },
    ],
    useCases: [
      { title: 'Albume foto iPhone', description: 'Creează albume PDF din fotografiile de pe iPhone, gata de trimis.', icon: 'smartphone' },
      { title: 'Scanarea documentelor', description: 'Convertește scanările de documente de pe iPhone în format PDF.', icon: 'scan' },
      { title: 'Partajare între platforme', description: 'Convertește HEIC în PDF pentru compatibilitate universală.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce este formatul HEIC?', answer: 'HEIC (High Efficiency Image Container) este formatul de imagine Apple care oferă o compresie mai bună decât JPEG.' },
      { question: 'Fotografiile Live sunt acceptate?', answer: 'Fotografiile Live sunt convertite ca imagini statice, folosind cadrul cheie.' },
      { question: 'Datele EXIF se păstrează?', answer: 'Metadatele fotografiei pot fi, opțional, păstrate sau eliminate în timpul convertirii.' },
    ],
  },

  'tiff-to-pdf': {
    title: 'TIFF în PDF online gratuit',
    metaDescription: 'Convertește imagini TIFF în PDF. Acceptă fișiere TIFF cu mai multe pagini și convertire de înaltă calitate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['tiff în pdf', 'convertire tiff în pdf', 'tif în pdf', 'tiff multipagină'],
    description: `
      <p>Convertirea TIFF în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele TIFF', description: 'Trage și plasează fișierele TIFF sau fă clic pentru a le selecta.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Alege setările paginii și opțiunile de compresie.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul.' },
    ],
    useCases: [
      { title: 'Documente scanate', description: 'Convertește scanările de înaltă calitate din TIFF în PDF.', icon: 'scan' },
      { title: 'Grafică profesională', description: 'Convertește grafica TIFF profesională pentru distribuire.', icon: 'image' },
      { title: 'Convertirea arhivelor', description: 'Transformă arhivele TIFF într-un format PDF mai accesibil.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'TIFF-urile cu mai multe pagini sunt acceptate?', answer: 'Da, fișierele TIFF cu mai multe pagini sunt convertite automat în PDF-uri cu mai multe pagini.' },
      { question: 'Calitatea se păstrează?', answer: 'Da, calitatea TIFF este păstrată integral în PDF-ul rezultat.' },
      { question: 'Ce compresie se folosește?', answer: 'Poți alege între opțiuni de compresie fără pierderi și cu pierderi.' },
    ],
  },

  'txt-to-pdf': {
    title: 'Text în PDF online gratuit',
    metaDescription: 'Convertește fișiere text simple în PDF. Personalizează fonturile, marginile și aspectul paginii. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['txt în pdf', 'text în pdf', 'convertire fișier text în pdf', 'text simplu în pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să convertească textul în PDF rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul text', description: 'Trage și plasează fișierul .txt sau fă clic pentru a-l selecta.' },
      { step: 2, title: 'Personalizează formatarea', description: 'Alege fontul, dimensiunea, marginile și setările paginii.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul formatat.' },
    ],
    useCases: [
      { title: 'Documentație de cod', description: 'Convertește fișierele de cod sursă în PDF pentru documentație.', icon: 'code' },
      { title: 'Arhive de jurnale', description: 'Convertește fișierele jurnal (log) în PDF pentru arhivare.', icon: 'file-text' },
      { title: 'Convertirea notițelor', description: 'Transformă notițele în text simplu în documente PDF formatate.', icon: 'sticky-note' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce fonturi sunt disponibile?', answer: 'Sunt disponibile mai multe fonturi, inclusiv fonturi monospace pentru cod.' },
      { question: 'Încadrarea rândurilor este automată?', answer: 'Da, rândurile lungi sunt încadrate automat ca să încapă în pagină.' },
      { question: 'Pot păstra formatarea?', answer: 'Spațiile și indentarea din textul original sunt păstrate.' },
    ],
  },

  'json-to-pdf': {
    title: 'JSON în PDF online gratuit',
    metaDescription: 'Convertește fișiere JSON în PDF formatat. Evidențiere de sintaxă și rezultat structurat. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['json în pdf', 'convertire json în pdf', 'vizualizator json', 'formator json'],
    description: `
      <p>Vrei să transformi JSON în PDF fără să instalezi programe și fără să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un fișier în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul JSON', description: 'Trage și plasează fișierul .json sau fă clic pentru a-l selecta.' },
      { step: 2, title: 'Configurează afișarea', description: 'Alege opțiunile de formatare și evidențierea sintaxei.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește pentru a crea PDF-ul formatat.' },
    ],
    useCases: [
      { title: 'Documentație API', description: 'Convertește răspunsurile API în PDF pentru documentație.', icon: 'code' },
      { title: 'Arhive de configurare', description: 'Arhivează fișierele de configurare într-un format PDF lizibil.', icon: 'settings' },
      { title: 'Rapoarte de date', description: 'Creează rapoarte PDF din exporturi de date JSON.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Evidențierea sintaxei este inclusă?', answer: 'Da, sintaxa JSON este evidențiată cu culori pentru chei, valori și tipuri.' },
      { question: 'Cum sunt tratate datele imbricate?', answer: 'Obiectele și tablourile imbricate sunt indentate corect, pentru lizibilitate.' },
      { question: 'Ce se întâmplă cu fișierele JSON mari?', answer: 'Fișierele mari sunt împărțite automat pe mai multe pagini.' },
    ],
  },

  'word-to-pdf': {
    title: 'Convertire Word în PDF online gratuit',
    metaDescription: 'Convertește documente Word (DOCX) în PDF. Păstrează formatarea și aspectul documentelor convertite. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['word în pdf', 'docx în pdf', 'convertire word în pdf', 'convertor word', 'microsoft word în pdf'],
    description: `
      <p>Convertirea Word în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă documentul Word', description: 'Trage și plasează fișierul .docx sau fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă procesarea', description: 'Instrumentul va încărca documentul și îl va pregăti pentru convertire.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Partajarea documentelor', description: 'Convertește documente Word în PDF pentru partajare și vizualizare universală.', icon: 'share-2' },
      { title: 'Pregătirea pentru printare', description: 'Creează PDF-uri gata de printat din documente Word.', icon: 'printer' },
      { title: 'Arhivarea documentelor', description: 'Arhivează documentele Word în format PDF stabil, pentru păstrare pe termen lung.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Formatul .doc este acceptat?', answer: 'Momentan este acceptat doar formatul .docx. Convertește mai întâi fișierele .doc în .docx cu Microsoft Word sau LibreOffice.' },
      { question: 'Imaginile se păstrează?', answer: 'Conținutul text și formatarea de bază sunt păstrate. Aspectele complexe, cu multe imagini, pot fi redate simplificat.' },
      { question: 'Convertirea este sigură?', answer: 'Da, toată procesarea are loc în browserul tău. Documentele nu îți părăsesc niciodată dispozitivul.' },
    ],
  },

  'excel-to-pdf': {
    title: 'Convertire Excel în PDF online gratuit',
    metaDescription: 'Convertește foi de calcul Excel (XLSX) în PDF. Păstrează tabelele și datele din documentele convertite. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['excel în pdf', 'xlsx în pdf', 'convertire excel în pdf', 'foaie de calcul în pdf', 'microsoft excel în pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să convertească Excel în PDF rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul Excel', description: 'Trage și plasează fișierul .xlsx sau fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă procesarea', description: 'Instrumentul va încărca foaia de calcul și va converti toate foile.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Partajarea rapoartelor', description: 'Convertește rapoartele Excel în PDF pentru a le distribui părților interesate.', icon: 'file-text' },
      { title: 'Arhivarea datelor', description: 'Arhivează datele din foile de calcul în format PDF stabil.', icon: 'archive' },
      { title: 'Pregătirea pentru printare', description: 'Creează PDF-uri gata de printat din foile de lucru Excel.', icon: 'printer' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Foile multiple sunt acceptate?', answer: 'Da, toate foile din registru sunt convertite și incluse în PDF.' },
      { question: 'Formatul .xls este acceptat?', answer: 'Momentan este acceptat doar formatul .xlsx. Salvează mai întâi fișierele .xls ca .xlsx.' },
      { question: 'Formulele se păstrează?', answer: 'PDF-ul arată valorile calculate. Formulele nu pot fi executate în format PDF.' },
    ],
  },

  'pptx-to-pdf': {
    title: 'Convertire PowerPoint în PDF online gratuit',
    metaDescription: 'Convertește prezentări PowerPoint (PPTX) în PDF. Păstrează diapozitivele și conținutul, pentru partajare ușoară. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['powerpoint în pdf', 'pptx în pdf', 'convertire pptx în pdf', 'prezentare în pdf', 'diapozitive în pdf'],
    description: `
      <p>Vrei să transformi PowerPoint în PDF fără să instalezi programe și fără să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un fișier în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul PowerPoint', description: 'Trage și plasează fișierul .pptx sau fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă procesarea', description: 'Instrumentul va extrage conținutul diapozitivelor și va crea PDF-ul.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Partajarea prezentărilor', description: 'Trimite prezentări oricui, fără să fie nevoie de PowerPoint.', icon: 'share-2' },
      { title: 'Crearea materialelor de distribuit', description: 'Creează materiale PDF de distribuit din diapozitivele prezentării.', icon: 'file-text' },
      { title: 'Arhivarea prezentărilor', description: 'Arhivează prezentările în format PDF stabil.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Animațiile se păstrează?', answer: 'PDF-ul este un format static, așa că animațiile și tranzițiile nu se păstrează. Fiecare diapozitiv devine o pagină statică.' },
      { question: 'Formatul .ppt este acceptat?', answer: 'Momentan este acceptat doar formatul .pptx. Convertește mai întâi fișierele .ppt în .pptx.' },
      { question: 'Notele vorbitorului sunt incluse?', answer: 'Momentan, notele vorbitorului nu sunt incluse în PDF-ul rezultat.' },
    ],
  },

  'xps-to-pdf': {
    title: 'XPS în PDF online gratuit',
    metaDescription: 'Convertește documente XPS în format PDF. Convertire de înaltă fidelitate, cu păstrarea aspectului și a graficii. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['xps în pdf', 'convertire xps în pdf', 'convertor xps', 'microsoft xps în pdf', 'oxps în pdf'],
    description: `
      <p>Convertirea XPS în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul XPS', description: 'Trage și plasează fișierul .xps sau fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă procesarea', description: 'Instrumentul va analiza și va converti documentul XPS.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Convertirea formatului', description: 'Transformă documentele XPS în formatul PDF, acceptat mult mai pe scară largă.', icon: 'file' },
      { title: 'Partajarea documentelor', description: 'Trimite documente XPS utilizatorilor care nu au vizualizator XPS.', icon: 'share-2' },
      { title: 'Migrarea arhivelor', description: 'Mută arhivele XPS în format PDF, pentru o compatibilitate mai bună.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce este formatul XPS?', answer: 'XPS (XML Paper Specification) este formatul Microsoft pentru documente fixe, asemănător cu PDF-ul. Este folosit frecvent la printarea în Windows.' },
      { question: 'Convertirea este fără pierderi?', answer: 'Da, convertirea păstrează textul, grafica și aspectul cu fidelitate ridicată.' },
      { question: 'Fișierele XPS cu mai multe pagini sunt acceptate?', answer: 'Da, toate paginile documentului XPS sunt convertite în PDF.' },
    ],
  },

  'rtf-to-pdf': {
    title: 'RTF în PDF online gratuit',
    metaDescription: 'Convertește fișiere RTF (Rich Text Format) în PDF. Păstrează formatarea textului din documente. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['rtf în pdf', 'convertire rtf în pdf', 'rich text în pdf', 'convertor rtf'],
    description: `
      <p>Pagina aceasta are un singur scop: să convertească RTF în PDF rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul RTF', description: 'Trage și plasează fișierul .rtf sau fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă procesarea', description: 'Instrumentul va analiza și va converti conținutul RTF.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Convertirea fișierelor vechi', description: 'Transformă documentele RTF vechi în formatul modern PDF.', icon: 'history' },
      { title: 'Partajarea documentelor', description: 'Trimite documente RTF în format PDF, vizualizabil universal.', icon: 'share-2' },
      { title: 'Arhivarea documentelor', description: 'Arhivează fișierele RTF în format PDF stabil, pentru păstrare pe termen lung.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce formatare se păstrează?', answer: 'Formatarea de bază a textului, inclusiv fonturile, paragrafele și stilurile, este convertită. Funcțiile RTF complexe pot fi simplificate.' },
      { question: 'Pot converti mai multe fișiere RTF?', answer: 'Momentan se convertește câte un fișier. Folosește Îmbinare PDF ca să unești mai multe fișiere convertite.' },
      { question: 'Imaginile încorporate sunt acceptate?', answer: 'Accentul este pe conținutul text. Obiectele încorporate s-ar putea să nu fie redate.' },
    ],
  },

  'epub-to-pdf': {
    title: 'EPUB în PDF online gratuit',
    metaDescription: 'Convertește cărți electronice EPUB în PDF. Păstrează formatarea, imaginile și structura capitolelor. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['epub în pdf', 'convertire epub în pdf', 'carte electronică în pdf', 'convertor epub'],
    description: `
      <p>Vrei să transformi EPUB în PDF fără să instalezi programe și fără să îți dai fișierul unui site de încărcare? Instrumentul gratuit KixPDF face treaba chiar în fila browserului tău — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se procesează local, pe dispozitivul tău, documentele private precum contractele, extrasele sau copiile actelor de identitate nu îți părăsesc calculatorul. Nu ai cont de creat și pe rezultat nu se adaugă niciun filigran.</p>
      <p>Merge la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina te așteaptă aici de fiecare dată când îți mai ajunge un fișier în inbox — pune-o la favorite și scapă definitiv de căutatul programelor desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul EPUB', description: 'Trage și plasează fișierul .epub sau fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă convertirea', description: 'Instrumentul va reda și va converti toate paginile cărții electronice.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Printarea cărților electronice', description: 'Convertește cărțile electronice în PDF pentru printare fizică.', icon: 'printer' },
      { title: 'Arhivarea cărților', description: 'Păstrează cărțile electronice în format PDF stabil, pe termen lung.', icon: 'archive' },
      { title: 'Partajarea documentelor', description: 'Trimite cărți electronice oricui, chiar și fără e-reader.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Formatarea se păstrează?', answer: 'Da! Instrumentul folosește redarea nativă EPUB, păstrând formatarea textului, imaginile și aspectul cu fidelitate ridicată.' },
      { question: 'EPUB-urile protejate cu DRM sunt acceptate?', answer: 'Nu, cărțile electronice protejate cu DRM nu pot fi convertite. Sunt acceptate doar fișierele EPUB fără DRM.' },
      { question: 'Cum se stabilește dimensiunea paginii?', answer: 'Conținutul EPUB este redat la dimensiunea standard A4, pentru o lizibilitate optimă.' },
    ],
  },

  'mobi-to-pdf': {
    title: 'MOBI în PDF online gratuit',
    metaDescription: 'Convertește cărți electronice MOBI în PDF. Acceptă formatul Kindle, cu redare de înaltă calitate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['mobi în pdf', 'convertire mobi în pdf', 'kindle în pdf', 'azw în pdf', 'convertor mobi'],
    description: `
      <p>Convertirea MOBI în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Plasează fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără vreun pas de înregistrare la mijloc.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu este încărcat, stocat sau partajat. De aceea e o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul MOBI', description: 'Trage și plasează fișierul .mobi, .azw sau .azw3 ori fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Așteaptă convertirea', description: 'Instrumentul va reda și va converti toate paginile cărții electronice.' },
      { step: 3, title: 'Descarcă PDF-ul', description: 'Fă clic pe Descarcă pentru a salva documentul PDF convertit.' },
    ],
    useCases: [
      { title: 'Printarea cărților Kindle', description: 'Convertește cărțile electronice Kindle în PDF pentru printare fizică.', icon: 'printer' },
      { title: 'Arhivarea cărților', description: 'Păstrează cărțile Kindle în formatul universal PDF.', icon: 'archive' },
      { title: 'Citire pe orice dispozitiv', description: 'Citește cărți Kindle pe dispozitive care acceptă doar PDF.', icon: 'tablet-smartphone' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce formate MOBI sunt acceptate?', answer: 'Instrumentul acceptă fișiere .mobi, .azw și .azw3 (versiunile fără DRM).' },
      { question: 'Cărțile Kindle protejate cu DRM sunt acceptate?', answer: 'Nu, cărțile electronice protejate cu DRM nu pot fi convertite. Sunt acceptate doar fișierele fără DRM.' },
      { question: 'Formatarea se va păstra?', answer: 'Da! Instrumentul folosește redarea nativă MOBI pentru a păstra textul, imaginile și aspectul.' },
    ],
  },

  'djvu-to-pdf': {
    title: 'DJVU în PDF online gratuit',
    metaDescription: 'Convertește fișiere de document DJVU în PDF. Redare de înaltă calitate pentru documente și cărți scanate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['djvu în pdf', 'convertire djvu în pdf', 'convertor djvu', 'djvu pdf', 'djv în pdf'],
    description: `
      <p>Pagina aceasta are un singur scop: să convertească DJVU în PDF rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, pornește procesarea și salvează rezultatul — de obicei totul durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare pe server, KixPDF nu îți trimite niciodată fișierul nicăieri. Lucrul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l oricât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul DJVU', description: 'Trage și plasează fișierul .djvu sau .djv ori fă clic pentru a-l selecta de pe dispozitiv.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Alege rezoluția de ieșire (72, 150 sau 300 DPI) și calitatea imaginii pentru PDF.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Fă clic pe Convertește în PDF și descarcă documentul convertit.' },
    ],
    useCases: [
      { title: 'Arhivarea documentelor', description: 'Convertește arhivele DJVU în formatul universal PDF.', icon: 'archive' },
      { title: 'Partajarea cărților scanate', description: 'Trimite cărți scanate în format PDF, pentru o compatibilitate mai largă.', icon: 'share-2' },
      { title: 'Printarea documentelor', description: 'Convertește DJVU într-un PDF de înaltă calitate, gata de printat.', icon: 'printer' },
    ],
    faq: [
      { question: 'Instrumentul chiar este gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu îți părăsesc dispozitivul.' },
      { question: 'Ce este formatul DJVU?', answer: 'DjVu este un format de fișier creat pentru stocarea documentelor scanate, mai ales a celor cu text, desene și imagini. Oferă o compresie mai bună decât PDF-ul pentru conținutul scanat.' },
      { question: 'Ce rezoluție DPI ar trebui să aleg?', answer: '72 DPI este potrivit pentru vizualizarea pe web, 150 DPI pentru documente standard, iar 300 DPI pentru printare de înaltă calitate.' },
      { question: 'Textul va fi căutabil?', answer: 'Textul va fi redat ca imagini. Dacă ai nevoie de text căutabil, folosește după convertire instrumentul nostru OCR PDF.' },
    ],
  },

'fb2-to-pdf': {
    title: 'Convertire FB2 în PDF online gratuit',
    metaDescription: 'Convertește cărți electronice FictionBook (FB2) în PDF, inclusiv mai multe fișiere deodată, cu redare de calitate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire FB2 în PDF', 'FB2 în PDF online', 'FictionBook în PDF', 'convertor FB2', 'fb2.zip în PDF'],
    description: `
      <p>Ai nevoie să convertești FB2 în PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele FB2', description: 'Trage și plasează unul sau mai multe fișiere .fb2 sau .fb2.zip ori dă clic ca să le alegi de pe dispozitiv.' },
      { step: 2, title: 'Alege calitatea', description: 'Alege calitatea rezultatului: scăzută (72 DPI), medie (150 DPI) sau ridicată (300 DPI).' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește în PDF și descarcă documentul sau documentele convertite.' },
    ],
    useCases: [
      { title: 'Tipărirea cărților electronice', description: 'Convertește cărțile FB2 în PDF ca să le poți tipări pe hârtie.', icon: 'printer' },
      { title: 'Conversie în lot', description: 'Convertește mai multe fișiere FB2 în PDF dintr-o singură dată.', icon: 'layers' },
      { title: 'Format universal', description: 'Trimite cărțile în format PDF, care se deschide pe orice dispozitiv.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Pot converti mai multe fișiere FB2 deodată?', answer: 'Da! Instrumentul acceptă conversia în lot a maximum 20 de fișiere FB2 în același timp.' },
      { question: 'Sunt acceptate fișierele .fb2.zip?', answer: 'Da, instrumentul extrage și convertește automat fișierele FB2 din arhivele .fb2.zip.' },
      { question: 'Se păstrează formatarea?', answer: 'Da! Instrumentul folosește redarea nativă FB2 și păstrează cu fidelitate formatarea textului, imaginile și structura capitolelor.' },
    ],
  },
  'pdf-to-jpg': {
    title: 'Convertire PDF în JPG online gratuit',
    metaDescription: 'Convertește paginile PDF în imagini JPG, cu extragere de calitate și rezoluție reglabilă. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în JPG', 'PDF în JPEG', 'PDF în imagine online', 'extragere imagini din PDF'],
    description: `
      <p>Convertirea PDF în JPG ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege paginile și calitatea', description: 'Alege ce pagini convertești și setează calitatea și rezoluția DPI.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să extragi imaginile și descarcă-le ca arhivă ZIP.' },
    ],
    useCases: [
      { title: 'Publicare pe web', description: 'Convertește paginile PDF în imagini pentru site-ul tău.', icon: 'globe' },
      { title: 'Rețele sociale', description: 'Extrage paginile ca imagini ca să le distribui pe rețelele sociale.', icon: 'share-2' },
      { title: 'Prezentări', description: 'Convertește diapozitivele PDF în imagini pentru prezentări.', icon: 'presentation' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce setări de calitate sunt disponibile?', answer: 'Poți seta rezoluția între 72 și 300 DPI și calitatea JPEG între 1 și 100.' },
      { question: 'Pot converti doar anumite pagini?', answer: 'Da, poți alege pagini individuale sau intervale de pagini pentru conversie.' },
      { question: 'Cum sunt tratate paginile multiple?', answer: 'Fiecare pagină devine un fișier JPG separat, descărcat într-o arhivă ZIP.' },
    ],
  },
  'pdf-to-png': {
    title: 'Convertire PDF în PNG online gratuit',
    metaDescription: 'Convertește paginile PDF în imagini PNG, cu calitate fără pierderi și suport pentru transparență. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în PNG', 'PDF în PNG online', 'extragere imagini PDF', 'conversie PDF fără pierderi'],
    description: `
      <p>Pagina aceasta are un singur scop: convertirea PDF în PNG, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești conversia și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Alege paginile și setează rezoluția (DPI).' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să extragi imaginile PNG.' },
    ],
    useCases: [
      { title: 'Extragerea graficelor', description: 'Extrage diagrame și elemente grafice la calitate perfectă.', icon: 'image' },
      { title: 'Resurse de design', description: 'Convertește modelele PDF în PNG pentru programele de editare.', icon: 'palette' },
      { title: 'Documentație', description: 'Creează imagini de calitate pentru documentația tehnică.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'De ce să aleg PNG în locul JPG?', answer: 'PNG oferă compresie fără pierderi și suport pentru transparență, fiind ideal pentru grafice și text.' },
      { question: 'Sunt acceptate fundalurile transparente?', answer: 'Da, paginile PDF cu transparență se păstrează ca atare în imaginile PNG rezultate.' },
      { question: 'Ce rezoluție DPI ar trebui să folosesc?', answer: 'Folosește 150 DPI pentru vizualizarea pe ecran și 300 DPI pentru tipărire.' },
    ],
  },
  'pdf-to-webp': {
    title: 'Convertire PDF în WebP online gratuit',
    metaDescription: 'Convertește paginile PDF în imagini WebP, format modern cu compresie excelentă. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în WebP', 'PDF în WebP online', 'format modern de imagine', 'imagini optimizate pentru web'],
    description: `
      <p>Ai nevoie să convertești PDF în WebP fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Setează calitatea', description: 'Alege paginile și setează calitatea și compresia.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să creezi imaginile WebP.' },
    ],
    useCases: [
      { title: 'Optimizare pentru web', description: 'Creează imagini optimizate pentru web din conținut PDF.', icon: 'globe' },
      { title: 'Economisirea lățimii de bandă', description: 'Micșorează fișierele imagine pentru încărcare mai rapidă.', icon: 'zap' },
      { title: 'Site-uri moderne', description: 'Folosește formate moderne de imagine în proiectele web actuale.', icon: 'layout' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce este formatul WebP?', answer: 'WebP este un format modern de imagine, creat de Google, care oferă o compresie superioară.' },
      { question: 'Este WebP acceptat pe scară largă?', answer: 'Da, toate browserele moderne acceptă formatul WebP.' },
      { question: 'Cu cât sunt mai mici fișierele WebP?', answer: 'Fișierele WebP sunt, de obicei, cu 25–35% mai mici decât fișierele JPG echivalente.' },
    ],
  },
  'pdf-to-bmp': {
    title: 'Convertire PDF în BMP online gratuit',
    metaDescription: 'Convertește paginile PDF în imagini bitmap BMP, format necomprimat pentru compatibilitate maximă. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în BMP', 'PDF în bitmap', 'imagini necomprimate', 'format vechi de imagine'],
    description: `
      <p>Convertirea PDF în BMP ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege paginile', description: 'Alege ce pagini convertești și setează rezoluția DPI.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să creezi imaginile BMP.' },
    ],
    useCases: [
      { title: 'Sisteme vechi', description: 'Creează imagini compatibile cu programele mai vechi.', icon: 'history' },
      { title: 'Aplicații Windows', description: 'Generează fișiere BMP pentru aplicațiile specifice Windows.', icon: 'monitor' },
      { title: 'Arhive necomprimate', description: 'Creează arhive de imagini necomprimate din fișiere PDF.', icon: 'archive' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'De ce să folosesc formatul BMP?', answer: 'BMP oferă calitate necomprimată și compatibilitate maximă cu sistemele vechi.' },
      { question: 'Sunt fișierele BMP mai mari?', answer: 'Da, fișierele BMP sunt necomprimate și semnificativ mai mari decât JPG sau PNG.' },
      { question: 'Ce adâncimi de culoare sunt acceptate?', answer: 'Sunt acceptate adâncimile de culoare de 24 de biți și 32 de biți.' },
    ],
  },
  'pdf-to-tiff': {
    title: 'Convertire PDF în TIFF online gratuit',
    metaDescription: 'Convertește PDF în imagini TIFF, la calitate profesională și cu suport pentru mai multe pagini. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în TIFF', 'PDF în TIFF online', 'imagini profesionale', 'TIFF cu mai multe pagini'],
    description: `
      <p>Pagina aceasta are un singur scop: convertirea PDF în TIFF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești conversia și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Configurează rezultatul', description: 'Alege TIFF cu o singură pagină sau cu mai multe pagini și setează rezoluția DPI.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să creezi imaginile TIFF.' },
    ],
    useCases: [
      { title: 'Tipărire profesională', description: 'Creează fișiere TIFF gata de tipar din documente PDF.', icon: 'printer' },
      { title: 'Arhivarea documentelor', description: 'Arhivează documentele în format TIFF de calitate.', icon: 'archive' },
      { title: 'Publicare', description: 'Convertește PDF-urile în TIFF pentru fluxurile de lucru din publicare.', icon: 'book' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Pot crea fișiere TIFF cu mai multe pagini?', answer: 'Da, poți combina toate paginile PDF într-un singur fișier TIFF cu mai multe pagini.' },
      { question: 'Ce opțiuni de compresie sunt disponibile?', answer: 'Sunt disponibile compresiile LZW și ZIP, precum și opțiunea fără compresie.' },
      { question: 'Ce rezoluție DPI ar trebui să folosesc pentru tipărire?', answer: 'Folosește 300 DPI sau mai mult pentru tipărire profesională.' },
    ],
  },
  'pdf-to-cbz': {
    title: 'Convertire PDF în CBZ online gratuit',
    metaDescription: 'Convertește documente PDF în arhive Comic Book ZIP (.cbz) de înaltă definiție, cu metadate Calibre OPF, ComicInfo XML și comentariu ZIP încorporate, pentru catalogare perfectă în orice cititor.',
    keywords: ['convertire PDF în CBZ', 'PDF în benzi desenate', 'ambalare CBZ', 'arhivă de benzi desenate Calibre', 'metadate ComicInfo'],
    description: `
      <p>Ai nevoie să convertești PDF în CBZ fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul cu benzi desenate', description: 'Trage și plasează fișierul PDF principal cu benzi desenate, album de artă sau manga.' },
      { step: 2, title: 'Introdu metadatele benzii desenate', description: 'Completează câmpurile Serie, Volum, Titlu, Scenarist și Editură și activează optimizarea aspectului sau a tonurilor de gri.' },
      { step: 3, title: 'Compilează și descarcă', description: 'Dă clic pe Convertește ca să compilezi și să primești fișierul .cbz bogat în metadate, gata imediat pentru Calibre.' },
    ],
    useCases: [
      { title: 'Ambalarea benzilor desenate vechi', description: 'Transformă cărțile PDF scanate, în stare brută, în fișiere CBZ compacte și conforme cu standardul, ușor de indexat de managerii de biblioteci de benzi desenate.', icon: 'book' },
      { title: 'Integrare în Calibre fără efort', description: 'Schema metadata.opf încorporată îi permite lui Calibre să preia și să clasifice creatorii și volumele fără căutări manuale.', icon: 'database' },
      { title: 'Îmbunătățirea ecranelor E-Ink', description: 'Filtrează dinainte canalele de culoare în tonuri de gri cu contrast ridicat la compilare, pentru o reîmprospătare și o claritate mai bune pe ecranele E-Ink, economisind totodată spațiu.', icon: 'eye' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce este un fișier .cbz?', answer: 'Un fișier CBZ este un format special de arhivă pentru seriile de benzi desenate. La interior este un pachet ZIP care conține imaginile paginilor, numerotate în ordine, alături de fișiere XML cu metadate structurale.' },
      { question: 'Cum funcționează compatibilitatea metadatelor?', answer: 'Compilăm și încorporăm dintr-o singură trecere ComicInfo.xml, metadata.opf și comentariile fișierului ZIP. Așa garantăm conformitatea deplină cu mai multe ecosisteme de benzi desenate și cărți electronice.' },
      { question: 'De ce să folosesc modul Tonuri de gri?', answer: 'Dacă citești pe un cititor E-Ink în tonuri de gri (precum Kindle sau Kobo), compilarea direct în tonuri de gri reduce urmele fantomă, oferă un contrast mai bun și micșorează fișierul CBZ final.' },
    ],
  },
  'pdf-to-svg': {
    title: 'Convertire PDF în SVG online gratuit',
    metaDescription: 'Convertește paginile PDF în grafică vectorială SVG, perfect scalabilă la orice dimensiune, cu export pentru fiecare pagină. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în SVG', 'PDF în SVG online', 'grafică vectorială', 'PDF scalabil', 'convertor SVG'],
    description: `
      <p>Convertirea PDF în SVG ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l cauți și să-l alegi.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Setează calitatea rezoluției și, opțional, precizează intervalele de pagini.' },
      { step: 3, title: 'Previzualizează și convertește', description: 'Dă clic pe Convertește ca să prelucrezi fișierul. Previzualizează fiecare pagină dând clic pe miniaturi.' },
      { step: 4, title: 'Descarcă', description: 'Descarcă fișierele SVG individuale sau toate paginile ca arhivă ZIP.' },
    ],
    useCases: [
      { title: 'Logo-uri și grafică', description: 'Extrage logo-uri și grafică vectorială din PDF-uri pentru programele de design.', icon: 'pen-tool' },
      { title: 'Diagrame tehnice', description: 'Convertește desenele și diagramele tehnice în format SVG scalabil.', icon: 'ruler' },
      { title: 'Dezvoltare web', description: 'Creează fișiere SVG gata pentru web din conținut PDF, pentru site-uri responsive.', icon: 'globe' },
      { title: 'Tipărire la orice dimensiune', description: 'Generează grafică vectorială care se tipărește perfect la orice dimensiune.', icon: 'printer' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce este formatul SVG?', answer: 'SVG (Scalable Vector Graphics) este un format de imagine vectorială care poate fi scalat la orice dimensiune fără pierdere de calitate. Este folosit pe scară largă pentru logo-uri, pictograme și grafică web.' },
      { question: 'Va fi SVG-ul cu adevărat vectorial?', answer: 'SVG-ul conține o redare de înaltă rezoluție a paginii PDF. Pentru PDF-urile cu conținut vectorial, obții un rezultat clar la orice scară.' },
      { question: 'Pot previzualiza înainte de descărcare?', answer: 'Da! Dă clic pe orice miniatură ca să vezi previzualizarea SVG la dimensiune întreagă. Poți descărca pagini individuale sau toate deodată.' },
      { question: 'Ce rezoluție ar trebui să aleg?', answer: 'O rezoluție mai mare (216 sau 288 DPI) produce fișiere SVG mai mari și mai detaliate. Folosește setări mai mici pentru prelucrare mai rapidă și fișiere mai mici.' },
    ],
  },
  'pdf-to-greyscale': {
    title: 'Convertire PDF în tonuri de gri online gratuit',
    metaDescription: 'Convertește PDF-ul color în tonuri de gri. Micșorează fișierul și pregătește-l pentru tipărire alb-negru. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['PDF în tonuri de gri', 'PDF alb-negru', 'convertire PDF în gri', 'eliminare culori PDF'],
    description: `
      <p>Pagina aceasta are un singur scop: convertirea PDF în tonuri de gri, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești conversia și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF color sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Previzualizează conversia', description: 'Vezi dinainte cum va arăta versiunea în tonuri de gri.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să creezi PDF-ul în tonuri de gri.' },
    ],
    useCases: [
      { title: 'Economii la tipărire', description: 'Convertește în tonuri de gri ca să economisești la costurile tipăririi color.', icon: 'printer' },
      { title: 'Documente ciornă', description: 'Creează ciorne alb-negru pentru revizuire.', icon: 'file-text' },
      { title: 'Micșorarea fișierului', description: 'Micșorează PDF-ul eliminând informația de culoare.', icon: 'minimize-2' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Va rămâne textul lizibil?', answer: 'Da, claritatea textului se păstrează în timpul conversiei în tonuri de gri.' },
      { question: 'Cu cât va fi fișierul mai mic?', answer: 'Micșorarea variază, dar poate ajunge la 20–50% pentru documentele cu mult color.' },
      { question: 'Pot converti doar anumite pagini?', answer: 'Da, poți alege ce pagini convertești în tonuri de gri.' },
    ],
  },
  'pdf-to-json': {
    title: 'Convertire PDF în JSON online gratuit',
    metaDescription: 'Extrage conținutul PDF în format JSON și obține date structurate din documente. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în JSON', 'extragere date din PDF', 'parser PDF', 'date PDF structurate'],
    description: `
      <p>Ai nevoie să convertești PDF în JSON fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege datele de extras', description: 'Alege ce conținut extragi: text, metadate, structură.' },
      { step: 3, title: 'Extrage și descarcă', description: 'Dă clic pe Extrage ca să generezi JSON-ul și să-l descarci.' },
    ],
    useCases: [
      { title: 'Extragerea datelor', description: 'Extrage date structurate din documente PDF.', icon: 'database' },
      { title: 'Analiza documentelor', description: 'Analizează programatic structura și conținutul PDF-ului.', icon: 'search' },
      { title: 'Integrare', description: 'Importă conținutul PDF în aplicații prin JSON.', icon: 'plug' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce date se extrag?', answer: 'Conținutul text, metadatele, dimensiunile paginilor, fonturile și structura documentului.' },
      { question: 'Este documentat formatul JSON?', answer: 'Da, schema JSON este consecventă și bine documentată.' },
      { question: 'Pot extrage din PDF-uri scanate?', answer: 'PDF-urile scanate au nevoie mai întâi de OCR. Folosește instrumentul nostru OCR PDF înainte de extragere.' },
    ],
  },
  'pdf-to-pptx': {
    title: 'Convertire PDF în PowerPoint online gratuit',
    metaDescription: 'Convertește PDF în prezentare PowerPoint: fiecare pagină devine un diapozitiv de calitate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în PowerPoint', 'PDF în PPTX', 'PDF în prezentare online', 'diapozitive din PDF'],
    description: `
      <p>Convertirea PDF în PowerPoint ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi de pe dispozitiv.' },
      { step: 2, title: 'Alege setările de calitate', description: 'Alege calitatea imaginii (DPI) pentru diapozitive. Un DPI mai mare înseamnă calitate mai bună, dar și fișier mai mare.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să creezi prezentarea PowerPoint și descarcă fișierul PPTX.' },
    ],
    useCases: [
      { title: 'Crearea prezentărilor', description: 'Convertește rapoarte sau documente PDF în diapozitive pentru ședințe.', icon: 'presentation' },
      { title: 'Materiale de instruire', description: 'Transformă documentele PDF de instruire în prezentări PowerPoint interactive.', icon: 'book-open' },
      { title: 'Reutilizarea conținutului', description: 'Convertește conținutul PDF existent într-un format de diapozitive editabil, pentru personalizare ulterioară.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Vor fi diapozitivele editabile?', answer: 'Fiecare diapozitiv conține o imagine de calitate a paginii PDF. În PowerPoint poți adăuga deasupra text, forme și adnotări.' },
      { question: 'Ce rezoluție DPI ar trebui să aleg?', answer: 'Folosește 150 DPI pentru prezentările afișate pe ecran. Folosește 300 DPI pentru tipărire sau când ai nevoie de calitatea maximă.' },
      { question: 'Pot converti PDF-uri cu mai multe pagini?', answer: 'Da, fiecare pagină a PDF-ului tău devine un diapozitiv separat în prezentarea PowerPoint.' },
    ],
  },
  'pdf-to-excel': {
    title: 'Convertire PDF în Excel online gratuit',
    metaDescription: 'Convertește PDF în foaie de calcul Excel și extrage tabelele în format XLSX. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['convertire PDF în Excel', 'PDF în XLSX', 'tabele PDF în Excel', 'extragere tabele din PDF'],
    description: `
      <p>Pagina aceasta are un singur scop: convertirea PDF în Excel, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești conversia și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Prelucrare', description: 'Instrumentul va identifica și va extrage automat tabelele.' },
      { step: 3, title: 'Descarcă fișierul Excel', description: 'Descarcă fișierul Excel cu tabelele extrase.' },
    ],
    useCases: [
      { title: 'Analiză financiară', description: 'Convertește extrase de cont sau facturi în Excel pentru analiză.', icon: 'trending-up' },
      { title: 'Extragerea datelor', description: 'Scoate tabelele de date din lucrări de cercetare sau rapoarte.', icon: 'database' },
      { title: 'Gestionarea stocurilor', description: 'Convertește listele de inventar din PDF în foaie de calcul.', icon: 'clipboard' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Cum sunt tratate tabelele?', answer: 'Tabelele detectate pe fiecare pagină sunt extrase în foile corespunzătoare din fișierul Excel.' },
      { question: 'Ce se întâmplă dacă nu există tabele?', answer: 'Se va crea o foaie de informații care arată că nu s-au găsit tabele.' },
      { question: 'Se păstrează formatarea?', answer: 'Datele se păstrează, dar formatarea vizuală complexă poate fi simplificată pentru utilizarea în foaia de calcul.' },
    ],
  },
  'ocr-pdf': {
    title: 'OCR PDF online gratuit — PDF scanat căutabil',
    metaDescription: 'Fă PDF-urile scanate căutabile cu OCR și extrage textul din imagini și documente scanate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['OCR PDF online', 'PDF căutabil', 'recunoaștere text OCR', 'scanare în text'],
    description: `
      <p>Ai nevoie de OCR pentru PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul scanat', description: 'Trage și plasează PDF-ul scanat sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege limba', description: 'Alege limba documentului pentru o recunoaștere precisă.' },
      { step: 3, title: 'Prelucrare și descărcare', description: 'Dă clic pe Prelucrare ca să rulezi OCR și descarcă PDF-ul căutabil.' },
    ],
    useCases: [
      { title: 'Digitalizarea arhivelor', description: 'Fă arhivele de documente scanate căutabile.', icon: 'archive' },
      { title: 'Căutare în documente', description: 'Activează căutarea de text în documentele scanate.', icon: 'search' },
      { title: 'Extragerea textului', description: 'Extrage textul din documentele scanate ca să-l poți edita.', icon: 'type' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce limbi sunt acceptate?', answer: 'Sunt acceptate peste 100 de limbi, inclusiv româna, engleza, chineza, japoneza, coreeana și multe altele.' },
      { question: 'Se va păstra aspectul original?', answer: 'Da, aspectul vizual original se păstrează, iar deasupra se adaugă un strat de text căutabil.' },
      { question: 'Cât de precis este OCR-ul?', answer: 'Precizia depinde de calitatea scanării, dar depășește de obicei 95% pentru documentele clare.' },
    ],
  },
  'alternate-merge': {
    title: 'Îmbinare alternativă PDF online gratuit',
    metaDescription: 'Îmbină PDF-uri alternând paginile și combină scanările față-verso într-un singur document. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['îmbinare alternativă PDF', 'intercalare pagini PDF', 'combinare scanări față verso', 'îmbinare față spate PDF'],
    description: `
      <p>Îmbinarea alternativă ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă cele două PDF-uri', description: 'Încarcă PDF-ul cu paginile din față și PDF-ul cu paginile din spate.' },
      { step: 2, title: 'Configurează ordinea', description: 'Alege dacă inversezi al doilea document, pentru scanările de la spate spre față.' },
      { step: 3, title: 'Îmbină și descarcă', description: 'Dă clic pe Îmbină ca să intercalezi paginile și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Scanare duplex', description: 'Combină paginile față și verso scanate separat.', icon: 'copy' },
      { title: 'Asamblarea documentelor', description: 'Intercalează paginile din două documente înrudite.', icon: 'layers' },
      { title: 'Scanarea cărților', description: 'Combină scanările paginilor impare și pare în cărți complete.', icon: 'book' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce se întâmplă dacă documentele au număr diferit de pagini?', answer: 'Paginile în plus din documentul mai lung se adaugă la sfârșit.' },
      { question: 'Pot inversa ordinea paginilor?', answer: 'Da, poți inversa oricare dintre documente înainte de îmbinare.' },
      { question: 'Este diferit de îmbinarea obișnuită?', answer: 'Da, îmbinarea obișnuită lipește documentele unul după altul; îmbinarea alternativă intercalează paginile.' },
    ],
  },
  'add-attachments': {
    title: 'Adăugare atașamente în PDF online gratuit',
    metaDescription: 'Încorporează fișiere în documente PDF și atașează orice tip de fișier la PDF-urile tale. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['atașamente PDF', 'încorporare fișiere în PDF', 'atașare fișier la PDF', 'portofoliu PDF'],
    description: `
      <p>Pagina aceasta are un singur scop: adăugarea atașamentelor în PDF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești operațiunea și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Adaugă atașamentele', description: 'Alege fișierele pe care le atașezi la PDF.' },
      { step: 3, title: 'Salvează și descarcă', description: 'Dă clic pe Salvează ca să încorporezi atașamentele și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Pachete de proiect', description: 'Grupează fișierele proiectului împreună cu PDF-urile de documentație.', icon: 'package' },
      { title: 'Distribuirea rapoartelor', description: 'Atașează fișierele cu datele sursă la PDF-urile rapoartelor.', icon: 'paperclip' },
      { title: 'Pachete de contracte', description: 'Include documentele justificative alături de contracte.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce tipuri de fișiere pot fi atașate?', answer: 'La un PDF poate fi atașat orice tip de fișier.' },
      { question: 'Există o limită de dimensiune?', answer: 'Dimensiunea totală a PDF-ului, inclusiv atașamentele, nu ar trebui să depășească 500 MB.' },
      { question: 'Pot destinatarii să extragă atașamentele?', answer: 'Da, orice cititor PDF poate extrage atașamentele încorporate.' },
    ],
  },
  'extract-attachments': {
    title: 'Extragere atașamente din PDF online gratuit',
    metaDescription: 'Extrage fișierele încorporate din PDF-uri și descarcă toate atașamentele din documente. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['extragere atașamente PDF', 'atașamente PDF', 'descărcare fișiere încorporate', 'extragere din PDF'],
    description: `
      <p>Ai nevoie să extragi atașamentele din PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Vezi atașamentele', description: 'Vezi lista tuturor fișierelor încorporate în PDF.' },
      { step: 3, title: 'Extrage și descarcă', description: 'Descarcă fișierele individual sau pe toate ca arhivă ZIP.' },
    ],
    useCases: [
      { title: 'Acces la fișierele sursă', description: 'Extrage fișierele de date originale din rapoartele PDF.', icon: 'download' },
      { title: 'Recuperarea atașamentelor', description: 'Recuperează fișierele încorporate din pachetele PDF.', icon: 'folder-open' },
      { title: 'Extragere în lot', description: 'Extrage atașamentele din mai multe PDF-uri deodată.', icon: 'layers' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce se întâmplă dacă nu există atașamente?', answer: 'Instrumentul îți va arăta dacă nu se găsesc fișiere încorporate.' },
      { question: 'Sunt acceptate toate tipurile de atașamente?', answer: 'Da, pot fi extrase toate tipurile de fișiere încorporate.' },
      { question: 'Pot extrage din mai multe PDF-uri?', answer: 'Da, poți prelucra mai multe PDF-uri și descărca toate atașamentele.' },
    ],
  },
  'extract-images': {
    title: 'Extragere imagini din PDF online gratuit',
    metaDescription: 'Extrage toate imaginile încorporate din fișierele PDF. Descarcă-le individual sau ca arhivă ZIP, cu filtrarea automată a imaginilor mici. Instrument online gratuit.',
    keywords: ['extragere imagini din PDF', 'imagini din PDF online', 'scoatere poze din PDF', 'descărcare imagini PDF', 'PDF în imagini'],
    description: `
      <p>Extragerea imaginilor din PDF ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-urile', description: 'Trage și plasează unul sau mai multe fișiere PDF sau dă clic ca să le alegi de pe dispozitiv.' },
      { step: 2, title: 'Setează opțiunile de filtrare', description: 'Reglează lățimea, înălțimea și dimensiunea minimă a fișierului ca să filtrezi imaginile mici nedorite.' },
      { step: 3, title: 'Extrage imaginile', description: 'Dă clic pe Extrage ca să găsești toate imaginile încorporate în PDF-urile tale.' },
      { step: 4, title: 'Descarcă', description: 'Descarcă imaginile individual sau pe toate ca arhivă ZIP.' },
    ],
    useCases: [
      { title: 'Recuperarea fotografiilor', description: 'Extrage fotografiile și imaginile încorporate în documente PDF pentru reutilizare sau arhivare.', icon: 'image' },
      { title: 'Colectarea resurselor', description: 'Adună toate elementele grafice și imaginile din rapoarte, prezentări sau broșuri PDF.', icon: 'folder' },
      { title: 'Reutilizarea conținutului', description: 'Extrage imagini din PDF-uri ca să le folosești în alte documente, site-uri sau prezentări.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'În ce formate se extrag imaginile?', answer: 'Imaginile se extrag în formatul lor nativ (JPEG, PNG etc.) atunci când este posibil sau se convertesc în PNG pentru datele brute de imagine.' },
      { question: 'De ce lipsesc unele imagini?', answer: 'Imaginile mici, sub pragul de dimensiune, sunt filtrate. Reglează setările filtrului ca să extragi și imaginile mai mici.' },
      { question: 'Pot extrage din PDF-uri scanate?', answer: 'PDF-urile scanate conțin, de obicei, scanarea ca o singură imagine mare pe pagină. Folosește mai bine instrumentul PDF în imagine pentru conversia pagină cu pagină.' },
    ],
  },
  'edit-attachments': {
    title: 'Editare atașamente PDF online gratuit',
    metaDescription: 'Gestionează atașamentele PDF: vezi, redenumește și șterge fișierele încorporate. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['editare atașamente PDF', 'gestionare fișiere PDF', 'ștergere atașamente PDF', 'redenumire atașamente'],
    description: `
      <p>Pagina aceasta are un singur scop: editarea atașamentelor PDF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești operațiunea și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Gestionează atașamentele', description: 'Vezi, redenumește sau șterge fișierele încorporate.' },
      { step: 3, title: 'Salvează și descarcă', description: 'Dă clic pe Salvează ca să aplici modificările și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Curățarea PDF-urilor', description: 'Șterge atașamentele inutile din pachetele PDF.', icon: 'trash-2' },
      { title: 'Redenumirea fișierelor', description: 'Actualizează numele atașamentelor pentru mai multă claritate.', icon: 'edit' },
      { title: 'Verificarea conținutului', description: 'Verifică fișierele încorporate înainte de distribuire.', icon: 'eye' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Pot adăuga atașamente noi aici?', answer: 'Folosește instrumentul Adăugare atașamente ca să încorporezi fișiere noi.' },
      { question: 'Este ștergerea definitivă?', answer: 'Da, atașamentele șterse nu mai pot fi recuperate din fișierul rezultat.' },
      { question: 'Pot previzualiza atașamentele?', answer: 'Poți vedea numele și dimensiunile fișierelor; folosește Extragere atașamente ca să vezi conținutul.' },
    ],
  },
  'divide-pages': {
    title: 'Împărțire pagini PDF online gratuit',
    metaDescription: 'Împarte paginile PDF în mai multe secțiuni, pe orizontală sau pe verticală. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['împărțire pagini PDF', 'divizare pagină PDF', 'tăiere pagină PDF', 'secțiuni de pagină'],
    description: `
      <p>Ai nevoie să împarți paginile PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Setează împărțirea', description: 'Alege împărțirea pe orizontală, pe verticală sau în grilă și setează numărul de secțiuni.' },
      { step: 3, title: 'Împarte și descarcă', description: 'Dă clic pe Împarte ca să divizezi paginile și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Împărțirea scanărilor', description: 'Împarte paginile scanate care conțin mai multe documente.', icon: 'scissors' },
      { title: 'Redimensionarea paginilor', description: 'Împarte paginile mari în formate standard de hârtie.', icon: 'maximize-2' },
      { title: 'Crearea cardurilor', description: 'Împarte paginile în secțiuni de mărimea unui card, pentru tipărire.', icon: 'grid' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Pot împărți în secțiuni inegale?', answer: 'În prezent, împărțirile sunt egale. Folosește Decupare PDF pentru secțiuni personalizate.' },
      { question: 'Ce se întâmplă cu conținutul aflat pe liniile de împărțire?', answer: 'Conținutul se taie pe linia de împărțire; asigură-te că nimic important nu se află la margini.' },
      { question: 'Pot împărți doar anumite pagini?', answer: 'Da, poți alege ce pagini împarți.' },
    ],
  },
  'add-blank-page': {
    title: 'Adăugare pagină goală în PDF online gratuit',
    metaDescription: 'Inserează pagini goale în documente PDF, în orice poziție. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['adăugare pagină goală PDF', 'inserare pagină în PDF', 'pagină albă PDF', 'inserare pagini PDF'],
    description: `
      <p>Adăugarea unei pagini goale ar trebui să dureze câteva secunde, nu o instalare de program. Pune fișierul pe pagina aceasta, alege setările potrivite, iar KixPDF îți pregătește rezultatul de descărcat — gratuit și fără niciun pas de înregistrare între timp.</p>
      <p>Documentul tău este prelucrat integral în browser, așa că nimic nu se încarcă, nu se stochează și nu se trimite mai departe. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege poziția', description: 'Alege unde inserezi paginile goale și câte.' },
      { step: 3, title: 'Adaugă și descarcă', description: 'Dă clic pe Adaugă ca să inserezi paginile și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Spațiu pentru notițe', description: 'Adaugă pagini goale pentru notițe scrise de mână.', icon: 'edit-3' },
      { title: 'Separatoare de secțiuni', description: 'Inserează pagini goale între secțiunile documentului.', icon: 'minus' },
      { title: 'Pregătire pentru tipărire', description: 'Adaugă pagini pentru alinierea tipăririi față-verso.', icon: 'printer' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Pot alege dimensiunea paginii?', answer: 'Da, paginile goale pot avea aceeași dimensiune cu paginile existente sau dimensiuni personalizate.' },
      { question: 'Pot adăuga mai multe pagini goale?', answer: 'Da, poți adăuga oricâte pagini goale deodată.' },
      { question: 'Pot adăuga pagini colorate?', answer: 'Folosește instrumentul Culoare de fundal după adăugarea paginilor goale, ca să le dai culoare.' },
    ],
  },
  'reverse-pages': {
    title: 'Inversare ordinea paginilor PDF online gratuit',
    metaDescription: 'Inversează ordinea paginilor PDF și întoarce documentul de la ultima pagină la prima. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['inversare pagini PDF', 'ordine inversă PDF', 'întoarcere pagini PDF', 'inversare document PDF'],
    description: `
      <p>Pagina aceasta are un singur scop: inversarea ordinii paginilor, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești operațiunea și salvezi rezultatul — totul durează, de obicei, mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcarea fișierului, KixPDF nu-ți trimite niciodată documentul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coada unui server îndepărtat.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege paginile', description: 'Alege să inversezi toate paginile sau un anumit interval.' },
      { step: 3, title: 'Inversează și descarcă', description: 'Dă clic pe Inversează ca să întorci ordinea paginilor și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Corectarea ordinii scanării', description: 'Corectează documentele scanate în ordine inversă.', icon: 'refresh-cw' },
      { title: 'Pregătire pentru tipărire', description: 'Inversează paginile pentru cerințe speciale de tipărire.', icon: 'printer' },
      { title: 'Reordonarea documentelor', description: 'Întoarce rapid ordinea documentului pentru revizuire.', icon: 'arrow-up-down' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Se actualizează marcajele?', answer: 'Da, marcajele se actualizează ca să indice paginile corecte după inversare.' },
      { question: 'Pot inversa doar unele pagini?', answer: 'Da, poți alege un interval de pagini pentru inversare.' },
      { question: 'Este același lucru cu rotirea?', answer: 'Nu, inversarea schimbă ordinea paginilor; rotirea schimbă orientarea paginii.' },
    ],
  },
  'rotate-pdf': {
    title: 'Rotire PDF online gratuit',
    metaDescription: 'Rotește paginile PDF cu 90, 180 sau 270 de grade. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['rotire PDF online', 'întoarcere pagini PDF', 'rotire PDF gratuit', 'corectare orientare PDF'],
    description: `
      <p>Ai nevoie să rotești un PDF fără să instalezi programe și fără să-ți încredințezi fișierul unui site de încărcare? Instrumentul gratuit KixPDF face totul chiar în fila browserului tău: îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele de cont și scanările actelor nu părăsesc niciodată calculatorul. Nu ai niciun cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici ori de câte ori îți mai ajunge un fișier în inbox — adaug-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Alege rotirea', description: 'Alege unghiul de rotire și ce pagini rotești.' },
      { step: 3, title: 'Rotește și descarcă', description: 'Dă clic pe Rotește ca să aplici modificările și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Corectarea scanărilor', description: 'Corectează orientarea documentelor scanate.', icon: 'rotate-cw' },
      { title: 'Pagini în format peisaj', description: 'Rotește paginile peisaj pentru o vizualizare corectă.', icon: 'monitor' },
      { title: 'Orientare mixtă', description: 'Standardizează orientarea paginilor în documentele mixte.', icon: 'layout' },
    ],
    faq: [
      { question: 'Chiar este gratuit acest instrument?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea se face local, în browserul tău, așa că fișierele nu părăsesc niciodată dispozitivul.' },
      { question: 'Pot roti pagini diferite în mod diferit?', answer: 'Da, poți aplica rotiri diferite unor pagini diferite.' },
      { question: 'Afectează rotirea calitatea tipăririi?', answer: 'Nu, rotirea păstrează integral calitatea conținutului.' },
      { question: 'Pot roti cu unghiuri personalizate?', answer: 'Rotirea este limitată la trepte de 90 de grade (90, 180, 270).' },
    ],
  },

'overlay-pdf': {
    title: 'Suprapunere PDF online gratuit',
    metaDescription: 'Suprapune paginile unui PDF peste altul sau pune-le ca fundal. Ideal pentru ștampile, anteturi de firmă și machete. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['suprapunere pdf', 'pdf ca fundal', 'ștampilă pe pdf', 'filigran pdf', 'combinare straturi pdf'],
    description: `
      <p>Suprapunerea unui PDF ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul principal', description: 'Trage și plasează documentul PDF de bază.' },
      { step: 2, title: 'Încarcă PDF-ul strat', description: 'Adaugă documentul care va fi suprapus sau folosit ca fundal.' },
      { step: 3, title: 'Configurează straturile', description: 'Alege suprapunere sau fundal, stabilește intervalele de pagini și activează repetarea stratului, dacă ai nevoie.' },
      { step: 4, title: 'Generează și descarcă', description: 'Apasă pe Compile pentru a prelucra și descărca PDF-ul cu straturi.' },
    ],
    useCases: [
      { title: 'Anteturi de firmă', description: 'Pune conținutul facturilor peste șablonul standard cu antetul companiei.', icon: 'file-text' },
      { title: 'Filigran și sigilii', description: 'Suprapune ștampile de securitate, sigilii de semnătură sau fundaluri peste documente.', icon: 'shield' },
      { title: 'Planuri și desene tehnice', description: 'Combină schițe de arhitectură sau grile de machetare sub blocurile de text.', icon: 'layout' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Care este diferența dintre suprapunere și fundal?', answer: 'Suprapunerea pune stratul secundar peste conținutul principal. Fundalul îl pune dedesubt, ca șablon de fundal.' },
      { question: 'Pot repeta stratul suprapus?', answer: 'Da. Dacă PDF-ul strat este mai scurt decât documentul de bază, opțiunea Loop îl repetă ciclic (de exemplu pagina 1, 2, 1, 2) ca să acopere toate paginile.' },
      { question: 'Pot alege un interval de pagini?', answer: 'Da, poți ținti pagini anume cu sintaxă de tipul „1-5”, „odd”, „even” sau liste separate prin virgulă.' },
    ],
  },

  'timestamp-pdf': {
    title: 'Marcaj temporal PDF online gratuit',
    metaDescription: 'Adaugă marcaje temporale de încredere RFC 3161 la documente PDF. Dovedește existența documentului la un moment dat, fără certificate. Instrument online gratuit.',
    keywords: ['marcaj temporal pdf', 'rfc 3161', 'server tsa', 'timestamp de încredere', 'dovadă de existență document'],
    description: `
      <p>Această pagină are un singur scop: să adauge un marcaj temporal la PDF, rapid și gratuit. Adaugă fișierul, verifică opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă documentul PDF', description: 'Selectează fișierul PDF căruia vrei să îi adaugi marcajul temporal.' },
      { step: 2, title: 'Alege serverul TSA', description: 'Alege din listă o autoritate de marcare temporală (TSA) de încredere.' },
      { step: 3, title: 'Aplică marcajul temporal', description: 'Apasă pe Timestamp pentru a primi răspunsul securizat de la TSA și a încorpora jetonul în document.' },
    ],
    useCases: [
      { title: 'Proprietate intelectuală', description: 'Dovedește clar prioritatea pentru brevete, schițe și idei înainte de lansarea publică.', icon: 'lightbulb' },
      { title: 'Audit financiar', description: 'Obține o înregistrare certificată, rezistentă la modificări, pentru arhive contabile și rapoarte de bilanț.', icon: 'activity' },
      { title: 'Contracte juridice', description: 'Blochează acordurile juridice cu o dovadă de timp de încredere și evită discuțiile despre antedatare.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce este un marcaj temporal de încredere (RFC 3161)?', answer: 'Un marcaj temporal RFC 3161 este un jeton semnat criptografic, emis de o autoritate terță recunoscută (TSA), care leagă hash-ul documentului de o sursă de timp verificată.' },
      { question: 'Am nevoie de un certificat digital?', answer: 'Nu, semnătura criptografică este furnizată direct de serverul TSA de încredere, așa că pentru proprietarul documentului totul este simplu.' },
      { question: 'TSA vede conținutul documentului meu?', answer: 'Niciodată. Instrumentul trimite către serverul TSA doar un hash SHA-256 securizat al documentului, deci documentul propriu-zis rămâne complet privat.' },
    ],
  },

  'add-page-labels': {
    title: 'Etichete de pagină PDF online gratuit',
    metaDescription: 'Adaugă etichete personalizate de pagină în catalogul PDF. Suportă cifre romane, prefixe și intervale complexe separate. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['etichete pagini pdf', 'cifre romane pdf', 'prefixe pagini pdf', 'numerotare pagini pdf', 'indexare pdf'],
    description: `
      <p>Ai nevoie de etichete de pagină fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă documentul PDF', description: 'Adaugă documentul PDF pe care vrei să îl etichetezi.' },
      { step: 2, title: 'Configurează regulile de etichetare', description: 'Adaugă una sau mai multe reguli cu intervale de pagini (de exemplu „1-5”, „odd” sau liste separate prin virgulă), prefix, stil și număr de pornire.' },
      { step: 3, title: 'Previzualizează și descarcă', description: 'Verifică previzualizarea live a etichetelor de mai jos, apoi generează și descarcă PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Formatarea tezelor academice', description: 'Pune cifre romane mici (i, ii, iii) pentru paginile introductive și treci la numerotare zecimală pentru capitolele principale.', icon: 'book' },
      { title: 'Prefixe pentru planuri tehnice', description: 'Atașează abrevieri de subsistem (de exemplu „A-1”, „M-5”) ca prefixe de etichetă, ca echipa să găsească paginile în câteva secunde.', icon: 'layout' },
      { title: 'Machete alternate personalizate', description: 'Aplică o indexare foarte precisă pe pagini impare/pare sau pe secțiuni necontigue, cu libertate maximă.', icon: 'shuffle' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Care este diferența dintre etichetele de pagină și numerele de pagină?', answer: 'Numerele obișnuite de pagină sunt blocuri de text vizibile direct pe pagină (se văd la tipărire). Etichetele de pagină sunt metadate structurale injectate în catalogul PDF. Ele controlează ce se afișează sub miniaturi și în caseta de căutare a paginii în programe precum Adobe Acrobat sau Apple Preview.' },
      { question: 'Ce se întâmplă dacă las intervalul de pagini gol?', answer: 'Dacă lași intervalul gol, regula se aplică global, pe toate paginile documentului.' },
      { question: 'Cum sunt tratate regulile care se suprapun?', answer: 'Regulile sunt evaluate pe rând, în ordinea listei. Dacă intervalul unei reguli ulterioare se suprapune peste unul anterior, regula ulterioară are prioritate și suprascrie eticheta acelei pagini.' },
    ],
  },

  'n-up-pdf': {
    title: 'Mai multe pagini PDF pe o foaie, online gratuit',
    metaDescription: 'Tipărește mai multe pagini PDF pe o singură foaie. Creează machete 2-up, 4-up sau personalizate. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['n-up pdf', 'mai multe pagini pe foaie', 'tipărire 2-up', 'impoziție pagini pdf'],
    description: `
      <p>Punerea mai multor pagini pe o foaie ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Alege macheta', description: 'Selectează 2-up, 4-up, 6-up, 9-up sau o grilă personalizată.' },
      { step: 3, title: 'Creează și descarcă', description: 'Apasă pe Create pentru a genera PDF-ul n-up și a-l descărca.' },
    ],
    useCases: [
      { title: 'Economisește hârtie', description: 'Tipărește mai multe pagini pe o foaie ca să consumi mai puțină hârtie.', icon: 'leaf' },
      { title: 'Creează materiale de mână', description: 'Fă handout-uri compacte din slide-urile unei prezentări.', icon: 'file-text' },
      { title: 'Verifică documente', description: 'Tipărește documentele la dimensiune redusă pentru revizuire.', icon: 'eye' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce machete sunt disponibile?', answer: 'Sunt disponibile machete 2-up, 4-up, 6-up, 9-up și grile personalizate.' },
      { question: 'Pot adăuga borduri între pagini?', answer: 'Da, poți adăuga borduri și spații între pagini.' },
      { question: 'Ordinea paginilor se păstrează?', answer: 'Da, paginile sunt așezate în ordinea citirii (de la stânga la dreapta, de sus în jos).' },
    ],
  },

  'combine-single-page': {
    title: 'Combină PDF într-o singură pagină, online gratuit',
    metaDescription: 'Unește paginile PDF într-o pagină continuă. Creează documente derulabile dintr-o singură pagină. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['combinare pagini pdf', 'pdf o singură pagină', 'unire pagini pdf', 'derulare continuă pdf'],
    description: `
      <p>Această pagină are un singur scop: să combine PDF-ul într-o singură pagină, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Stabilește spațierea', description: 'Alege distanța dintre paginile unite.' },
      { step: 3, title: 'Combină și descarcă', description: 'Apasă pe Combine pentru a crea PDF-ul dintr-o singură pagină.' },
    ],
    useCases: [
      { title: 'Documente web', description: 'Creează PDF-uri derulabile pentru încorporare în pagini web.', icon: 'globe' },
      { title: 'Citire continuă', description: 'Transformă documentele paginate în derulare continuă.', icon: 'scroll' },
      { title: 'Conținut lung', description: 'Combină paginile pentru o citire lungă, fără întreruperi.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Există o limită de pagini?', answer: 'Documentele foarte lungi pot fi limitate de memoria browserului.' },
      { question: 'Pot adăuga separatori între pagini?', answer: 'Da, poți adăuga spațiu sau linii între paginile originale.' },
      { question: 'Merge și pentru tipărire?', answer: 'Rezultatul este cel mai potrivit pentru vizualizare pe ecran; pentru machete de tipărire folosește instrumentul N-Up.' },
    ],
  },

  'view-metadata': {
    title: 'Vezi metadatele PDF online gratuit',
    metaDescription: 'Vezi proprietățile documentului PDF. Află autorul, titlul, datele și alte metadate. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['metadate pdf', 'proprietăți document pdf', 'informații pdf', 'detalii fișier pdf'],
    description: `
      <p>Ai nevoie să vezi metadatele fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Vezi proprietățile', description: 'Vezi toate metadatele afișate într-un format ordonat.' },
      { step: 3, title: 'Exportă, dacă ai nevoie', description: 'Opțional, exportă metadatele ca JSON.' },
    ],
    useCases: [
      { title: 'Audit de documente', description: 'Verifică proprietățile documentului pentru conformitate.', icon: 'clipboard-check' },
      { title: 'Verifică autenticitatea', description: 'Controlează datele de creare și informațiile despre autor.', icon: 'shield' },
      { title: 'Informații despre fișier', description: 'Obține informații detaliate despre fișierele PDF.', icon: 'info' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce metadate sunt afișate?', answer: 'Titlul, autorul, subiectul, cuvintele-cheie, creatorul, producătorul, datele și versiunea PDF.' },
      { question: 'Pot edita metadatele aici?', answer: 'Folosește instrumentul Editare metadate pentru a modifica proprietățile documentului.' },
      { question: 'Sunt incluse și metadatele XMP?', answer: 'Da, sunt afișate atât metadatele standard, cât și cele XMP.' },
    ],
  },

  'edit-metadata': {
    title: 'Editează metadatele PDF online gratuit',
    metaDescription: 'Editează proprietățile documentului PDF. Schimbă titlul, autorul, subiectul, cuvintele-cheie, data creării și data modificării. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['editare metadate pdf', 'schimbare proprietăți pdf', 'autor pdf', 'informații document pdf', 'data creării pdf', 'data modificării pdf'],
    description: `
      <p>Editarea metadatelor ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Editează proprietățile și datele', description: 'Modifică titlul, autorul, subiectul, cuvintele-cheie, data creării, data modificării și alte câmpuri.' },
      { step: 3, title: 'Salvează și descarcă', description: 'Apasă pe Save pentru a aplica modificările și a descărca PDF-ul actualizat.' },
    ],
    useCases: [
      { title: 'Adaugă atribuirea', description: 'Setează corect autorul și informațiile despre creator.', icon: 'user' },
      { title: 'Optimizare SEO', description: 'Adaugă cuvinte-cheie și descrieri pentru o căutare mai ușoară.', icon: 'search' },
      { title: 'Corectează datele documentului', description: 'Repară datele de creare sau modificare pentru evidențe corecte.', icon: 'calendar' },
      { title: 'Pregătirea documentului', description: 'Pregătește documentele cu metadate corecte înainte de partajare.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce câmpuri pot edita?', answer: 'Titlul, autorul, subiectul, cuvintele-cheie, creatorul, producătorul, data creării și data modificării.' },
      { question: 'Pot șterge toate metadatele?', answer: 'Folosește instrumentul Eliminare metadate pentru a șterge toate proprietățile documentului.' },
      { question: 'Datele pot fi editate?', answer: 'Da! Poți seta date personalizate de creare și modificare cu câmpurile de selectare a datei. Dacă lași data modificării goală, ea se actualizează automat la ora curentă când salvezi.' },
    ],
  },

  'pdf-to-zip': {
    title: 'PDF-uri în ZIP online gratuit',
    metaDescription: 'Pune mai multe PDF-uri într-o arhivă ZIP. Comprimă și grupează fișierele PDF. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['pdf în zip', 'comprimare pdf-uri', 'grupare pdf', 'arhivare pdf'],
    description: `
      <p>Această pagină are un singur scop: să pună PDF-urile în ZIP, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-urile', description: 'Trage și plasează mai multe fișiere PDF sau apasă pentru a le selecta.' },
      { step: 2, title: 'Configurează arhiva', description: 'Opțional, setează numele arhivei și nivelul de compresie.' },
      { step: 3, title: 'Creează și descarcă', description: 'Apasă pe Create pentru a genera arhiva ZIP.' },
    ],
    useCases: [
      { title: 'Partajare de fișiere', description: 'Grupează mai multe PDF-uri ca să le partajezi mai ușor.', icon: 'share-2' },
      { title: 'Creare de copii de siguranță', description: 'Fă copii de siguranță comprimate ale colecțiilor de PDF-uri.', icon: 'archive' },
      { title: 'Atașamente de e-mail', description: 'Combină PDF-urile într-un singur atașament pentru e-mail.', icon: 'mail' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Cât de mult se comprimă?', answer: 'Compresia ZIP reduce de obicei dimensiunea totală cu 10-30%.' },
      { question: 'Există o limită de fișiere?', answer: 'Poți include până la 100 de PDF-uri într-o singură arhivă.' },
      { question: 'Pot seta o parolă?', answer: 'Crearea de ZIP-uri protejate cu parolă nu este acceptată momentan.' },
    ],
  },

  'compare-pdfs': {
    title: 'Comparare PDF online gratuit',
    metaDescription: 'Compară două documente PDF. Evidențiază diferențele dintre versiuni. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['comparare pdf', 'diferențe între pdf-uri', 'comparare documente', 'comparare versiuni pdf'],
    description: `
      <p>Ai nevoie să compari PDF-uri fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă două PDF-uri', description: 'Încarcă documentul PDF original și pe cel modificat.' },
      { step: 2, title: 'Compară documentele', description: 'Vezi diferențele evidențiate alăturat sau în mod suprapus.' },
      { step: 3, title: 'Exportă rezultatele', description: 'Descarcă un raport de comparare sau un PDF adnotat.' },
    ],
    useCases: [
      { title: 'Verificarea contractelor', description: 'Compară versiunile contractului ca să identifici modificările.', icon: 'file-text' },
      { title: 'Revizuirea documentelor', description: 'Verifică editările dintre versiunile documentului.', icon: 'git-compare' },
      { title: 'Asigurarea calității', description: 'Verifică dacă au fost făcute doar modificările dorite.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce tipuri de diferențe sunt detectate?', answer: 'Adăugări, ștergeri și modificări de text, plus schimbări de formatare.' },
      { question: 'Pot compara documente scanate?', answer: 'Documentele scanate ar trebui mai întâi procesate OCR pentru compararea textului.' },
      { question: 'Există comparare vizuală?', answer: 'Da, modul suprapus arată diferențele vizuale dintre pagini.' },
    ],
  },

  'posterize-pdf': {
    title: 'Poster PDF din pagini mari, online gratuit',
    metaDescription: 'Împarte paginile PDF mari în bucăți tipăribile. Creează postere din pagini PDF. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['poster pdf', 'împărțire pdf în bucăți', 'tipărire format mare', 'poster din pdf'],
    description: `
      <p>Transformarea unui PDF în poster ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează PDF-ul de format mare sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Configurează bucățile', description: 'Stabilește dimensiunea grilei, suprapunerea și mărimea hârtiei de ieșire.' },
      { step: 3, title: 'Creează și descarcă', description: 'Apasă pe Create pentru a genera bucățile tipăribile.' },
    ],
    useCases: [
      { title: 'Tipărire de postere', description: 'Tipărește postere mari pe hârtie standard.', icon: 'maximize-2' },
      { title: 'Tipărire de hărți', description: 'Tipărește hărți mari pe secțiuni, pentru asamblare.', icon: 'map' },
      { title: 'Reproducere de lucrări de artă', description: 'Creează tipărituri mari din lucrări de artă în PDF.', icon: 'image' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce suprapunere ar trebui să folosesc?', answer: 'Se recomandă o suprapunere de 10-20 mm pentru o aliniere ușoară la asamblare.' },
      { question: 'Pot adăuga semne de tăiere?', answer: 'Da, poți adăuga semne de tăiere care ajută la tăiere și aliniere.' },
      { question: 'Ce mărimi de hârtie sunt acceptate?', answer: 'Sunt acceptate A4, Letter, A3 și mărimi personalizate.' },
    ],
  },

  'fix-page-size': {
    title: 'Corectare dimensiune pagină PDF online gratuit',
    metaDescription: 'Standardizează dimensiunile paginilor PDF. Transformă toate paginile la dimensiuni uniforme. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['corectare dimensiune pagină pdf', 'standardizare pdf', 'pagini uniforme pdf', 'redimensionare pagini pdf'],
    description: `
      <p>Această pagină are un singur scop: să corecteze dimensiunea paginilor, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Selectează dimensiunea țintă', description: 'Alege o mărime standard sau introdu dimensiuni personalizate.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Apasă pe Apply pentru a standardiza paginile și a descărca fișierul.' },
    ],
    useCases: [
      { title: 'Pregătire pentru tipărire', description: 'Standardizează paginile pentru o tipărire uniformă.', icon: 'printer' },
      { title: 'Curățarea documentului', description: 'Repară documentele cu dimensiuni de pagină neuniforme.', icon: 'file-check' },
      { title: 'Documente profesionale', description: 'Creează documente uniforme pentru distribuire.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Cum este tratat conținutul?', answer: 'Conținutul este scalat ca să încapă sau este centrat pe noua dimensiune a paginii.' },
      { question: 'Pot păstra proporțiile?', answer: 'Da, conținutul poate fi scalat proporțional ca să încapă.' },
      { question: 'Ce mărimi standard sunt disponibile?', answer: 'A4, A3, Letter, Legal și alte mărimi uzuale.' },
    ],
  },

  'linearize-pdf': {
    title: 'Linearizare PDF online gratuit',
    metaDescription: 'Optimizează PDF-ul pentru vizualizare rapidă pe web. Activează încărcarea progresivă. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['linearizare pdf', 'vizualizare rapidă web pdf', 'optimizare pdf', 'încărcare progresivă pdf'],
    description: `
      <p>Ai nevoie să linearizezi un PDF fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Linearizează', description: 'Apasă pe Linearize pentru a optimiza fișierul pentru vizualizare web.' },
      { step: 3, title: 'Descarcă', description: 'Descarcă PDF-ul optimizat.' },
    ],
    useCases: [
      { title: 'Publicare web', description: 'Optimizează PDF-urile pentru descărcare de pe site.', icon: 'globe' },
      { title: 'Atașamente de e-mail', description: 'Creează PDF-uri care se deschid mai repede pentru destinatari.', icon: 'mail' },
      { title: 'Documente online', description: 'Îmbunătățește experiența de vizualizare a documentelor online.', icon: 'cloud' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce este linearizarea?', answer: 'Linearizarea reorganizează datele PDF pentru încărcare progresivă.' },
      { question: 'Reduce dimensiunea fișierului?', answer: 'Linearizarea poate mări ușor fișierul, din cauza structurii adăugate.' },
      { question: 'Este compatibilă cu toate cititoarele?', answer: 'Da, PDF-urile linearizate funcționează în toate cititoarele PDF.' },
    ],
  },

  'page-dimensions': {
    title: 'Dimensiuni pagini PDF online gratuit',
    metaDescription: 'Analizează dimensiunile paginilor PDF. Vezi dimensiunile tuturor paginilor din document. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['dimensiune pagină pdf', 'dimensiuni pagini pdf', 'măsurători pdf', 'mărime document pdf'],
    description: `
      <p>Verificarea dimensiunilor paginilor ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Vezi dimensiunile', description: 'Vezi dimensiunile afișate pentru toate paginile.' },
      { step: 3, title: 'Exportă raportul', description: 'Opțional, exportă dimensiunile ca JSON.' },
    ],
    useCases: [
      { title: 'Planificarea tipăririi', description: 'Verifică dimensiunile paginilor înainte de tipărire.', icon: 'printer' },
      { title: 'Analiza documentului', description: 'Identifică paginile cu dimensiuni neobișnuite.', icon: 'search' },
      { title: 'Controlul calității', description: 'Verifică dacă dimensiunile paginilor respectă specificațiile.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce unități sunt disponibile?', answer: 'Inch, milimetri, centimetri și puncte.' },
      { question: 'Arată și orientarea?', answer: 'Da, este indicată orientarea portret sau peisaj.' },
      { question: 'Pot corecta dimensiunile neuniforme?', answer: 'Folosește instrumentul Corectare dimensiune pagină pentru a standardiza dimensiunile.' },
    ],
  },

  'remove-restrictions': {
    title: 'Eliminare restricții PDF online gratuit',
    metaDescription: 'Elimină restricțiile din PDF. Deblochează permisiunile de tipărire, copiere și editare. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['eliminare restricții pdf', 'deblocare pdf', 'permisiuni pdf', 'pdf fără restricții'],
    description: `
      <p>Această pagină are un singur scop: să elimine restricțiile, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul restricționat', description: 'Trage și plasează PDF-ul restricționat sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Elimină restricțiile', description: 'Apasă pe Remove pentru a debloca documentul.' },
      { step: 3, title: 'Descarcă', description: 'Descarcă PDF-ul fără restricții.' },
    ],
    useCases: [
      { title: 'Activează tipărirea', description: 'Deblochează PDF-urile care împiedică tipărirea.', icon: 'printer' },
      { title: 'Activează copierea', description: 'Permite selectarea și copierea textului.', icon: 'copy' },
      { title: 'Activează editarea', description: 'Elimină restricțiile de editare a documentului.', icon: 'edit' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Este legal?', answer: 'Eliminarea restricțiilor din documente pe care le deții sau asupra cărora ai drepturi este, în general, legală.' },
      { question: 'Poate elimina parolele de deschidere?', answer: 'Nu, pentru documentele protejate cu parolă folosește instrumentul Decriptare PDF.' },
      { question: 'Conținutul va fi afectat?', answer: 'Nu, sunt eliminate doar restricțiile; conținutul rămâne neschimbat.' },
    ],
  },

  'repair-pdf': {
    title: 'Reparare PDF online gratuit',
    metaDescription: 'Repară fișiere PDF corupte. Recuperează și repară documente deteriorate. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['reparare pdf', 'pdf corupt', 'recuperare pdf', 'reparare fișier pdf deteriorat'],
    description: `
      <p>Ai nevoie să repari un PDF fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul deteriorat', description: 'Trage și plasează PDF-ul corupt sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Repară documentul', description: 'Apasă pe Repair pentru a încerca recuperarea.' },
      { step: 3, title: 'Descarcă', description: 'Descarcă PDF-ul reparat, dacă repararea a reușit.' },
    ],
    useCases: [
      { title: 'Recuperează fișiere', description: 'Recuperează PDF-urile care nu se deschid corect.', icon: 'refresh-cw' },
      { title: 'Corectează erori', description: 'Repară fișierele care afișează mesaje de eroare.', icon: 'wrench' },
      { title: 'Restaurează conținutul', description: 'Recuperează conținutul din fișiere parțial corupte.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Toate PDF-urile pot fi reparate?', answer: 'Reușita depinde de tipul și de gravitatea coruperii.' },
      { question: 'Va fi recuperat tot conținutul?', answer: 'Instrumentul recuperează cât de mult se poate; fișierele grav deteriorate pot avea pierderi.' },
      { question: 'Ar trebui să păstrez originalul?', answer: 'Da, păstrează întotdeauna fișierul original ca rezervă.' },
    ],
  },

  'encrypt-pdf': {
    title: 'Criptare PDF cu parolă online gratuit',
    metaDescription: 'Protejează fișierele PDF cu parolă. Adaugă criptare și setează permisiuni. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['criptare pdf cu parolă', 'protejare pdf cu parolă', 'securizare pdf', 'parolă pdf'],
    description: `
      <p>Criptarea unui PDF ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Setează parolele', description: 'Introdu parola de utilizator și/sau parola de proprietar. Configurează permisiunile.' },
      { step: 3, title: 'Criptează și descarcă', description: 'Apasă pe Encrypt pentru a securiza PDF-ul și a-l descărca.' },
    ],
    useCases: [
      { title: 'Documente confidențiale', description: 'Protejează documentele de afaceri sensibile.', icon: 'lock' },
      { title: 'Fișiere personale', description: 'Securizează documente personale, precum declarațiile fiscale.', icon: 'shield' },
      { title: 'Distribuire controlată', description: 'Limitează ce pot face destinatarii cu documentele.', icon: 'key' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Care este diferența dintre parola de utilizator și cea de proprietar?', answer: 'Parola de utilizator împiedică deschiderea; parola de proprietar controlează permisiunile.' },
      { question: 'Ce criptare este folosită?', answer: 'Sunt disponibile opțiuni de criptare AES pe 128 de biți sau 256 de biți.' },
      { question: 'Pot seta permisiuni fără parolă de utilizator?', answer: 'Da, poți seta doar o parolă de proprietar pentru a controla permisiunile.' },
    ],
  },

  'sanitize-pdf': {
    title: 'Curățare PDF de date ascunse, online gratuit',
    metaDescription: 'Elimină datele ascunse din PDF-uri. Curăță metadatele, scripturile și informațiile sensibile. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['curățare pdf', 'eliminare date ascunse pdf', 'confidențialitate pdf', 'sanitizare pdf'],
    description: `
      <p>Această pagină are un singur scop: să curețe PDF-ul, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Selectează ce elimini', description: 'Alege ce tipuri de date ascunse vrei să ștergi.' },
      { step: 3, title: 'Curăță și descarcă', description: 'Apasă pe Sanitize pentru a curăța PDF-ul și a-l descărca.' },
    ],
    useCases: [
      { title: 'Publicare publică', description: 'Pregătește documentele pentru distribuire publică.', icon: 'globe' },
      { title: 'Protecția confidențialității', description: 'Elimină informațiile personale înainte de partajare.', icon: 'shield' },
      { title: 'Conformitate de securitate', description: 'Respectă cerințele de securitate pentru manipularea documentelor.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce date ascunse sunt eliminate?', answer: 'Metadatele, scripturile, atașamentele, comentariile, datele din formulare și straturile ascunse.' },
      { question: 'Conținutul vizibil va fi afectat?', answer: 'Nu, sunt eliminate doar datele ascunse; conținutul vizibil rămâne.' },
      { question: 'Este reversibil?', answer: 'Nu, datele eliminate nu pot fi recuperate. Păstrează o copie de rezervă a originalului.' },
    ],
  },

  'find-and-redact': {
    title: 'Căutare și cenzurare text PDF online gratuit',
    metaDescription: 'Caută și cenzurează text pe toate paginile unui PDF. Cenzurează în bloc informații sensibile precum numere de cont, nume și altele. Instrument online gratuit.',
    keywords: ['cenzurare text pdf', 'căutare și redactare pdf', 'redactare în bloc pdf', 'eliminare text pdf', 'ascundere date sensibile pdf', 'cenzurare pdf'],
    description: `
      <p>Ai nevoie să cauți și să cenzurezi fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Caută textul', description: 'Introdu textul, numărul sau modelul regex pe care vrei să îl găsești și să îl cenzurezi.' },
      { step: 3, title: 'Verifică și selectează', description: 'Previzualizează toate potrivirile și selectează-le pe cele de cenzurat.' },
      { step: 4, title: 'Aplică cenzurarea', description: 'Personalizează aspectul cenzurării și aplic-o potrivirilor selectate.' },
    ],
    useCases: [
      { title: 'Conformitate privind confidențialitatea', description: 'Cenzurează informațiile personale pentru a respecta GDPR, HIPAA sau alte reglementări.', icon: 'shield' },
      { title: 'Documente juridice', description: 'Elimină datele confidențiale din documentele juridice înainte de partajare.', icon: 'scale' },
      { title: 'Evidențe financiare', description: 'Cenzurează numerele de cont, CNP-urile sau datele financiare din extrase.', icon: 'credit-card' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Cenzurarea este permanentă?', answer: 'Da, cenzurarea elimină permanent textul de dedesubt. Conținutul original nu poate fi recuperat. Păstrează întotdeauna o copie de rezervă a fișierului original.' },
      { question: 'Pot cenzura imagini sau text scanat?', answer: 'Acest instrument funcționează cu PDF-uri bazate pe text. Pentru documente scanate, ar trebui să folosești cenzurarea manuală pe zone.' },
      { question: 'Pot personaliza aspectul cenzurării?', answer: 'Da, poți seta culoarea cenzurării, poți adăuga borduri și, opțional, text de înlocuire precum „[REDACTAT]”.' },
      { question: 'Cum funcționează căutarea regex?', answer: 'Activează „Use Regular Expression” pentru a căuta cu modele regex. De exemplu, \\d{4}-\\d{4}-\\d{4}-\\d{4} pentru a găsi numere de card de credit.' },
    ],
  },

  'redact-pdf': {
    title: 'Cenzurare PDF online gratuit',
    metaDescription: 'Acoperă vizual cu negru, mozaic sau estompare informațiile sensibile din fișierele PDF. Rasterizare fizică ireversibilă și curățare profundă a metadatelor pentru protecția confidențialității.',
    keywords: ['cenzurare pdf', 'acoperire cu negru pdf', 'mozaic pdf', 'estompare pdf', 'confidențialitate pdf', 'eliminare date sensibile pdf', 'editor pdf securizat'],
    description: `
      <p>Cenzurarea unui PDF ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă documentul PDF', description: 'Selectează sau trage și plasează fișierul PDF pe care vrei să îl cenzurezi.' },
      { step: 2, title: 'Marchează zonele sensibile', description: 'Apasă și trage pe orice pagină pentru a desena casete de cenzurare în jurul conținutului confidențial.' },
      { step: 3, title: 'Alege stilul de cenzurare', description: 'Selectează acoperire cu negru, acoperire cu alb, mozaic (dimensiune de pixel reglabilă) sau estompare. Activează previzualizarea în timp real ca să verifici rezultatul.' },
      { step: 4, title: 'Exportă PDF-ul securizat', description: 'Apasă pe „Generate Secured PDF” pentru a executa aplatizarea ireversibilă, ștergerea metadatelor și descărcarea documentului securizat.' },
    ],
    useCases: [
      { title: 'Confidențialitate și conformitate', description: 'Mască în siguranță informațiile de identificare personală (PII) pentru a respecta cerințele GDPR, HIPAA sau CCPA.', icon: 'shield' },
      { title: 'Partajare juridică și de afaceri confidențială', description: 'Ascunde secretele comerciale, termenii tranzacțiilor, semnăturile și ștampilele înainte de publicare sau distribuire externă.', icon: 'file-text' },
      { title: 'Protecție financiară și de identitate', description: 'Ascunde numerele de cont bancar, codurile fiscale, detaliile cardurilor de credit și numerele actelor de identitate din extrase și facturi.', icon: 'lock' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Poate cineva recupera informațiile cenzurate copiind textul sau inspectând straturile?', answer: 'Nu. Zonele cenzurate trec printr-o aplatizare cu ardere fizică a pixelilor. Textul, vectorii și obiectele de dedesubt sunt eliminate complet din structura fișierului, deci recuperarea este imposibilă.' },
      { question: 'Care este diferența dintre acoperirea cu negru, mozaic și estompare?', answer: 'Acoperirea cu negru creează o mască neagră solidă (standard pentru documente juridice); acoperirea cu alb oferă o mască albă curată; mozaicul creează o grilă pixelată; iar estomparea produce un efect moale de sticlă mată.' },
      { question: 'Fișierele sunt încărcate pe serverele voastre?', answer: 'Nu. Toată randarea, cenzurarea, aplatizarea și generarea PDF-ului au loc integral în memoria browserului tău. Documentele nu părăsesc niciodată dispozitivul.' },
      { question: 'Ce metadate sunt eliminate?', answer: 'Titlul, autorul, subiectul, cuvintele-cheie, creatorul, producătorul, data creării, data modificării și fluxurile extinse de metadate XMP sunt șterse temeinic.' },
    ],
  },

  'decrypt-pdf': {
    title: 'Decriptare PDF – eliminare parolă online gratuit',
    metaDescription: 'Elimină parola din fișierele PDF. Deblochează documentele protejate cu parolă. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['decriptare pdf', 'eliminare parolă pdf', 'deblocare pdf cu parolă', 'scoatere parolă pdf'],
    description: `
      <p>Această pagină are un singur scop: să decripteze PDF-ul, rapid și gratuit. Adaugă fișierul, verifică previzualizarea sau opțiunile, rulează instrumentul și salvează rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, deci paginile sensibile rămân private și nu aștepți la coadă pe un server la distanță.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe fișierul rezultat. Folosește-l de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul protejat', description: 'Trage și plasează PDF-ul protejat cu parolă.' },
      { step: 2, title: 'Introdu parola', description: 'Introdu parola curentă a documentului.' },
      { step: 3, title: 'Decriptează și descarcă', description: 'Apasă pe Decrypt pentru a elimina protecția și a descărca fișierul.' },
    ],
    useCases: [
      { title: 'Elimină parolele vechi', description: 'Deblochează documentele când parola nu mai este necesară.', icon: 'unlock' },
      { title: 'Simplifică accesul', description: 'Creează copii neprotejate pentru o partajare mai ușoară.', icon: 'share-2' },
      { title: 'Arhivează documente', description: 'Elimină parolele înainte de arhivarea pe termen lung.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Poate sparge parole necunoscute?', answer: 'Nu, trebuie să cunoști parola curentă pentru a decripta.' },
      { question: 'Fișierul original este modificat?', answer: 'Nu, se creează o copie nouă, neprotejată.' },
      { question: 'Dacă am uitat parola?', answer: 'Din păcate, nu putem recupera parolele uitate.' },
    ],
  },

  'flatten-pdf': {
    title: 'Aplatizare PDF online gratuit',
    metaDescription: 'Aplatizează formularele și adnotările PDF. Fă conținutul needitabil. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['aplatizare pdf', 'aplatizare formulare pdf', 'aplatizare adnotări pdf', 'pdf needitabil'],
    description: `
      <p>Ai nevoie să aplatizezi un PDF fără să instalezi programe și fără să îți dai fișierul unui site cu încărcare? Acest instrument gratuit KixPDF face treaba chiar în fila browserului — deschide-l, adaugă fișierul, ajustează opțiunile și descarcă rezultatul final.</p>
      <p>Pentru că totul se prelucrează local, pe dispozitivul tău, documentele private precum contractele, extrasele și scanările de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone, iar pagina rămâne aici pentru următorul fișier din inbox — pune-o la marcaje și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează PDF-ul cu formulare sau adnotări.' },
      { step: 2, title: 'Selectează ce aplatizezi', description: 'Alege să aplatizezi formularele, adnotările sau ambele.' },
      { step: 3, title: 'Aplatizează și descarcă', description: 'Apasă pe Flatten pentru a crea PDF-ul static.' },
    ],
    useCases: [
      { title: 'Finalizează formularele', description: 'Blochează datele completate în formular ca să împiedici modificările.', icon: 'lock' },
      { title: 'Păstrează adnotările', description: 'Fă adnotările permanente în document.', icon: 'check-circle' },
      { title: 'Arhivează documente', description: 'Creează versiuni needitabile pentru arhivare.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Aplatizarea este reversibilă?', answer: 'Nu, aplatizarea este permanentă. Păstrează o copie de rezervă a originalului.' },
      { question: 'Aspectul se va schimba?', answer: 'Nu, documentul arată la fel, dar nu mai este interactiv.' },
      { question: 'Reduce dimensiunea fișierului?', answer: 'Uneori, pentru că elementele interactive sunt transformate în conținut mai simplu.' },
    ],
  },

  'remove-metadata': {
    title: 'Eliminare metadate PDF online gratuit',
    metaDescription: 'Șterge metadatele din fișierele PDF. Elimină autorul, datele și proprietățile documentului. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['eliminare metadate pdf', 'ștergere metadate pdf', 'confidențialitate pdf', 'pdf anonim'],
    description: `
      <p>Eliminarea metadatelor ar trebui să dureze câteva secunde, nu cât instalarea unui program. Trage fișierul în această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără cont.</p>
      <p>Documentul este prelucrat integral în browserul tău, deci nimic nu este încărcat, stocat sau partajat. Este o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie apoi unit, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau apasă pentru a-l selecta.' },
      { step: 2, title: 'Elimină metadatele', description: 'Apasă pe Remove pentru a șterge toate metadatele.' },
      { step: 3, title: 'Descarcă', description: 'Descarcă PDF-ul fără metadate.' },
    ],
    useCases: [
      { title: 'Protecția confidențialității', description: 'Elimină informațiile personale înainte de partajare.', icon: 'shield' },
      { title: 'Documente anonime', description: 'Creează documente fără atribuirea autorului.', icon: 'user-x' },
      { title: 'Distribuire curată', description: 'Distribuie documente fără metadate interne.', icon: 'send' },
    ],
    faq: [
      { question: 'Instrumentul este chiar gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Prelucrarea are loc local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce metadate sunt eliminate?', answer: 'Autorul, titlul, subiectul, cuvintele-cheie, datele, creatorul și informațiile despre producător.' },
      { question: 'Sunt eliminate și metadatele XMP?', answer: 'Da, sunt șterse atât metadatele standard, cât și cele XMP.' },
      { question: 'Conținutul va fi afectat?', answer: 'Nu, sunt eliminate doar metadatele; conținutul documentului rămâne neschimbat.' },
    ],
  },

'change-permissions': {
    title: 'Schimbare permisiuni PDF online gratuit',
    metaDescription: 'Modifici permisiunile PDF: controlezi imprimarea, copierea și editarea. Gratuit online, fără încărcare — fișierele rămân în browserul tău.',
    keywords: ['permisiuni PDF', 'schimbare acces PDF', 'restricționare PDF', 'securitate PDF'],
    description: `
      <p>Pagina asta are un singur rost: schimbi permisiunile unui PDF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Setează permisiunile', description: 'Activează sau dezactivează imprimarea, copierea, editarea și adnotările.' },
      { step: 3, title: 'Aplică și descarcă', description: 'Setează parola de proprietar și descarcă PDF-ul restricționat.' },
    ],
    useCases: [
      { title: 'Împiedică copierea', description: 'Dezactivează copierea textului ca să-ți protejezi conținutul.', icon: 'copy' },
      { title: 'Controlează imprimarea', description: 'Restricționează sau permite imprimarea documentului.', icon: 'printer' },
      { title: 'Limitează editarea', description: 'Împiedică modificarea documentului.', icon: 'edit-3' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Am nevoie de o parolă?', answer: 'Da, e nevoie de o parolă de proprietar ca permisiunile să fie aplicate.' },
      { question: 'Permisiunile pot fi eliminate?', answer: 'Da, cu parola de proprietar sau cu instrumentul de eliminare a restricțiilor.' },
      { question: 'Toate cititoarele PDF sunt compatibile?', answer: 'Majoritatea cititoarelor PDF respectă permisiunile, dar unele s-ar putea să nu le aplice.' },
    ],
  },

  'pdf-to-docx': {
    title: 'Convertire PDF în Word online gratuit',
    metaDescription: 'Convertești PDF în document Word (DOCX) editabil, cu păstrarea formatării și a așezării în pagină. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['convertire PDF în Word online gratuit', 'PDF în DOCX', 'PDF în Word editabil', 'transformare PDF în document Word'],
    description: `
      <p>Ai nevoie să transformi un PDF în Word fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Convertește', description: 'Așteaptă să se termine procesul de conversie.' },
      { step: 3, title: 'Descarcă documentul Word', description: 'Descarcă fișierul DOCX complet editabil.' },
    ],
    useCases: [
      { title: 'Editare contracte', description: 'Transformă contractele PDF în Word pentru editare și revizuire.', icon: 'file-text' },
      { title: 'Actualizare CV-uri', description: 'Actualizează CV-uri vechi în PDF convertindu-le în Word.', icon: 'user' },
      { title: 'Reutilizare conținut', description: 'Extrage conținut din rapoarte PDF pentru alte documente.', icon: 'copy' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Se păstrează formatarea?', answer: 'Da, instrumentul încearcă să păstreze așezarea, fonturile și imaginile cât mai fidel.' },
      { question: 'Pot converti PDF-uri scanate?', answer: 'PDF-urile scanate vor fi convertite ca imagini în Word, dacă nu folosești mai întâi OCR.' },
      { question: 'E compatibil cu Word?', answer: 'Da, rezultatul e un fișier .docx standard, compatibil cu Microsoft Word și Google Docs.' },
    ],
  },

  'pdf-to-markdown': {
    title: 'Convertire PDF în Markdown online gratuit',
    metaDescription: 'Convertești PDF în format Markdown, extragi textul și păstrezi formatarea, titlurile și listele. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['PDF în Markdown', 'convertire PDF în MD', 'extragere text PDF', 'convertor Markdown', 'PDF în text'],
    description: `
      <p>Conversia PDF în Markdown ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Setează intervalul de pagini, alege dacă incluzi numerele paginilor și ajustează întreruperile de rând.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Dă clic pe Convertește ca să generezi fișierul Markdown și să-l descarci.' },
    ],
    useCases: [
      { title: 'Documentație', description: 'Transformă manuale și ghiduri PDF în Markdown pentru documentație versionată.', icon: 'file-text' },
      { title: 'Luare de notițe', description: 'Extrage conținut din articole și cărți PDF pentru sistemul tău de notițe.', icon: 'edit-3' },
      { title: 'Migrare conținut', description: 'Mută conținut PDF pe platforme CMS care suportă Markdown.', icon: 'copy' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Se păstrează formatarea?', answer: 'Instrumentul încearcă să detecteze titlurile după mărimea fontului, plus listele cu buline sau numerotate. Așezările complexe pot cere ajustări manuale.' },
      { question: 'Pot converti doar anumite pagini?', answer: 'Da, poți indica un interval de genul „1-3, 5, 7”, ca să convertești doar paginile alea.' },
      { question: 'Merge cu PDF-uri scanate?', answer: 'PDF-urile scanate conțin imagini, nu text. Folosește mai întâi instrumentul nostru OCR ca să extragi textul, apoi convertește în Markdown.' },
    ],
  },

  'deskew-pdf': {
    title: 'Îndreptare PDF scanat online gratuit',
    metaDescription: 'Îndrepți automat paginile PDF scanate sau înclinate, cu detectare precisă a unghiului. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['îndreptare PDF scanat', 'corectare scanare înclinată', 'rotire automată PDF', 'corectare unghi PDF', 'îndreptare pagini scanate'],
    description: `
      <p>Pagina asta are un singur rost: îndrepți un PDF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează PDF-ul scanat sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Configurează setările', description: 'Ajustează sensibilitatea pragului și DPI-ul, dacă e nevoie de o detectare mai bună.' },
      { step: 3, title: 'Procesează și descarcă', description: 'Dă clic pe Îndreaptă ca să aliniezi paginile și descarcă PDF-ul corectat.' },
    ],
    useCases: [
      { title: 'Documente scanate', description: 'Repară paginile scanate strâmb din alimentatoarele de documente.', icon: 'scan' },
      { title: 'Scanări cu telefonul', description: 'Corectează pozele înclinate cu documente, făcute cu smartphone-ul.', icon: 'smartphone' },
      { title: 'Restaurare arhive', description: 'Îndreaptă arhivele vechi scanate, pentru o citire mai ușoară.', icon: 'archive' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Cât de precisă e detectarea unghiului?', answer: 'Instrumentul folosește analiza variației profilului de proiecție ca să detecteze înclinări de până la ±10 grade, cu precizie mare. Paginile cu unghi sub 0,3 grade sunt sărite automat.' },
      { question: 'Calitatea textului va fi afectată?', answer: 'La rotiri multiplu de 90 de grade nu se pierde deloc calitate. La alte unghiuri, instrumentul rotunjește la cel mai apropiat grad și păstrează o calitate bună.' },
      { question: 'Pot îndrepta doar anumite pagini?', answer: 'Instrumentul analizează toate paginile, dar le corectează doar pe cele cu înclinare peste pragul de sensibilitate. Paginile aproape drepte rămân neschimbate.' },
      { question: 'Ce e pragul de sensibilitate?', answer: 'Valorile 1-10 corectează doar înclinările evidente, 11-20 detectează înclinarea moderată, iar 21-30 prind unghiurile fine. Implicit e 10, pentru o detectare echilibrată.' },
      { question: 'Cât durează procesarea?', answer: 'Depinde de mărimea fișierului și de DPI. 150 DPI (implicit) oferă un echilibru bun între viteză și precizie. Un DPI mai mare e mai precis, dar mai lent.' },
    ],
  },

  'pdf-booklet': {
    title: 'Creator broșură PDF online gratuit',
    metaDescription: 'Creezi așezări de broșură din PDF pentru tipar, cu pagini aranjate pentru legare cu capse pe cotor și mai multe opțiuni de grilă. Gratuit online, fără încărcare.',
    keywords: ['broșură PDF', 'creator broșuri', 'tipărire broșură', 'legare cu capse', 'impunere pagini PDF'],
    description: `
      <p>Ai nevoie de o broșură PDF fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă documentul PDF pe care vrei să-l transformi în broșură.' },
      { step: 2, title: 'Alege așezarea', description: 'Alege modul grilă, mărimea hârtiei, orientarea și opțiunile de rotire.' },
      { step: 3, title: 'Creează și descarcă', description: 'Generează așezarea de broșură și descarc-o pentru tipar.' },
    ],
    useCases: [
      { title: 'Pliante', description: 'Creează pliante gata de împăturit din documente PDF obișnuite.', icon: 'book-open' },
      { title: 'Reviste independente', description: 'Produ reviste auto-publicate, cu impunerea corectă a paginilor.', icon: 'book' },
      { title: 'Programe de eveniment', description: 'Creează broșuri-program profesionale pentru evenimente.', icon: 'calendar' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce e legarea cu capse pe cotor?', answer: 'E o metodă de legare în care colile împăturite se îmbină una în alta și se capsează prin împăturire.' },
      { question: 'Ce mod grilă ar trebui să folosesc?', answer: '1x2 e standard pentru broșuri. Folosește 2x2 sau mai mare pentru tipar multiplu pe coală, ca să economisești hârtie.' },
      { question: 'Pot previzualiza așezarea?', answer: 'Da, instrumentul îți arată o previzualizare înainte să genereze broșura finală.' },
    ],
  },

  'rasterize-pdf': {
    title: 'Rasterizare PDF online gratuit',
    metaDescription: 'Convertești paginile PDF în imagini de calitate mare, export PNG, JPEG sau WebP, cu DPI personalizat. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['rasterizare PDF', 'PDF în imagine', 'PDF în PNG', 'PDF în JPEG', 'convertire pagini PDF în imagini'],
    description: `
      <p>Rasterizarea unui PDF ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l alegi.' },
      { step: 2, title: 'Configurează ieșirea', description: 'Alege DPI-ul, formatul de ieșire (PNG/JPEG/WebP), calitatea și intervalul de pagini.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Procesează paginile și descarcă imaginile individual sau ca arhivă ZIP.' },
    ],
    useCases: [
      { title: 'Rețele sociale', description: 'Transformă diapozitivele PDF în imagini pentru postări pe rețelele sociale.', icon: 'share-2' },
      { title: 'Miniaturi', description: 'Generează miniaturi de previzualizare pentru documente PDF.', icon: 'image' },
      { title: 'Publicare web', description: 'Convertește conținut PDF în formate de imagine prietenoase cu webul.', icon: 'globe' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce DPI ar trebui să folosesc?', answer: '72 DPI pentru ecran, 150 DPI pentru uz general, 300 DPI pentru calitate de tipar.' },
      { question: 'Ce format e cel mai bun?', answer: 'PNG pentru calitate și transparență, JPEG pentru mărime mică, WebP pentru web modern.' },
      { question: 'Pot converti doar anumite pagini?', answer: 'Da, indică intervale de genul „1-5, 8, 10-15”, ca să convertești doar paginile alea.' },
    ],
  },

  'markdown-to-pdf': {
    title: 'Convertire Markdown în PDF online gratuit',
    metaDescription: 'Convertești fișiere Markdown în documente PDF frumos formatate, cu suport GitHub Flavored Markdown și evidențiere sintaxă. Instrument online gratuit.',
    keywords: ['Markdown în PDF', 'MD în PDF', 'convertire Markdown', 'GFM în PDF', 'convertor Markdown'],
    description: `
      <p>Pagina asta are un singur rost: transformi Markdown în PDF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul Markdown', description: 'Încarcă fișierul .md sau .markdown.' },
      { step: 2, title: 'Alege tema', description: 'Alege o temă vizuală și configurează setările paginii.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Generează PDF-ul stilizat și descarcă-l.' },
    ],
    useCases: [
      { title: 'Documentație', description: 'Transformă fișiere README și documentații în PDF-uri ușor de distribuit.', icon: 'file-text' },
      { title: 'Export notițe', description: 'Exportă notițele Markdown în PDF pentru tipar sau distribuire.', icon: 'edit-3' },
      { title: 'Rapoarte', description: 'Creează rapoarte din Markdown, cu stilizare profesională.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'GitHub Flavored Markdown e suportat?', answer: 'Da, tabelele, listele de sarcini, tăierea textului și alte funcții GFM sunt suportate.' },
      { question: 'Pot personaliza stilizarea?', answer: 'Alege dintre temele presetate sau adaugă CSS personalizat, pentru control deplin.' },
      { question: 'Blocurile de cod sunt evidențiate?', answer: 'Da, blocurile de cod includ evidențierea sintaxei pentru limbajele obișnuite.' },
    ],
  },

  'email-to-pdf': {
    title: 'Convertire e-mail în PDF online gratuit',
    metaDescription: 'Convertești fișiere e-mail (.eml, .msg) în documente PDF, cu păstrarea formatării, imaginilor inline, linkurilor active și atașamentelor încorporate. Gratuit online.',
    keywords: ['e-mail în PDF', 'EML în PDF', 'MSG în PDF', 'convertire e-mail', 'salvare e-mail ca PDF', 'Outlook în PDF', 'arhivare e-mail PDF'],
    description: `
      <p>Ai nevoie să transformi un e-mail în PDF fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul e-mail', description: 'Încarcă fișierul e-mail .eml sau .msg.' },
      { step: 2, title: 'Configurează opțiunile', description: 'Setează mărimea paginii, formatul datei, fusul orar și alege câmpurile de inclus.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Convertește în PDF cu atașamente încorporate și descarcă rezultatul.' },
    ],
    useCases: [
      { title: 'Evidențe juridice', description: 'Arhivează e-mailuri importante ca PDF cu atașamente încorporate, pentru documentație juridică.', icon: 'scale' },
      { title: 'Arhive de afaceri', description: 'Transformă corespondența de afaceri în PDF, pentru păstrare pe termen lung.', icon: 'briefcase' },
      { title: 'Păstrare probe', description: 'Salvează probele din e-mailuri, cu imagini inline și atașamente, într-un PDF needitabil.', icon: 'shield' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce formate de e-mail sunt suportate?', answer: 'Atât .eml (RFC 822), cât și .msg (Microsoft Outlook) sunt complet suportate.' },
      { question: 'Atașamentele sunt incluse?', answer: 'Da! Atașamentele sunt încorporate direct în fișierul PDF. Le poți extrage din PDF cu un cititor PDF compatibil.' },
      { question: 'Imaginile inline se afișează?', answer: 'Da, imaginile inline referențiate prin CID (Content-ID) sunt convertite automat în URI-uri de date base64 și afișate în PDF.' },
      { question: 'Linkurile sunt active?', answer: 'Da, toate linkurile HTML (etichetele <a>) și URL-urile din e-mailurile text simplu devin linkuri active în PDF.' },
      { question: 'Formatarea e-mailului se păstrează?', answer: 'Da, e-mailurile HTML își păstrează formatarea cât mai fidel, inclusiv stilurile, imaginile și linkurile.' },
    ],
  },

  'cbz-to-pdf': {
    title: 'Convertire CBZ în PDF online gratuit',
    metaDescription: 'Convertești arhive de benzi desenate (CBZ) în PDF, cu păstrarea ordinii și calității imaginilor. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['CBZ în PDF', 'benzi desenate în PDF', 'convertire CBZ', 'convertor benzi desenate', 'manga în PDF'],
    description: `
      <p>Conversia CBZ în PDF ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul CBZ', description: 'Încarcă arhiva .cbz cu benzi desenate.' },
      { step: 2, title: 'Alege opțiunile', description: 'Alege mărimea paginii și setările de calitate a imaginii.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Convertește în PDF și descarcă banda desenată.' },
    ],
    useCases: [
      { title: 'Compatibilitate e-reader', description: 'Transformă CBZ în PDF pentru e-readerele care suportă doar PDF.', icon: 'book' },
      { title: 'Arhive de benzi desenate', description: 'Creează arhive PDF din colecția ta digitală de benzi desenate.', icon: 'archive' },
      { title: 'Pregătire pentru tipar', description: 'Transformă benzile desenate digitale în PDF pentru tipar.', icon: 'printer' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce e formatul CBZ?', answer: 'CBZ e o arhivă ZIP care conține paginile benzii desenate ca fișiere imagine, redenumită cu extensia .cbz.' },
      { question: 'Calitatea imaginii se păstrează?', answer: 'Da, imaginile sunt încorporate la calitatea lor originală în PDF.' },
      { question: 'Folderele imbricate sunt suportate?', answer: 'Da, imaginile din toate folderele arhivei sunt extrase și sortate.' },
    ],
  },

  'pdf-to-pdfa': {
    title: 'Convertire PDF în PDF/A online gratuit',
    metaDescription: 'Convertești PDF în format de arhivare PDF/A, pentru păstrare pe termen lung conform standardelor ISO. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['PDF în PDF/A', 'convertor PDF/A', 'arhivare PDF', 'păstrare pe termen lung PDF', 'PDF/A gratuit online'],
    description: `
      <p>Pagina asta are un singur rost: transformi PDF în PDF/A, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă PDF-ul pe care vrei să-l transformi în PDF/A.' },
      { step: 2, title: 'Alege nivelul PDF/A', description: 'Alege nivelul de conformitate PDF/A-1b, PDF/A-2b sau PDF/A-3b.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Convertește în PDF/A și descarcă documentul de arhivă.' },
    ],
    useCases: [
      { title: 'Arhive juridice', description: 'Transformă documentele juridice în PDF/A, pentru stocare pe termen lung admisibilă în instanță.', icon: 'scale' },
      { title: 'Evidențe guvernamentale', description: 'Respectă cerințele guvernamentale de arhivare folosind PDF/A.', icon: 'building' },
      { title: 'Arhive de afaceri', description: 'Păstrează documentele importante de afaceri accesibile și în viitor.', icon: 'archive' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce nivel PDF/A ar trebui să folosesc?', answer: 'PDF/A-2b e recomandat pentru majoritatea utilizărilor. Folosește 1b pentru compatibilitate maximă sau 3b dacă ai nevoie de fișiere încorporate.' },
      { question: 'Ce face PDF/A diferit?', answer: 'PDF/A încorporează fonturile, dezactivează criptarea și se asigură că toate elementele sunt autonome, pentru vizualizare în viitor.' },
      { question: 'Pot converti înapoi din PDF/A?', answer: 'Fișierele PDF/A sunt PDF-uri standard și se deschid normal. Funcțiile de arhivare adaugă restricții, nu limitări.' },
    ],
  },

  'font-to-outline': {
    title: 'Fonturi în contur PDF online gratuit',
    metaDescription: 'Elimini dependențele de fonturi din PDF transformând paginile în imagini de calitate mare, pentru compatibilitate pe orice sistem. Instrument online gratuit.',
    keywords: ['font în contur PDF', 'eliminare fonturi PDF', 'compatibilitate fonturi', 'aplatizare fonturi PDF', 'conturare text PDF', 'pregătire tipar PDF'],
    description: `
      <p>Ai nevoie să transformi fonturile în contur fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă PDF-ul care conține fonturile pe care vrei să le elimini.' },
      { step: 2, title: 'Configurează calitatea', description: 'Alege DPI-ul (300 recomandat pentru tipar, 150 pentru ecran). Activează textul căutabil dacă ai nevoie.' },
      { step: 3, title: 'Convertește și descarcă', description: 'Procesează fișierul și descarcă PDF-ul independent de fonturi.' },
    ],
    useCases: [
      { title: 'Pregătire pentru tipar', description: 'Elimini problemele de fonturi la tipografiile comerciale, scoțând toate dependențele de fonturi.', icon: 'printer' },
      { title: 'Distribuire între platforme', description: 'Distribui documente care arată identic pe orice dispozitiv, indiferent de fonturile instalate.', icon: 'share-2' },
      { title: 'Licențiere fonturi', description: 'Elimini fonturile încorporate ca să eviți problemele de licențiere la distribuirea documentelor.', icon: 'shield' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Cum funcționează?', answer: 'Instrumentul randează fiecare pagină la rezoluție mare (DPI-ul ales de tine) și recreează PDF-ul din imaginile astea, eliminând toate dependențele de fonturi, dar păstrând aspectul vizual.' },
      { question: 'Mai pot selecta textul după conversie?', answer: 'Implicit, nu. Textul devine parte din imagine. Poți însă activa „Păstrează textul căutabil”, ca să adaugi un strat invizibil de text pentru căutare și copiere.' },
      { question: 'Ce DPI ar trebui să folosesc?', answer: '300 DPI e recomandat pentru calitate de tipar. 150 DPI ajunge pentru ecran și produce fișiere mai mici. 600 DPI e pentru calitatea cea mai mare, dar creează fișiere mari.' },
      { question: 'Mărimea fișierului va crește?', answer: 'Depinde de DPI și de conținut. 150 DPI produce de obicei fișiere mai mici, 300 DPI poate mări mărimea, 600 DPI o mărește semnificativ. Compresia se aplică automat.' },
      { question: 'E reversibil?', answer: 'Nu, datele fonturilor sunt eliminate definitiv. Păstrează o copie a originalului dacă ai nevoie de text editabil cu fonturile originale.' },
      { question: 'Ce se întâmplă cu grafica vectorială?', answer: 'Grafica vectorială (forme, linii) din PDF-ul original va fi transformată în raster, odată cu textul. Calitatea vizuală se păstrează la DPI-ul ales.' },
    ],
  },

  'extract-tables': {
    title: 'Extragere tabele din PDF online gratuit',
    metaDescription: 'Detectezi și extragi tabele din documente PDF, cu export în JSON, Markdown sau CSV. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['extragere tabele din PDF', 'PDF în CSV', 'PDF în Excel', 'detectare tabele PDF', 'extragere date tabel'],
    description: `
      <p>Extragerea tabelelor din PDF ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă PDF-ul care conține tabelele pe care vrei să le extragi.' },
      { step: 2, title: 'Configurează detectarea', description: 'Setează intervalul de pagini și pragurile minime de coloane și rânduri.' },
      { step: 3, title: 'Exportă și descarcă', description: 'Alege formatul de ieșire (JSON/Markdown/CSV) și descarcă.' },
    ],
    useCases: [
      { title: 'Analiză de date', description: 'Extrage datele din tabele pentru analiză în foi de calcul sau baze de date.', icon: 'bar-chart' },
      { title: 'Prelucrare rapoarte', description: 'Scoate tabele din rapoarte PDF pentru prelucrare ulterioară.', icon: 'file-text' },
      { title: 'Documentație', description: 'Transformă tabelele PDF în Markdown pentru documentație tehnică.', icon: 'book' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Poate detecta tabele complexe?', answer: 'Instrumentul merge cel mai bine cu tabele simple, în grilă. Celulele îmbinate complexe pot cere ajustări manuale.' },
      { question: 'Ce fac dacă nu se găsesc tabele?', answer: 'Încearcă să ajustezi pragul minim de coloane și rânduri sau verifică dacă PDF-ul conține structuri reale de tabel.' },
      { question: 'Pot extrage doar din anumite pagini?', answer: 'Da, indică un interval de pagini ca să limitezi extragerea la anumite pagini.' },
    ],
  },

  'ocg-manager': {
    title: 'Manager straturi PDF (OCG) online gratuit',
    metaDescription: 'Gestionezi straturile PDF (Optional Content Groups): vizualizezi, comuți, adaugi, ștergi și redenumești straturi. Gratuit online, fără încărcare.',
    keywords: ['straturi PDF', 'manager OCG', 'grupuri de conținut opțional', 'vizibilitate straturi PDF', 'editare straturi PDF'],
    description: `
      <p>Pagina asta are un singur rost: gestionezi straturile PDF (OCG), rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă un PDF care conține straturi (OCG) sau unul căruia vrei să-i adaugi straturi.' },
      { step: 2, title: 'Vezi straturile', description: 'Instrumentul listează automat toate straturile găsite în document, cu starea lor de vizibilitate.' },
      { step: 3, title: 'Gestionează straturile', description: 'Comută vizibilitatea straturilor, redenumește-le, adaugă altele noi sau șterge-le pe cele nedorite.' },
      { step: 4, title: 'Salvează și descarcă', description: 'Descarcă PDF-ul modificat, cu schimbările de straturi aplicate.' },
    ],
    useCases: [
      { title: 'Desene tehnice', description: 'Gestionează straturile din exporturile CAD ca să arăți sau să ascunzi cote, adnotări sau vederi diferite.', icon: 'ruler' },
      { title: 'Editare hărți', description: 'Comută diferite straturi ale hărții, precum topografia, drumurile și etichetele, pentru tipăriri personalizate.', icon: 'map' },
      { title: 'Pregătire pentru tipar', description: 'Pregătește PDF-uri cu straturi pentru tipar, comutând straturile potrivite pentru versiuni diferite.', icon: 'printer' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce sunt straturile PDF (OCG)?', answer: 'Optional Content Groups (OCG) sunt straturi dintr-un PDF care pot fi afișate sau ascunse. Se folosesc des în desene CAD, hărți și documente complexe.' },
      { question: 'De ce PDF-ul meu nu arată niciun strat?', answer: 'Nu toate PDF-urile conțin straturi. Straturile se adaugă de obicei la crearea PDF-ului, din programe de design sau aplicații CAD.' },
      { question: 'Schimbările de straturi afectează conținutul original?', answer: 'Schimbările de vizibilitate afectează doar ce se afișează sau se tipărește. Conținutul propriu-zis rămâne în document.' },
    ],
  },

  'pdf-reader': {
    title: 'Cititor PDF online gratuit',
    metaDescription: 'Cititor PDF online gratuit: vizualizezi, navighezi, mărești, rotești și tipărești documente PDF direct în browser. Fără încărcare — fișierele rămân la tine.',
    keywords: ['cititor PDF online', 'vizualizator PDF', 'deschidere PDF online', 'citire PDF în browser', 'cititor PDF gratuit'],
    description: `
      <p>Ai nevoie de un cititor PDF fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Deschide PDF-ul', description: 'Dă clic ca să încarci sau trage și plasează un fișier PDF ca să-l deschizi în cititor.' },
      { step: 2, title: 'Navighează între pagini', description: 'Folosește controalele de pagină ca să mergi la pagina anterioară sau următoare ori sari direct la un număr de pagină.' },
      { step: 3, title: 'Ajustează vederea', description: 'Mărește sau micșorează, rotește vederea ori intră în ecran complet pentru o citire comodă.' },
      { step: 4, title: 'Tipărește sau descarcă', description: 'Tipărește documentul sau descarcă-l pentru acces offline, când ai nevoie.' },
    ],
    useCases: [
      { title: 'Revizuire documente', description: 'Revizuiești rapid documente PDF fără să instalezi niciun program.', icon: 'book-open' },
      { title: 'Citire pe mobil', description: 'Citești documente PDF pe orice dispozitiv cu browser web.', icon: 'smartphone' },
      { title: 'Previzualizare rapidă', description: 'Previzualizezi PDF-uri înainte să decizi dacă le descarci sau le tipărești.', icon: 'eye' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Documentul meu e în siguranță?', answer: 'Da, documentul e procesat integral în browser și nu se încarcă niciodată pe vreun server.' },
      { question: 'Pot adnota sau edita PDF-ul?', answer: 'Instrumentul ăsta e doar pentru vizualizare. Folosește instrumentele noastre de semnare sau adnotare PDF pentru editare.' },
      { question: 'Merge pe dispozitive mobile?', answer: 'Da, cititorul PDF merge pe toate dispozitivele cu un browser web modern.' },
    ],
  },

  'digital-sign-pdf': {
    title: 'Semnătură digitală PDF online gratuit',
    metaDescription: 'Adaugi semnături digitale X.509 pe documente PDF, cu certificate PFX, P12 sau PEM, pentru valabilitate juridică. Gratuit online, fără încărcare.',
    keywords: ['semnătură digitală PDF', 'semnare PDF cu certificat', 'certificat X.509', 'semnare PFX P12', 'semnătură electronică PDF', 'semnătură calificată PDF'],
    description: `
      <p>Semnătura digitală ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Încarcă documentul PDF pe care vrei să-l semnezi digital.' },
      { step: 2, title: 'Încarcă certificatul', description: 'Încarcă fișierul cu certificat X.509 (.pfx, .p12 sau .pem) și introdu parola.' },
      { step: 3, title: 'Configurează semnătura', description: 'Adaugă opțional motivul, locul și o semnătură vizibilă, cu text sau imagine personalizată.' },
      { step: 4, title: 'Semnează și descarcă', description: 'Dă clic pe Semnează PDF ca să aplici semnătura digitală și descarcă documentul semnat.' },
    ],
    useCases: [
      { title: 'Documente juridice', description: 'Semnează contracte, acorduri și documente juridice cu semnături digitale cu valoare legală.', icon: 'scale' },
      { title: 'Aprobări de afaceri', description: 'Semnează digital facturi, comenzi de achiziție și documente de aprobare, pentru trasabilitate la audit.', icon: 'briefcase' },
      { title: 'Integritatea documentului', description: 'Te asiguri că documentele nu au fost modificate după semnare.', icon: 'shield-check' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce formate de certificat sunt suportate?', answer: 'Sunt suportate formatele PFX (.pfx), PKCS#12 (.p12) și PEM (.pem).' },
      { question: 'Semnătura e valabilă juridic?', answer: 'Da, semnăturile digitale X.509 sunt recunoscute juridic în majoritatea jurisdicțiilor, când folosești un certificat valabil.' },
      { question: 'Pot adăuga o semnătură vizibilă?', answer: 'Da, poți adăuga o semnătură vizibilă cu text, imagine, poziție și stilizare personalizate.' },
    ],
  },

  'validate-signature': {
    title: 'Validare semnătură PDF online gratuit',
    metaDescription: 'Verifici semnăturile digitale din documente PDF: valabilitatea certificatului, informațiile semnatarului și integritatea documentului. Gratuit online, fără încărcare.',
    keywords: ['validare semnătură PDF', 'verificare semnătură digitală', 'verificare certificat PDF', 'autenticitate document semnat'],
    description: `
      <p>Pagina asta are un singur rost: validezi o semnătură, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul semnat', description: 'Încarcă un document PDF care conține semnături digitale.' },
      { step: 2, title: 'Vezi rezultatele', description: 'Vezi toate semnăturile găsite în document, cu starea lor de valabilitate.' },
      { step: 3, title: 'Verifică detaliile', description: 'Vezi informațiile certificatului, detaliile semnatarului și marcajul temporal al semnării.' },
      { step: 4, title: 'Exportă raportul', description: 'Descarcă opțional un raport JSON cu rezultatele validării.' },
    ],
    useCases: [
      { title: 'Verificare documente', description: 'Verifică dacă documentele semnate sunt autentice și nu au fost modificate.', icon: 'shield-check' },
      { title: 'Audit de conformitate', description: 'Verifică valabilitatea semnăturilor pentru conformitate și audit.', icon: 'clipboard-check' },
      { title: 'Revizuire certificate', description: 'Vezi detaliile și datele de expirare ale certificatelor din documentele semnate.', icon: 'award' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce înseamnă „valabil”?', answer: 'O semnătură valabilă înseamnă că documentul nu a fost modificat de la semnare și lanțul de certificate e intact.' },
      { question: 'Pot valida mai multe PDF-uri?', answer: 'Da, poți încărca mai multe PDF-uri și valida toate semnăturile în lot.' },
      { question: 'De ce ar putea fi o semnătură nevalabilă?', answer: 'Semnăturile pot fi nevalabile dacă documentul a fost modificat, certificatul a expirat sau certificatul nu e de încredere.' },
    ],
  },
  'ai-pdf-reflower': {
    title: 'Reașezare PDF cu AI online gratuit',
    metaDescription: 'Reașază documente PDF în machete responsive, prietenoase cu mobilul, cu export Markdown și EPUB pentru citire mai bună pe ecran mic. Instrument online gratuit.',
    keywords: ['reașezare PDF', 'PDF responsive', 'PDF în Markdown', 'export EPUB', 'cititor PDF mobil'],
    description: `
      <p>Ai nevoie de reașezarea PDF cu AI fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul PDF', description: 'Trage și plasează fișierul PDF sau dă clic ca să-l răsfoiești și să-l alegi.' },
      { step: 2, title: 'Alege tema de citire', description: 'Alege mărimea fontului și culorile temei în simulatorul mobil 3D din dreapta.' },
      { step: 3, title: 'Exportă documentul', description: 'Când ești mulțumit, folosește șnurul fizic de tragere ca să exporți documentul ca Markdown sau EPUB.' },
    ],
    useCases: [
      { title: 'Citire literatură pe mobil', description: 'Citești lucrări academice și rapoarte de cercetare pe telefon, fără mărire constantă.', icon: 'smartphone' },
      { title: 'Conversie în ebook', description: 'Transformi PDF-uri cu mult text în fișiere EPUB și le imporți în Kindle sau alte cititoare de cărți electronice.', icon: 'book' },
      { title: 'Arhivă de notițe', description: 'Transformi direct conținutul PDF structurat în fișiere Markdown curate, pentru baza ta personală de cunoștințe.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Gestionează corect PDF-urile pe două coloane?', answer: 'Da, reașezarea detectează coordonatele orizontale ale blocurilor de text și structurează coloanele stânga și dreapta secvențial, împiedicând amestecarea rândurilor.' },
      { question: 'Imaginile și formulele matematice se vor pierde?', answer: 'Formulele matematice sunt convertite în sintaxă LaTeX/MathJax, pentru randare curată pe web, iar imaginile sunt păstrate în pozițiile lor semantice corespunzătoare.' },
      { question: 'Conversia se face în cloud?', answer: 'Nu, toată analiza așezării și împachetarea formatului se fac local, în browser, ca să garanteze intimitatea absolută a documentelor tale.' },
    ],
  },
  'citation-linker': {
    title: 'Activator citări PDF online gratuit',
    metaDescription: 'Scanezi și activezi marcajele de citare din PDF-uri, transformându-le în linkuri DOI active sau ținte de salt la pagină. Gratuit online, fără încărcare.',
    keywords: ['linkuri citări PDF', 'hyperlink PDF', 'potrivire DOI', 'ajutor academic', 'referințe PDF'],
    description: `
      <p>Activarea citărilor ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul academic', description: 'Încarcă o lucrare sau teză PDF care conține o secțiune de bibliografie sau referințe.' },
      { step: 2, title: 'Revizuiește citările', description: 'Inspectează perechile de citări în harta interactivă și editează sau adaugă manual linkuri DOI, dacă e nevoie.' },
      { step: 3, title: 'Injectează linkurile', description: 'Dă clic pe butonul de activare ca să suprapui hyperlinkuri peste PDF și descarcă documentul actualizat.' },
    ],
    useCases: [
      { title: 'Citire aprofundată a literaturii', description: 'Dai clic pe marcajele de citare ca să vezi imediat detaliile referinței sau să navighezi la pagini DOI externe.', icon: 'link' },
      { title: 'Pregătire înainte de publicare', description: 'Te asiguri că lucrările tale academice au navigare prin hyperlinkuri complet activă, înainte de trimiterea finală.', icon: 'award' },
      { title: 'Analiză hartă referințe', description: 'Înțelegi ierarhiile și conexiunile din literatură prin harta interactivă de topologie a rețelei.', icon: 'git-network' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce se întâmplă dacă o referință nu are DOI?', answer: 'Dacă nu se găsește un DOI, instrumentul revine la o acțiune internă „Mergi la pagină”, ca să poți da clic pe marcaj și să sari direct la pagina referinței.' },
      { question: 'Ce formate de citare sunt suportate?', answer: 'Suportă parantezele numerice obișnuite (de exemplu [1], [1-3]) și citările autor-an (de exemplu Autor et al., 202X).' },
      { question: 'Va modifica aspectul PDF-ului meu?', answer: 'Nu, injectează adnotări Link invizibile peste text, păstrând așezarea, fonturile și stilizarea originale ale documentului.' },
    ],
  },

  'vector-extractor': {
    title: 'Extractor vectori PDF online gratuit',
    metaDescription: 'Convertești PDF în SVG de înaltă fidelitate, ca să alegi, recolorezi și exporți diagrame, logo-uri și grafice vectoriale. Gratuit online, fără încărcare.',
    keywords: ['extragere vectori din PDF', 'PDF în SVG', 'diagrame vectoriale PDF', 'extragere logo', 'desene vectoriale'],
    description: `
      <p>Pagina asta are un singur rost: extragi vectori din PDF, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă documentul PDF', description: 'Încarcă un PDF care conține elemente vectoriale, diagrame, grafice sau logo-uri.' },
      { step: 2, title: 'Alege elementele', description: 'Treci cu cursorul peste pânza vectorială ca să evidențiezi elementele, apoi dă clic ca să alegi un nod.' },
      { step: 3, title: 'Personalizează și exportă', description: 'Ajustează atributele traseului în panou, apoi descarcă ca SVG sau copiază codul sursă SVG.' },
    ],
    useCases: [
      { title: 'Extragere elemente de design', description: 'Extrage rapid logo-uri de companie, pictograme și ilustrații din ghiduri de brand sau pliante.', icon: 'bezier' },
      { title: 'Export diagrame științifice', description: 'Extrage diagrame vectoriale din lucrări de cercetare, pentru tipar de înaltă rezoluție sau prezentări.', icon: 'presentation' },
      { title: 'Recolorare elemente vectoriale', description: 'Modifică culorile de contur și umplere ale elementelor extrase, înainte să le salvezi pentru proiecte web.', icon: 'crown' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'De ce nu pot selecta anumite imagini?', answer: 'PDF-urile conțin atât imagini raster (precum poze sau pagini scanate), cât și grafică vectorială (precum forme și curbe). Doar traseele vectoriale pot fi descompuse în trasee SVG.' },
      { question: 'SVG-ul de ieșire conține stiluri?', answer: 'Da, SVG-ul exportat păstrează toate proprietățile originale, inclusiv umplerile, contururile, opacitatea, degradeurile și transformările de coordonate.' },
      { question: 'Fișierele mari vor merge greu?', answer: 'Folosim accelerare WebAssembly, dar PDF-urile cu desene CAD extrem de complexe sau mii de trasee vectoriale pot dura câteva secunde la randare.' },
    ],
  },
  'deep-sanitize': {
    title: 'Curățare profundă metadate PDF online gratuit',
    metaDescription: 'Ștergi temeinic metadatele autorului, jurnalele de modificare, straturile ascunse și obiectele orfane din PDF-uri, pentru intimitate maximă. Gratuit online, fără încărcare.',
    keywords: ['curățare PDF', 'ștergere metadate PDF', 'anonimizare PDF', 'eliminare filigran ascuns', 'PDF sigur'],
    description: `
      <p>Ai nevoie de curățarea profundă a metadatelor fără să instalezi programe și fără să-ți dai fișierul unui site de încărcare? Instrumentul ăsta gratuit de la KixPDF face treaba chiar în fila browserului — îl deschizi, adaugi fișierul, ajustezi opțiunile și descarci rezultatul gata.</p>
      <p>Fiindcă totul se procesează local, pe dispozitivul tău, documente private precum contracte, extrase și scanări de acte nu părăsesc niciodată calculatorul. Nu ai cont de creat și nu se adaugă niciun filigran.</p>
      <p>Merge la fel pe Windows, Mac, Linux, Android și iPhone, iar pagina e aici ori de câte ori îți mai ajunge un fișier în inbox — salveaz-o la favorite și scapă definitiv de căutarea programelor de desktop.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul', description: 'Alege fișierul PDF care conține date sensibile sau istoric de modificări.' },
      { step: 2, title: 'Rulează scanerul', description: 'Declanșează scanerul de izolare 3D ca să verifici fișierul de metadate și straturi ascunse.' },
      { step: 3, title: 'Curăță profund', description: 'Dă clic pe curăță ca să ștergi elementele de urmărire și descarcă PDF-ul complet curat.' },
    ],
    useCases: [
      { title: 'Distribuire contracte', description: 'Elimină înregistrările de redactare, căile și revizuirile anterioare înainte să distribui contracte de afaceri terților.', icon: 'file-signature' },
      { title: 'Publicare anonimizată', description: 'Șterge adnotările și filigranele invizibile ca să publici documente anonim și în siguranță.', icon: 'eye-off' },
      { title: 'Optimizare PDF', description: 'Elimină obiectele orfane și fluxurile de date inutile, ca fișierele să se încarce mai repede pe web.', icon: 'zap' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Prin ce diferă de eliminarea obișnuită a metadatelor?', answer: 'Instrumentele obișnuite șterg doar câmpuri de bază, precum titlul sau autorul. Curățarea profundă reconstruiește întregul tabel xref al PDF-ului, ștergând PieceInfo, filigranele ascunse și revizuirile incrementale istorice.' },
      { question: 'Va afecta așezarea sau textul documentului?', answer: 'Nu, elimină doar fluxurile ascunse de descriere și datele de structură. Așezarea vizibilă, textele și grafica rămân neschimbate.' },
      { question: 'Elimină parolele PDF?', answer: 'Nu, dacă un PDF e criptat, trebuie mai întâi să-l deblochezi, înainte de curățarea profundă.' },
    ],
  },
  'booklet-folding-simulator': {
    title: 'Simulator 3D broșură și împăturire online gratuit',
    metaDescription: 'Impui PDF-uri cu mai multe pagini în coli de tipar împăturibile, cu animații fizice 3D de împăturire și previzualizări cu capse pe cotor. Instrument online gratuit.',
    keywords: ['impunere 3D', 'simulator împăturire', 'capse pe cotor', 'așezare carte', 'verificare tipar broșură PDF'],
    description: `
      <p>Simulatorul 3D de broșură și împăturire ar trebui să dureze câteva secunde, nu o instalare de program. Pui fișierul pe pagina asta, alegi setările potrivite și KixPDF îți pregătește rezultatul de descărcat — gratuit și fără pas de înregistrare.</p>
      <p>Documentul tău e prelucrat integral în browser, deci nimic nu se încarcă, nu se stochează și nu se distribuie. E o alegere sigură pentru acte pe care preferi să le ții doar pentru tine.</p>
      <p>Când termini, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul trebuie îmbinat, micșorat, convertit sau semnat mai departe.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul PDF', description: 'Trage și plasează documentul PDF pe care vrei să-l așezi pentru tipar.' },
      { step: 2, title: 'Alege așezarea de împăturire', description: 'Alege schema de impunere preferată (de exemplu împăturire în 4 pagini, capse pe cotor în 8 pagini, acordeon în 4 pagini).' },
      { step: 3, title: 'Previzualizare 3D interactivă', description: 'Trage glisorul ca să vezi coala împăturindu-se în 3D și inspectează așezarea finală a numerotării paginilor.' },
      { step: 4, title: 'Generează PDF-ul impus', description: 'Dă clic pe generează ca să descarci PDF-ul cu coli fizice rearanjate și îmbinate, gata de tipărire față-verso.' },
    ],
    useCases: [
      { title: 'Prototipuri de pliante', description: 'Previzualizează secvența de împăturire a pliantelor în trei și a broșurilor, ca să eviți paginile cu susul în jos după tipar.', icon: 'book-open' },
      { title: 'Capsare cărți pe cotor', description: 'Generează automat coli de tipar impuse pentru reviste sau broșuri cu mai multe pagini.', icon: 'layers' },
      { title: 'Ajutoare vizuale pentru tipografii', description: 'Ajută clienții să vizualizeze cum sunt distribuite fizic și împăturite paginile pe colile de tipar.', icon: 'printer' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Ce e „impunerea”?', answer: 'Impunerea e un pas fundamental în pre-tipărire. Fiindcă tipografiile comerciale tipăresc pe coli mari, paginile sunt aranjate în altă ordine, astfel încât, odată tipărite, împăturite și legate, să apară în ordinea secvențială corectă. Instrumentul ăsta calculează automat așezarea.' },
      { question: 'Previzualizarea 3D îmi modifică conținutul PDF-ului?', answer: 'Nu, conținutul original al PDF-ului e doar randat ca texturi pe coala 3D. PDF-ul generat ajustează doar ordinea și plasarea paginilor; calitatea textului și a graficii rămâne intactă.' },
      { question: 'Ce se întâmplă dacă numărul de pagini al PDF-ului meu nu e multiplu de 4 sau 8?', answer: 'Optimizatorul adaugă automat pagini goale la sfârșit, ca să satisfacă cerințele matematice de număr de pagini ale așezării de împăturire alese.' },
    ],
  },
  'pdf-to-slide': {
    title: 'Convertire PDF în prezentare online gratuit',
    metaDescription: 'Analizezi inteligent structura PDF-ului, extragi diagramele vectoriale și le reconstruiești în prezentări PPTX complet editabile. Instrument online gratuit.',
    keywords: ['PDF în PPT', 'reconstrucție diapozitive', 'extragere diagrame', 'prezentare academică', 'PDF în PowerPoint'],
    description: `
      <p>Pagina asta are un singur rost: transformi PDF în prezentare, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, rulezi și salvezi rezultatul — de obicei durează mai puțin de un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu îți trimite niciodată fișierul pe un server. Totul se face pe dispozitivul tău, așa că paginile sensibile rămân private și nu aștepți după o coadă la distanță.</p>
      <p>Fără cont, fără limite de probă și fără filigran pe rezultat. Îl folosești de câte ori vrei, pe calculator sau pe telefon.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul academic sau de afaceri', description: 'Încarcă un document PDF care conține secțiuni structurate și diagrame.' },
      { step: 2, title: 'Analizează structura diapozitivelor', description: 'Inspectează structura extrasă a diapozitivelor, ajustează titlurile sau șterge blocurile de carduri de care nu ai nevoie.' },
      { step: 3, title: 'Reconstruiește în PPTX', description: 'Pornește motorul de compilare ca să primești un fișier de prezentare standard, editabil.' },
    ],
    useCases: [
      { title: 'Prezentare lucrare de cercetare', description: 'Transformă PDF-uri din reviste academice, structuri de text și diagrame vectoriale în seturi de diapozitive gata de prezentat.', icon: 'graduation-cap' },
      { title: 'Rezumat raport de afaceri', description: 'Distilează rapoarte corporative anuale uriașe în schițe curate de prezentare, cu puncte, instantaneu.', icon: 'presentation' },
      { title: 'Demonstrații pe mai multe dispozitive', description: 'Evită copierea manuală a capturilor de ecran. Primești un cadru de așezare curat, complet editabil, în câteva secunde.', icon: 'laptop' },
    ],
    faq: [
      { question: 'Chiar e gratuit instrumentul ăsta?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele se încarcă pe un server?', answer: 'Nu. Procesarea se face local, în browser, așa că fișierele nu părăsesc niciodată dispozitivul tău.' },
      { question: 'Diapozitivele sunt editabile în Microsoft Office?', answer: 'Da. Fișierele sunt generate nativ în memorie, conform specificației oficiale Office Open XML (OOXML). Textele, tabelele și substituenții sunt complet interactivi în PowerPoint, Keynote și WPS.' },
      { question: 'Cum sunt extrase diagramele?', answer: 'Motorul scanează traseele vectoriale și straturile raster din PDF, detectează zonele mărginite care reprezintă grafice și le decupează ca noduri SVG autonome sau imagini cu DPI mare.' },
      { question: 'Merge cu documente scanate?', answer: 'Pentru PDF-uri scanate, fără straturi reale de text, îți recomandăm să rulezi mai întâi instrumentul nostru OCR, înainte să dai fișierul reconstructorului de diapozitive.' },
    ],
  },

'form-logic-designer': {
    title: 'Designer de logică pentru formular interactiv PDF online gratuit',
    metaDescription: 'Creează comportamente dinamice pe o pânză cu noduri și adaugă logică interactivă AcroJS în formulare PDF. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['logică formular PDF', 'formular interactiv', 'injectare AcroJS', 'flux cu noduri', 'dependențe între câmpuri'],
    description: `
      <p>Vrei să dai viață unui formular interactiv fără să instalezi programe și fără să-ți încarci fișierul pe un site necunoscut? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, setezi regulile și descarci rezultatul final.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase de cont, scanări ale actelor de identitate — nu-ți părăsesc niciodată calculatorul. Nu trebuie să-ți faci cont și nu se adaugă niciun filigran pe rezultat.</p>
      <p>Funcționează la fel de bine în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și o ai la îndemână data viitoare când primești un fișier, fără să mai cauți programe de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul interactiv', description: 'Alege un PDF care are deja câmpuri de formular active (AcroForm).' },
      { step: 2, title: 'Desenează logica pe pânză', description: 'Leagă câmpurile ca noduri. Conectează evenimentele (schimbare, ieșire din câmp) cu acțiunile dorite: afișare, ascundere, calcul sau dezactivare.' },
      { step: 3, title: 'Compilează și descarcă', description: 'Injectează logica JavaScript compilată în dicționarul PDF-ului și salvează documentul inteligent final.' },
    ],
    useCases: [
      { title: 'Contracte de vânzare inteligente', description: 'Afișează sau ascunde dinamic câmpuri suplimentare, în funcție de condițiile alese de client.', icon: 'file-signature' },
      { title: 'Formulare de cheltuieli automate', description: 'Adună mai multe linii de cheltuieli și calculează taxele automat, fără calcule manuale.', icon: 'calculator' },
      { title: 'Chestionare interactive', description: 'Sari peste întrebările irelevante pe baza răspunsurilor anterioare, pentru o completare mai curată pe mobil.', icon: 'form-input' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Am nevoie de un PDF cu câmpuri deja create?', answer: 'Da. Instrumentul leagă reguli logice de câmpuri existente. Dacă PDF-ul tău nu are câmpuri interactive, folosește mai întâi instrumentul nostru de creare a formularelor ca să adaugi câmpuri și casete de bifat.' },
      { question: 'Logica va funcționa în orice cititor PDF?', answer: 'Funcționează în toate cititoarele conforme cu standardele Adobe PDF și care suportă Acrobat JavaScript, cum ar fi Adobe Acrobat Reader, Foxit Reader și browserele web importante. Cititoarele mobile minimaliste pot suporta doar acțiunile de bază.' },
      { question: 'Afectează tipărirea pe hârtie?', answer: 'Deloc. Scripturile injectate rulează doar pe ecran, în timpul completării formularului. La tipărire se printează starea curentă a câmpurilor, static, fără vizualizarea nodurilor.' },
    ],
  },
  'eink-optimizer': {
    title: 'Optimizare PDF pentru cititor e-Ink online gratuit',
    metaDescription: 'Optimizează PDF-urile pentru ecrane e-Ink: curățare fundal, binarizare Otsu și îngroșarea textului. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['optimizare e-ink', 'binarizare PDF', 'îngroșare text', 'citire fără oboseala ochilor', 'prag Otsu'],
    description: `
      <p>Optimizarea pentru cititorul e-Ink ar trebui să dureze câteva secunde, nu o instalare de program. Trage fișierul pe această pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit și fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru actele pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul scanat', description: 'Încarcă e-book-uri sau documente scanate cu text șters ori fundal gri.' },
      { step: 2, title: 'Reglează contrastul', description: 'Mișcă glisorul ca să echilibrezi, în timp real, eliminarea fundalului și îngroșarea caracterelor.' },
      { step: 3, title: 'Optimizează și descarcă', description: 'Procesează întregul PDF și obține un document cu contrast puternic, odihnitor pentru ochi, gândit pentru e-Ink.' },
    ],
    useCases: [
      { title: 'Restaurarea manuscriselor vechi', description: 'Îngroașă textul decolorat din scanări ale cărților istorice sau ale manuscriselor de mână, ca să devină lizibil.', icon: 'scroll' },
      { title: 'Curățarea foilor de examen', description: 'Șterge umbrele de fundal de pe examene fotocopiate sau fotografiate și revino la text negru curat pe hârtie albă.', icon: 'file-text' },
      { title: 'Adaptare pentru dispozitive e-paper', description: 'Convertește PDF-urile color în tonuri de gri optimizate, fără artefacte deranjante pe ecranele monocrome.', icon: 'tablet' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Cum funcționează „îngroșarea caracterelor”?', answer: 'În procesarea imaginilor se numește dilatare. Folosește o matrice structurală care extinde marginile caracterelor cu un pixel, îngroșând fizic trăsăturile șterse ca să devină lizibile.' },
      { question: 'Procesul mărește dimensiunea fișierului?', answer: 'Dimpotrivă. Binarizând imaginile complexe color sau în tonuri de gri în alb-negru simplu, compresia standard (precum CCITT Group 4) poate micșora considerabil PDF-ul.' },
      { question: 'Suportă PDF-uri cu text nativ?', answer: 'Da. PDF-urile vectoriale native sunt rasterizate la rezoluție mare în fundal, optimizate și recompilate, pentru o citire uniformă, cu contrast ridicat.' },
    ],
  },
  'cert-cryptor': {
    title: 'Criptare și semnare PDF cu certificat online gratuit',
    metaDescription: 'Protejează PDF-urile cu criptare asimetrică pe bază de certificat, sigiliu de ceară aurie 3D și semnătură PKCS#7. Instrument gratuit online.',
    keywords: ['criptare cu certificat', 'semnătură cu sigiliu de ceară', 'semnătură digitală', 'criptare asimetrică', 'semnătură PKCS7'],
    description: `
      <p>Pagina aceasta are un singur scop: criptarea și semnarea cu certificat, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele care cer încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptarea la coadă.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul și certificatul', description: 'Adaugă PDF-ul și importă certificatul tău de semnare (.pfx) sau certificatul public al destinatarului (.cer).' },
      { step: 2, title: 'Așază ștampila 3D', description: 'Trage sigiliul pe previzualizarea documentului și alege stilul de ceară, de exemplu auriu sau purpuriu.' },
      { step: 3, title: 'Apasă și semnează', description: 'Dă clic pe executare și urmărește ceremonia de imprimare a sigiliului de ceară 3D, care generează o semnătură digitală de nivel fizic.' },
      { step: 4, title: 'Descarcă PDF-ul protejat', description: 'Salvează documentul rezultat, acum blocat criptografic și ștampilat.' },
    ],
    useCases: [
      { title: 'Diplome și certificate', description: 'Aplică insigne prețioase cu sigiliu de ceară 3D pe diplome și premii digitale, susținute de semnături digitale autentice.', icon: 'award' },
      { title: 'Acorduri confidențiale', description: 'Blochează contractele sensibile cu certificatul public al clientului, astfel încât doar cheia lui fizică securizată le poate deschide.', icon: 'shield-alert' },
      { title: 'Comunicate oficiale de presă', description: 'Semnează digital anunțurile publice ca să previi modificările rău intenționate ale textului sau falsificarea.', icon: 'stamp' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Sigiliul de ceară e doar o imagine sau o semnătură reală?', answer: 'Ambele. Sistemul randează o amprentă de ceară 3D extrem de realistă, cu adâncime mapată normal (stratul vizual), și codează în PDF o semnătură criptografică PKCS#7 autentică, protejată la falsificare (stratul de date).' },
      { question: 'Ce înseamnă „criptare pe bază de certificat”?', answer: 'Este o tehnică de criptare fără parolă. Criptezi fișierul cu cheia publică a destinatarului, iar cititorul caută automat certificatul privat local al acestuia și decriptează fișierul fără efort, cu securitate solidă.' },
      { question: 'Pot personaliza designul ștampilei?', answer: 'Da. Îți oferim mai multe modele, precum filigranul KixPDF sau o stemă regală, și poți regla din panou raza de topire a cerii și adâncimea amprentei.' },
    ],
  },
  'passport-id-composer': {
    title: 'Compunere față-verso act de identitate online gratuit',
    metaDescription: 'Pune instant fața și spatele cărții de identitate sau ale pașaportului pe o singură pagină A4, cu filigran antifals opțional. Instrument gratuit online.',
    keywords: ['compunere carte de identitate', 'pașaport pe A4', 'copie față-verso A4', 'tipărire act de identitate', 'filigran antifals'],
    description: `
      <p>Vrei fața și spatele actului de identitate pe o singură pagină, fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierele actului', description: 'Încarcă fotografiile sau scanările feței și spatelui cărții de identitate ori ale pașaportului (maximum 2 fișiere).' },
      { step: 2, title: 'Configurează filigranul de siguranță', description: 'Introdu textul personalizat suprapus, ca să împiedici copierea neautorizată a documentului.' },
      { step: 3, title: 'Compune și descarcă', description: 'Dă clic pe executare ca să generezi un PDF A4 de o pagină, gata de tipărire.' },
    ],
    useCases: [
      { title: 'Dosare de angajare HR', description: 'Aliniază rapid copiile actelor angajaților și aplică filigrane de protecție.', icon: 'user' },
      { title: 'Servicii publice și bancare', description: 'Pregătește tipăriri standardizate ale actelor, conforme cu cerințele arhivării fizice.', icon: 'landmark' },
      { title: 'Copii de rezervă pentru călătorie', description: 'Aranjează paginile pașaportului și detaliile vizei pe o singură coală A4.', icon: 'plane' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Filigranul va acoperi detaliile de identitate?', answer: 'Nu. Filigranul este randat la o opacitate atent reglată de 15%, ca să blocheze falsificarea fără să sacrifice lizibilitatea textului sau a fotografiei.' },
      { question: 'Dimensiunea cardului compus este exactă?', answer: 'Da. Cardul este randat la dimensiunea fizică standard de 85,6 mm × 54 mm, scalat perfect pe pagina A4.' },
      { question: 'Suportă permise de conducere?', answer: 'Da, funcționează foarte bine pentru orice scanare de act în format card.' },
    ],
  },
  'annotation-exporter': {
    title: 'Exportă adnotări PDF online gratuit',
    metaDescription: 'Extrage comentariile, notele, evidențierile și sublinierile din PDF și structurează-le în caiete Markdown/JSON aliniate cu capitolele. Instrument gratuit online.',
    keywords: ['export adnotări', 'extragere evidențieri PDF', 'note de lectură PDF', 'caiet Markdown cu cuprins', 'rezumat de studiu'],
    description: `
      <p>Exportul adnotărilor ar trebui să dureze câteva secunde, nu o instalare. Trage fișierul pe pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit, fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru lucrările pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Importă PDF-ul adnotat', description: 'Încarcă orice eseu sau carte PDF cu sublinieri, evidențieri ori comentarii.' },
      { step: 2, title: 'Configurează filtrele și formatul', description: 'Selectează tipurile de adnotări pe care vrei să le extragi și alege Markdown sau JSON.' },
      { step: 3, title: 'Extrage caietul', description: 'Dă clic pe executare ca să parsezi fluxul de comentarii și să asamblezi rezumatul structurat.' },
    ],
    useCases: [
      { title: 'Sinteza literaturii științifice', description: 'Extrage notele de lectură din mai multe articole în șabloane Markdown și compune instant recenzii ale literaturii.', icon: 'graduation-cap' },
      { title: 'Jurnal de studiu', description: 'Adună ideile frumoase și observațiile personale din manuale în baze de date Obsidian.', icon: 'book' },
      { title: 'Audit colaborativ de documente', description: 'Strânge corecțiile de revizuire de la diferiți membri ai echipei și stabilește liste de sarcini acționabile.', icon: 'users' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Poate extrage trăsăturile desenate de mână pe tabletă?', answer: 'Da. Atât timp cât semnele desenate sunt stocate ca adnotări Ink standard PDF, instrumentul le poate izola perfect și le poate structura pozițiile pe pagini.' },
      { question: 'De ce unele extrase evidențiate sunt goale?', answer: 'Dacă PDF-ul este o scanare-imagine necercetabilă, fără text subiacent, evidențierile stochează doar coordonate. Rulează mai întâi OCR pe PDF, apoi extrage adnotările.' },
      { question: 'Linkurile Markdown sar înapoi în PDF?', answer: 'Fișierul exportat listează numerele exacte ale paginilor și titlurile originale ale cuprinsului, pentru o referențiere încrucișată fără efort.' },
    ],
  },
  'batch-watermark-remover': {
    title: 'Ștergere filigran PDF în masă online gratuit',
    metaDescription: 'Șterge fizic șirurile de filigran și imaginile XObject din fluxul de conținut PDF, fără să strici aspectul. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['ștergere filigran', 'ștergător filigran PDF', 'curățare flux de conținut', 'curățare filigrane în masă', 'ștergere filigran Draft'],
    description: `
      <p>Pagina aceasta are un singur scop: ștergerea filigranelor în masă, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptare.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fișierul cu filigran', description: 'Alege documentul PDF cu sigle comerciale sau etichete de securitate.' },
      { step: 2, title: 'Definește filigranul-țintă', description: 'Introdu șirul exact de șters sau activează curățarea imaginilor XObject translucide.' },
      { step: 3, title: 'Rulează ștergerea fizică', description: 'Dă clic pe executare ca să cureți operatorii de conținut cu fidelitate mare.' },
    ],
    useCases: [
      { title: 'Arhivarea activelor companiei', description: 'Șterge filigranele expirate „Confidențial” sau „Draft” pentru distribuire publică generală.', icon: 'archive' },
      { title: 'Curățarea fundalului aglomerat', description: 'Șterge imaginile grele de fundal care distrag cititorii de la text.', icon: 'eye' },
      { title: 'Reutilizarea documentelor', description: 'Curăță vechile elemente de branding din subsolul paginilor ca să aplici ușor noile șabloane ale companiei.', icon: 'copy' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Filigranele șterse pot fi recuperate?', answer: 'Nu. Spre deosebire de măștile vizuale, rescriem fluxul binar al paginii ca să ștergem operatorii, fără să lăsăm urme.' },
      { question: 'Suportă degradeuri complexe?', answer: 'Dacă filigranul este stocat ca nod de text separat sau imagine XObject, instrumentul îl poate izola și șterge fizic.' },
      { question: 'Va modifica textul normal al paginii?', answer: 'Nu. Motorul de curățare vizează doar operatorii care corespund semnăturii filigranului specificat; textul obișnuit rămâne neatins.' },
    ],
  },
  'smart-data-redactor': {
    title: 'Cenzurare date sensibile PDF online gratuit',
    metaDescription: 'Detectează automat numere de telefon, e-mailuri și acte de identitate, aplică măști opace și șterge fizic textul subiacent. Instrument gratuit online.',
    keywords: ['cenzurare automată', 'anonimizare PDF', 'ștergere e-mail din PDF', 'mascare numere de telefon', 'instrument GDPR'],
    description: `
      <p>Vrei să cenzurezi datele sensibile fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul-țintă', description: 'Alege contractul sau extrasul cu detaliile sensibile ale clienților.' },
      { step: 2, title: 'Selectează regulile de cenzurare', description: 'Bifează tiparele-țintă (e-mail, telefon, act de identitate) sau definește cuvinte sensibile personalizate.' },
      { step: 3, title: 'Cenzurează automat și descarcă', description: 'Dă clic pe executare ca să aplici măștile securizate și să ștergi fluxurile de text.' },
    ],
    useCases: [
      { title: 'Distribuirea acordurilor comerciale', description: 'Publică în siguranță documente de afaceri ascunzând salariile personale, numerele de telefon sau e-mailurile.', icon: 'file-signature' },
      { title: 'Anonimizarea bazei de CV-uri', description: 'Șterge numele candidaților, datele de contact sau adresele, în conformitate cu reglementările stricte de confidențialitate.', icon: 'user-check' },
      { title: 'Distribuirea situațiilor financiare', description: 'Ascunde anumite numere din registre sau numele acționarilor înainte de publicarea rapoartelor.', icon: 'pie-chart' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Detaliile cenzurate chiar nu pot fi copiate?', answer: 'Da. Rescriem fluxul de conținut al paginii ca să ștergem caracterele. Copierea din caseta cenzurată va extrage doar șirul „[REDACTED]”.' },
      { question: 'Funcționează pentru PDF-uri scanate ca imagine?', answer: 'Instrumentul vizează fluxurile de text vectorial. Pentru fișierele scanate ca imagine, folosește mai întâi instrumentul nostru OCR sau decupează manual.' },
      { question: 'Vizorul roșu HUD se salvează în fișier?', answer: 'Nu, acela e doar un efect interactiv de încărcare în interfață. PDF-ul rezultat afișează dreptunghiuri negre curate, standard.' },
    ],
  },
  'bookmarks-auto-generator': {
    title: 'Generare automată marcaje PDF online gratuit',
    metaDescription: 'Analizează ierarhia aspectului și tiparele regex (de ex. Capitol) ca să genereze și să injecteze cataloage de marcaje /Outline. Gratuit online, fără încărcare.',
    keywords: ['generare marcaje', 'constructor cuprins PDF', 'injectare marcaje PDF', 'catalog după mărimea fontului', 'arbore de cuprins'],
    description: `
      <p>Generarea automată a marcajelor ar trebui să dureze câteva secunde, nu o instalare. Trage fișierul pe pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit, fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru lucrările pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Alege PDF-ul nestructurat', description: 'Încarcă broșuri mari, lucrări academice sau e-book-uri fără bară laterală de catalog.' },
      { step: 2, title: 'Reglează regulile pentru titluri', description: 'Configurează strategiile: praguri minime pentru mărimea fontului și reguli de potrivire.' },
      { step: 3, title: 'Construiește și injectează', description: 'Dă clic pe executare ca să randezi nodurile cuprinsului și să scrii fizic marcajele.' },
    ],
    useCases: [
      { title: 'Organizarea manualelor tehnice', description: 'Compilează automat capitole pe mai multe niveluri pentru ghiduri standard, economisind ore de indexare manuală.', icon: 'tool' },
      { title: 'Pregătirea tezelor', description: 'Injectează marcaje imbricate curate, conforme cu standardele exacte de predare academică.', icon: 'graduation-cap' },
      { title: 'Optimizarea navigării în e-book-uri', description: 'Structurează publicațiile scanate în capitole lizibile pentru tablete sau cititoare mobile.', icon: 'tablet' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Poate potrivi formate personalizate de capitol?', answer: 'Da. Poți adăuga tipare regex personalizate în panoul lateral (de ex. `^Part\\s+\\w+`) ca să vizezi aspecte unice.' },
      { question: 'Va afecta prezentarea vizuală a paginii?', answer: 'Nu. Instrumentul adaugă doar un catalog structural intern de marcaje. Textul și elementele vizuale ale paginilor rămân neatinse.' },
      { question: 'Câte niveluri de marcaje sunt suportate?', answer: 'Instrumentul suportă structuri de marcaje profund imbricate: capitol, secțiune și subsecțiune.' },
    ],
  },
  'batch-barcode-injector': {
    title: 'Inserare coduri de bare în PDF în masă online gratuit',
    metaDescription: 'Generează etichete QR/Code128 personalizate și inserează-le precis în pagini PDF în masă, cu ghidaje de aliniere. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['generare QR în PDF', 'inserare coduri de bare', 'etichetă de inventar PDF', 'poziționare coordonate QR', 'ștampilare coduri de bare'],
    description: `
      <p>Pagina aceasta are un singur scop: inserarea codurilor de bare în masă, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptare.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă documentul', description: 'Trage și plasează PDF-uri de o pagină sau cu mai multe pagini: acorduri ori liste de expediere.' },
      { step: 2, title: 'Poziționează coordonatele codului', description: 'Setează tipul codului și valoarea, apoi trage caseta de plasare ca să specifici coordonatele.' },
      { step: 3, title: 'Ștampilează și descarcă', description: 'Dă clic pe executare ca să randezi stratul de cod pe indicii de pagină vizați.' },
    ],
    useCases: [
      { title: 'Urmărirea validării contractelor', description: 'Aplică un cod QR unic cu detalii antifals în antetul contractelor.', icon: 'file-check' },
      { title: 'Codificarea listelor de expediere', description: 'Plasează coduri de bare Code128 în locurile-țintă, pentru validare rapidă cu pistolul de scanare din depozit.', icon: 'truck' },
      { title: 'Fișe de înregistrare a activelor', description: 'Adaugă coduri QR de inventar cu specificații de întreținere pe fișele fizice ale echipamentelor.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Codurile generate se scanează ușor?', answer: 'Da. Incorporăm reprezentări PNG fără pierderi, de înaltă rezoluție, care rămân clare chiar și tipărite la dimensiuni foarte mici.' },
      { question: 'Pot insera valori unice pe fiecare pagină?', answer: 'Momentan, rularea în masă aplică același cod configurat pe toate paginile selectate. Importul de valori multiple din Excel este planificat într-o actualizare viitoare.' },
      { question: 'Ce reprezintă coordonata `pt`?', answer: '`pt` (punctul) este unitatea fizică standard PDF (72 pt = 1 inch). Paginile A4 sunt reprezentate ca 595 × 842 pt.' },
    ],
  },
  'signature-ink-optimizer': {
    title: 'Extragere semnătură și ștampilă online gratuit',
    metaDescription: 'Extrage semnături de mână și ștampile roșii ale firmei din fotografii, șterge zgomotul de umbră al hârtiei și exportă PNG-uri transparente. Instrument gratuit online.',
    keywords: ['extragere semnătură', 'fundal transparent semnătură', 'curățare fotografie ștampilă', 'ascuțire semnătură de mână', 'creator sigiliu PNG'],
    description: `
      <p>Vrei să extragi semnătura și ștampila fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă fotografia sigiliului', description: 'Alege o fotografie făcută cu telefonul semnăturii sau ștampilei tale.' },
      { step: 2, title: 'Reglează glisoarele de curățare', description: 'Mișcă glisoarele de contrast și luminozitate ca să izolezi zgomotul de fundal în timp real.' },
      { step: 3, title: 'Descarcă semnătura curată', description: 'Exportă ca PNG transparent, gata de aplicat pe acorduri formale.' },
    ],
    useCases: [
      { title: 'Pregătirea semnăturii electronice profesionale', description: 'Convertește fotografiile gri ale semnăturii în straturi transparente frumoase, ca să semnezi acorduri.', icon: 'file-signature' },
      { title: 'Curățarea sigiliului firmei', description: 'Curăță scanările ștampilelor fizice eliminând zgomotul fibrelor de hârtie și pregătește sigilii transparente clare.', icon: 'stamp' },
      { title: 'Extragerea desenelor în tuș', description: 'Izolează trăsăturile negre din caietele de schițe, pentru fluxuri ușoare de colorare în Photoshop.', icon: 'edit' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Prin ce diferă extracția Alpha autoadaptivă de decuparea obișnuită?', answer: 'Decuparea cromatică standard face adesea detaliile trăsăturilor semnăturii să pară blocuri pixelate. Algoritmul nostru izolează doar zgomotul de fundal alb/galben și netezește marginile tușului.' },
      { question: 'Ce formate de imagine sunt suportate?', answer: 'Suportăm JPG, JPEG și PNG. Pentru cele mai bune rezultate, fotografiază semnătura în lumină puternică și uniformă.' },
      { question: 'Detaliul scrisului de mână va fi modificat?', answer: 'Nu. Filtrarea pixelilor acționează pe coordonatele originale, ascuțind contrastul și păstrând texturile autentice ale trăsăturilor.' },
    ],
  },
  'dead-link-debugger': {
    title: 'Reparare linkuri moarte PDF online gratuit',
    metaDescription: 'Scanează toate acțiunile URL și adnotările de link din PDF, detectează accesibilitatea și injectează redirecționări. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['link mort PDF', 'editare hyperlinkuri PDF', 'validare linkuri PDF', 'redirecționare link PDF', 'actualizare URL-uri în PDF'],
    description: `
      <p>Repararea linkurilor moarte ar trebui să dureze câteva secunde, nu o instalare. Trage fișierul pe pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit, fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru lucrările pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Alege documentul-țintă', description: 'Încarcă manualul sau catalogul PDF cu linkurile de depanat.' },
      { step: 2, title: 'Scanează și actualizează', description: 'Lasă depanatorul să extragă toate entitățile URL. Introdu noile URL-uri de redirecționare pentru elementele stricate.' },
      { step: 3, title: 'Salvează actualizările', description: 'Dă clic pe executare ca să rescrii acțiunile /URI și să descarci PDF-ul corectat.' },
    ],
    useCases: [
      { title: 'Repararea rapidă a linkurilor din pliante', description: 'Corectează instant URL-urile greșite de pe pliantele publicate, fără să redeschizi editoarele de design originale.', icon: 'refresh-cw' },
      { title: 'Verificarea linkurilor bibliografice', description: 'Verifică linkurile bibliografiei academice din rapoarte și actualizează referințele ca să-ți păstrezi autoritatea.', icon: 'book' },
      { title: 'Actualizări la rebrandingul firmei', description: 'Actualizează în masă vechile URL-uri din PDF-urile companiei când se schimbă numele de domeniu.', icon: 'globe' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'De ce accesibilitatea linkurilor nu e verificată complet online?', answer: 'Browserele impun politici CORS stricte care blochează verificarea directă a linkurilor din mai multe origini. Instrumentul nostru listează clar linkurile și te lasă să le repari manual, rapid.' },
      { question: 'Va modifica textul vizual de pe pagină?', answer: 'Nu. Schimbă doar acțiunea de navigare subiacentă `/URI`. Textul vizual al linkului rămâne neschimbat.' },
      { question: 'Suportă modificarea marcajelor interne de pagină?', answer: 'Instrumentul tratează hyperlinkurile externe `/URI`. Pentru navigarea internă în aspect, folosește instrumentul nostru de cuprins interactiv.' },
    ],
  },
  'interactive-toc-generator': {
    title: 'Generare cuprins interactiv PDF online gratuit',
    metaDescription: 'Generează pagini estetice de cuprins, inserează-le înainte de conținut și leagă ancore interne bidirecționale GoTo. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['generare cuprins', 'cuprins interactiv PDF', 'link ancoră bidirecțional', 'constructor pagină de index PDF', 'acțiune GoTo pagină'],
    description: `
      <p>Pagina aceasta are un singur scop: generarea cuprinsului interactiv, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptare.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Alege documentul PDF', description: 'Încarcă un raport, e-book sau o propunere care are nevoie de un catalog interactiv.' },
      { step: 2, title: 'Setează titlul și indexul cuprinsului', description: 'Personalizează titlul principal și alege indexul paginii unde se inserează cuprinsul.' },
      { step: 3, title: 'Țese ancorele și salvează', description: 'Dă clic pe executare ca să compilezi paginile și să scrii navigarea cu dublu link.' },
    ],
    useCases: [
      { title: 'Finisarea raportului anual al companiei', description: 'Injectează o pagină de index frumoasă după copertă, ca acționarii să sară între graficele financiare.', icon: 'file-bar' },
      { title: 'Indexarea tezelor', description: 'Compilează rapid indexuri standard, aliniate cu regulile de formatare ale universității.', icon: 'bookmark' },
      { title: 'Navigarea în manualul de operare', description: 'Ajută cititorii manualului să sară rapid de la foile de depanare înapoi la cuprinsul principal.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Cum funcționează ancorele bidirecționale?', answer: 'Creăm adnotări Link standard pe pagina de cuprins, vizând paginile respective; apoi incorporăm un link înapoi la cuprins pe toate foile capitolelor-țintă.' },
      { question: 'Inserarea paginii de cuprins va strica numerele de pagină existente?', answer: 'Nu. Compilatorul ține cont de deplasarea noii pagini de cuprins, asigurând alinierea tuturor destinațiilor.' },
      { question: 'Pagina de cuprins e valabilă la tipărirea fizică?', answer: 'Da. Cuprinsul generat listează numere de pagină fizice curate, ca să ghideze cititorii pe hârtie, permițând totodată linkuri clicabile pe ecran.' },
    ],
  },
  'global-invoice-parser': {
    title: 'Traducere și conversie facturi online gratuit',
    metaDescription: 'Extrage totalurile valutare din facturi internaționale, face calculele și ștampilează registre de schimb cu aspect de sticlă mată. Instrument gratuit online.',
    keywords: ['traducere factură', 'convertor valutar facturi', 'calculator curs de schimb PDF', 'ștampilare monedă locală', 'instrument facturi globale'],
    description: `
      <p>Vrei să traduci și să convertești facturi fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul facturii', description: 'Importă orice factură emisă în valute străine, de exemplu USD, EUR sau JPY.' },
      { step: 2, title: 'Selectează moneda locală', description: 'Alege moneda ta locală (de exemplu RON) și specifică un curs de schimb personalizat sau în timp real.' },
      { step: 3, title: 'Aplică ștampila registrului', description: 'Dă clic pe executare ca să suprapui registrul elegant al cursului de schimb, gata pentru contabilitate.' },
    ],
    useCases: [
      { title: 'Decontarea deplasărilor externe', description: 'Convertește facturile de călătorie în moneda locală și ștampilează detaliile conversiei, ușurând fluxurile contabile.', icon: 'plane' },
      { title: 'Auditul cumpărăturilor transfrontaliere', description: 'Tradu coloanele facturii și izolează costul real al bunurilor din comerțul electronic.', icon: 'credit-card' },
      { title: 'Contabilitate internațională', description: 'Ștampilează registre de conversie consecvente pe facturile companiei, ca să eficientizezi auditurile de sfârșit de an.', icon: 'folder-open' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Cum detectează sumele facturii?', answer: 'Scanează fluxurile de caractere după simboluri valutare și analizează titluri semantice precum „Total” sau „De plată”, ca să localizeze suma finală.' },
      { question: 'Cursurile de schimb sunt preluate în timp real?', answer: 'Da. Implicit, preia cursurile de bază din API-uri financiare standard. Poți specifica și cursuri personalizate pentru audituri interne.' },
      { question: 'Registrul ștampilat va acoperi detalii importante ale facturii?', answer: 'Motorul scanează marginea paginii ca să găsească poziția optimă. Registrul este și semitransparent, aliniindu-se elegant cu aspectul tău.' },
    ],
  },
  'pdf-deskew-aligner': {
    title: 'Îndreptare automată scanare PDF online gratuit',
    metaDescription: 'Detectează și corectează automat rotațiile și alinierile paginilor din fotografii mobile sau foi PDF scanate, instant. Gratuit online, fără încărcare — fișierele rămân în browser.',
    keywords: ['îndreptare PDF', 'aliniere pagină scanată', 'rotire automată pagină PDF', 'îndreptare hârtie scanată', 'instrument aliniere documente'],
    description: `
      <p>Îndreptarea automată a scanării ar trebui să dureze câteva secunde, nu o instalare. Trage fișierul pe pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit, fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru lucrările pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Alege PDF-ul înclinat', description: 'Încarcă orice foaie PDF cu documente scanate rotite sau prost aliniate.' },
      { step: 2, title: 'Analizează și ajustează', description: 'Motorul detectează automat unghiul de înclinare și desenează grile de aliniere. Ajustează manual unghiul, dacă e nevoie.' },
      { step: 3, title: 'Îndreaptă și descarcă', description: 'Dă clic pe executare ca să rotești paginile printr-o tranziție lină de giroscop și să descarci PDF-ul aliniat.' },
    ],
    useCases: [
      { title: 'Arhivarea chitanțelor și contractelor', description: 'Îndreaptă scanările rapide de contracte făcute cu telefonul înainte să le salvezi ca arhive PDF digitale formale.', icon: 'file-text' },
      { title: 'Digitalizarea cărților academice', description: 'Curăță scanările de cărți pe microfilm unde liniile de text deviază de la marginile orizontale.', icon: 'book' },
      { title: 'Corectarea temelor elevilor', description: 'Corectează fotografiile temelor făcute cu telefoanele elevilor, odihnind ochii profesorilor care corectează.', icon: 'edit-3' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Cum se detectează înclinarea documentului?', answer: 'Rulăm proiecții Hough rapide pe liniile de text. Cum tipăriturile formale au modele clare de spațiere orizontală, găsirea unghiului cu varianță maximă izolează rotația.' },
      { question: 'Procesul va decupa marginile paginii?', answer: 'Nu. Motorul calculează limita rotită și extinde pânza cu umplere automată, asigurând că tot textul de margine rămâne intact, fără decupare.' },
      { question: 'Suportă documente pline de diagrame?', answer: 'Da, atât timp cât există o structură subiacentă de linii sau paragrafe generale, algoritmii noștri se pot fixa precis pe unghiul principal de citire.' },
    ],
  },
  'pdf-two-column-reflower': {
    title: 'Reflux articol pe două coloane PDF online gratuit',
    metaDescription: 'Analizează structurile articolelor IEEE/ACM pe două coloane și refluiește-le în aspecte responsive pe o coloană, pentru citire lină pe mobil și e-reader.',
    keywords: ['PDF două coloane la una', 'reflux articol academic', 'citire articole pe smartphone', 'reflux cititor PDF', 'articole prietenoase cu mobilul'],
    description: `
      <p>Pagina aceasta are un singur scop: refluxul articolului pe două coloane, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptare.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă PDF-ul pe două coloane', description: 'Alege raportul de jurnal IEEE/ACM sau foaia PDF multicoloană.' },
      { step: 2, title: 'Inspectează canalul de separare', description: 'Verifică ghidajele roșii verticale de tăiere. Ajustează marginile ca să previi suprapunerea elementelor.' },
      { step: 3, title: 'Refluiește și salvează', description: 'Dă clic pe executare ca să compilezi paginile în aspecte fluide și să descarci instant.' },
    ],
    useCases: [
      { title: 'Import de cărți pe e-reader', description: 'Convertește eseurile dense pe două coloane în documente confortabile pe o coloană, potrivite ecranelor Kindle și Onyx.', icon: 'tablet' },
      { title: 'Citire pe telefon în metrou', description: 'Citește confortabil literatura de cercetare cu gesturi verticale cu o mână, în timpul deplasării.', icon: 'smartphone' },
      { title: 'Formatarea jurnalelor de arhivă', description: 'Modernizează ziarele vechi cu coloane înguste în formate web lizibile, pe o coloană.', icon: 'book-open' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Cum sunt tratate graficele și ecuațiile largi?', answer: 'Motorul nostru aplică „detectarea elementelor care se întind”. Când o ecuație sau o diagramă depășește lățimea normală a coloanei, este izolată ca element pe toată lățimea, păstrând proporțiile originale fără tăiere.' },
      { question: 'Va modifica rezoluția textului vectorial?', answer: 'Deloc. Rescriem matricile de transformare ale obiectelor de text PDF la nivelul arborelui de obiecte, în loc să rasterizăm, deci textul rămâne 100% vectorial și complet selectabil.' },
      { question: 'Funcționează pe documente scanate ca imagine?', answer: 'Pentru PDF-urile plate, bazate pe imagine, recomandăm călduros să rulezi mai întâi instrumentul nostru OCR, înainte de procesul de reflux.' },
    ],
  },
  'pdf-page-resizer-uniform': {
    title: 'Dimensiune uniformă pagini PDF online gratuit',
    metaDescription: 'Redimensionează și normalizează în masă foi PDF cu formate mixte A4, A3 și Letter la o dimensiune-țintă uniformă, cu centrare proporțională și umplere a marginilor.',
    keywords: ['dimensiune uniformă pagină', 'redimensionare pagini PDF', 'îmbinare PDF-uri diverse', 'normalizare MediaBox', 'scalare pagini în masă'],
    description: `
      <p>Vrei dimensiune uniformă a paginilor PDF fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Alege PDF-ul cu dimensiuni mixte', description: 'Încarcă un document PDF îmbinat, cu dimensiuni de pagină nepotrivite și dezordonate.' },
      { step: 2, title: 'Alege presetarea-țintă', description: 'Selectează dimensiunea uniformă dorită (de ex. A4, Letter, A3) și comută modurile de scalare.' },
      { step: 3, title: 'Aliniază și descarcă', description: 'Dă clic pe executare ca să declanșezi alinierea 3D a foilor și să descarci un PDF standardizat frumos.' },
    ],
    useCases: [
      { title: 'Propuneri corporative RFP', description: 'Standardizează certificatele de calificare scanate și foile de licitație A4 înainte de tipărirea fizică.', icon: 'file-text' },
      { title: 'Integrarea graficelor financiare', description: 'Scalează fluxurile financiare largi A3 în pagini A4 îngrijite, păstrând standardele de tipărire.', icon: 'layout' },
      { title: 'Standardizarea marginilor cărților', description: 'Forțează paginile scanate ușor diferite ale cărților la o dimensiune absolut uniformă, pentru citire confortabilă.', icon: 'book' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Îmi va deforma conținutul?', answer: 'Niciodată. Suportăm atât „Contain” (scalare proporțională cu bare albe), cât și „Cover” (decupare centrată). Modul implicit Contain păstrează rapoartele de aspect, prevenind distorsiunea.' },
      { question: 'Formularele și adnotările existente vor rămâne clicabile?', answer: 'Da. Algoritmul mapează factorii de scalare pe matricele de coordonate ale adnotărilor, scalând casetele de link, limitele de semnare și câmpurile, ca să se alinieze perfect după redimensionare.' },
      { question: 'Există o limită a numărului de pagini pe care le pot redimensiona?', answer: 'Nu. Cum toate operațiunile rulează local în sandbox-ul clientului, folosind JavaScript nativ, poți procesa PDF-uri extinse cu sute de pagini în câteva secunde.' },
    ],
  },
  'handwriting-ink-contrast-booster': {
    title: 'Îmbunătățire cerneală scris de mână online gratuit',
    metaDescription: 'Extrage semnături de mână albastre sau negre din fotografii, albește granulația galbenă a hârtiei și sporește dramatic contrastul cernelii. Instrument gratuit online.',
    keywords: ['îmbunătățire contract scris de mână', 'creștere contrast cerneală', 'albire hârtie scanată', 'ascuțire semnătură decolorată', 'extragere semnătură'],
    description: `
      <p>Îmbunătățirea cernelii scrisului de mână ar trebui să dureze câteva secunde, nu o instalare. Trage fișierul pe pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit, fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru lucrările pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Importă documentul semnat de mână', description: 'Alege un PDF cu semnături decolorate, jurnale scrise de mână sau schițe.' },
      { step: 2, title: 'Configurează filtrul de cerneală', description: 'Selectează profilul de culoare de izolat (de ex. cerneală albastră, neagră sau ambele) și reglează ascuțirea.' },
      { step: 3, title: 'Ascuțește și descarcă', description: 'Dă clic pe executare ca să urmărești culorile cu un efect de scaner radar și să descarci PDF-ul purificat.' },
    ],
    useCases: [
      { title: 'Repararea contractelor executate', description: 'Repară acordurile prost scanate, ascuțind semnăturile și albind fundalul hârtiei la alb pur A4.', icon: 'file-check' },
      { title: 'Arhivarea manuscriselor de mână', description: 'Digitalizează jurnalele sau agendele scrise, extrăgând trăsături negre clare și ștergând petele legate de vârstă.', icon: 'book' },
      { title: 'Restaurarea registrelor istorice', description: 'Restaurează detaliile șterse de cerneală din registrele de arhivă îmbătrânite, salvând coordonate valoroase scrise de mână.', icon: 'archive' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Prin ce diferă de conversia normală în tonuri de gri?', answer: 'Tonurile de gri convertesc umbrele hârtiei în valori gri. Algoritmul nostru adaptiv separă luminozitatea fundalului și izolează „spectrele de cerneală” ale semnăturii, purificând fundalul la alb absolut și lăsând marginile trăsăturilor ascuțite.' },
      { question: 'Voi pierde textura trăsăturilor scrisului de mână?', answer: 'Nu. Algoritmul CLAHE lucrează la nivel subpixel, păstrând presiunea naturală a pixului, decolorarea cernelii și grosimile dinamice ale liniilor.' },
      { question: 'Pot păstra ștampilele roșii ale firmei?', answer: 'Da. Activând „Chroma Ink Preservation”, amplificatorul albește fundalul hârtiei și întunecă scrisul, menținând culorile vii ale sigiliilor roșii și semnăturilor cu cerneală albastră.' },
    ],
  },
  'pdf-spine-bookbinder': {
    title: 'Calculator lățime cotor carte online gratuit',
    metaDescription: 'Calculează lățimea cotorului cărții pe baza numărului de pagini și a gramajului hârtiei și generează un șablon de copertă tipăribil, cu linii de îndoire. Instrument gratuit online.',
    keywords: ['calculator cotor carte', 'grosime cotor legare', 'generare copertă carte PDF', 'semne îndoire cotor', 'prepres legare perfectă'],
    description: `
      <p>Pagina aceasta are un singur scop: calcularea lățimii cotorului cărții, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptare.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Setează paginile și tipul hârtiei', description: 'Introdu numărul de pagini al documentului și selectează specificațiile hârtiei-țintă.' },
      { step: 2, title: 'Introdu textul cotorului', description: 'Introdu titlurile cărții, detaliile autorului și personalizează fundalurile cotorului și copertei.' },
      { step: 3, title: 'Previzualizare 3D și export', description: 'Rotește și inspectează coperta cărții într-un legător 3D interactiv. Exportă PDF vectorial de înaltă rezoluție.' },
    ],
    useCases: [
      { title: 'Propuneri groase de licitație', description: 'Proiectează foi de copertă profesionale, cu alinieri precise ale îndoirii cotorului, pentru oferte groase de licitație.', icon: 'layers' },
      { title: 'Legarea tezelor cu copertă tare', description: 'Mapează lățimi perfecte ale aspectului cotorului pentru teze universitare de master sau doctorat.', icon: 'award' },
      { title: 'Coperți de romane auto-publicate', description: 'Calculează ușor lățimea cotorului cărții înainte să trimiți fișierele la servicii de publicare Print-on-Demand.', icon: 'book-open' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Cât de precis e calculul grosimii hârtiei după gramaj?', answer: 'Foarte precis. Biblioteca noastră de fizică corespunde mediilor din industrie (de ex. 70 GSM = 0,09 mm, 80 GSM = 0,10 mm, 150 GSM lucios = 0,125 mm). Includem și un comutator „Tipărire față-verso”, ca să înjumătățim automat calculele.' },
      { question: 'Coperțile exportate sunt gata de tipărire directă?', answer: 'Da. Fișierele sunt PDF-uri vectoriale perfecte, cu semne de înregistrare standard, bare de culoare și ghidaje de cotor, complet conforme cu presele comerciale offset și digitale.' },
      { question: 'Pot încărca o imagine de fundal care se întinde peste cotor?', answer: 'Da. Poți încărca aspecte personalizate, iar compozitorul nostru va înfășura și alinia automat grafica peste îndoirile cotorului.' },
    ],
  },
  'pdf-signature-anchor-helper': {
    title: 'Ghid poziție semnătură PDF online gratuit',
    metaDescription: 'Localizează automat câmpurile de semnătură în contracte și injectează ghidaje și ancore interactive plutitoare, pentru semnare rapidă. Instrument gratuit online.',
    keywords: ['localizare semnătură PDF', 'injectare ancoră semnare', 'ajutor semnare contract', 'ghid clic pentru semnare', 'prevenire semnături lipsă'],
    description: `
      <p>Vrei un ghid de poziție a semnăturii fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Importă contractul comercial', description: 'Încarcă contractul PDF sau NDA-ul care are nevoie de coordonate de semnătură.' },
      { step: 2, title: 'Scanează automat locurile de semnare', description: 'Inspectează casetele de semnare localizate automat și adaugă manual puncte personalizate, dacă e nevoie.' },
      { step: 3, title: 'Injectează ancorele și salvează', description: 'Dă clic pe executare ca să scrii straturile interactive de indicare în structura PDF.' },
    ],
    useCases: [
      { title: 'Acorduri NDA corporative', description: 'Injectează ghidaje clare, care clipesc, lângă blocurile de semnare, ca noii angajați să nu rateze clauze.', icon: 'file-text' },
      { title: 'Contracte comerciale de închiriere', description: 'Ghidează mai mulți co-semnatari prin documente imobiliare cu mai multe pagini, cu file colorate personalizat.', icon: 'users' },
      { title: 'Semnături comenzi de achiziție', description: 'Suprapune indicatori interactivi pe facturi și comenzi de achiziție, ca să accelerezi buclele de aprobare contabilă.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Ghidajele vor apărea când tipăresc contractul?', answer: 'Nu. Ancorele sunt injectate cu indicatorul PDF standard `Printable` setat pe fals. Se afișează frumos pe ecranele calculatoarelor și tabletelor, dar rămân complet invizibile la tipărire.' },
      { question: 'Clienții pot sări ușor între câmpurile de semnătură?', answer: 'Da. Țesem ancore interne bidirecționale. Clienții pot da clic pe marcajul „Sign Guide” ca să sară automat, instant, la următorul loc gol de semnare.' },
      { question: 'Funcționează pe documente scanate ca imagine?', answer: 'Da. Pe lângă căutarea în fluxurile de text, analizorul nostru spațial estimează liniile de semnătură pe baza riglelor orizontale și casetelor de delimitare de pe foile scanate.' },
    ],
  },
  'pdf-lossless-slicer': {
    title: 'Decupare desen PDF fără pierderi online gratuit',
    metaDescription: 'Extrage o regiune parțială din desene CAD, hărți sau grafice PDF mari, la nivel scăzut, păstrând rezoluția vectorială și reducând dimensiunea fișierului.',
    keywords: ['decupare vectorială PDF', 'tăiere PDF fără pierderi', 'decupare desen CAD', 'editare matrice CropBox', 'extragere regiune hartă'],
    description: `
      <p>Decuparea desenului fără pierderi ar trebui să dureze câteva secunde, nu o instalare. Trage fișierul pe pagină, alege setările potrivite, iar KixPDF îți pregătește rezultatul pentru descărcare — gratuit, fără înregistrare.</p>
      <p>Documentul este procesat integral în browserul tău, deci nimic nu este încărcat, stocat sau distribuit. E o alegere sigură pentru lucrările pe care preferi să le ții doar pentru tine.</p>
      <p>Când ai terminat, celelalte peste 130 de instrumente KixPDF sunt la un clic distanță, dacă fișierul mai trebuie îmbinat, micșorat, convertit sau semnat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Importă planul mare', description: 'Încarcă PDF-ul bogat în vectori: CAD, hartă GIS sau catalog de înaltă rezoluție.' },
      { step: 2, title: 'Desenează caseta de tăiere', description: 'Trage și scalează caseta verde de decupare cu linie laser, ca să vizezi regiunea locală pe care vrei s-o tai.' },
      { step: 3, title: 'Declanșează decuparea laser', description: 'Dă clic pe executare ca să declanșezi tăietorul nostru de obiecte la nivel scăzut și să descarci PDF-ul mic, fără pierderi.' },
    ],
    useCases: [
      { title: 'Izolarea planurilor CAD', description: 'Taie un detaliu de „sistem de răcire” dintr-un plan masiv de 100 MB, ca să-l distribui subcontractanților.', icon: 'crop' },
      { title: 'Decuparea hărților GIS', description: 'Extrage un bloc fără pierderi, clar vectorial, al unei hărți stradale, pentru un slide de prezentare, fără pierdere de rezoluție.', icon: 'map' },
      { title: 'Urmărirea ilustrațiilor din manuale', description: 'Izolează fără pierderi figurile cărților științifice, ca să le încorporezi în lucrări academice de înaltă calitate.', icon: 'image' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Prin ce diferă de decuparea standard?', answer: 'Decuparea standard ajustează doar limitele vizuale; vectorii ascunși rămân în fișier. Tăietorul nostru ajustează căile vectoriale suprapuse și șterge imaginile XObject în afara limitelor, asigurând izolare completă a datelor și compresie maximă.' },
      { question: 'Straturile de text vor rămâne cercetabile?', answer: 'Da. Orice caractere de text care cad în limita tăiată rămân complet clare vectorial, cercetabile și selectabile.' },
      { question: 'Pot exporta regiunile tăiate în SVG?', answer: 'Rezultatul este un PDF vectorial standardizat. Poți trece fișierul rezultat prin instrumentul nostru PDF-to-SVG ca să-l convertești într-un format grafic vectorial scalabil pentru web.' },
    ],
  },
  'pdf-scratchpad-canvas': {
    title: 'Pânză ciornă cu grilă PDF online gratuit',
    metaDescription: 'Coase margini de notițe de înaltă calitate — grilă, liniate sau Cornell — pe pagini PDF, pentru derivări de formule și pregătirea examenelor. Instrument gratuit online.',
    keywords: ['extindere margine PDF', 'adăugare pagină ciornă', 'grilă notițe Cornell', 'coasere spațiu ciornă', 'șablon notițe PDF'],
    description: `
      <p>Pagina aceasta are un singur scop: pânza ciornă cu grilă, rapid și gratuit. Adaugi fișierul, verifici previzualizarea sau opțiunile, pornești procesarea și salvezi rezultatul — de obicei durează sub un minut.</p>
      <p>Spre deosebire de convertoarele cu încărcare, KixPDF nu-ți trimite niciodată fișierul pe un server. Munca se face pe dispozitivul tău, ceea ce ține paginile sensibile private și te scutește de așteptare.</p>
      <p>Fără înregistrare, fără limite de probă și fără filigran pe rezultat. Folosește-l cât de des vrei, pe calculator sau pe mobil.</p>
    `,
    howToUse: [
      { step: 1, title: 'Încarcă slide-urile de curs', description: 'Alege manualul PDF, slide-urile sau lucrările de studiu.' },
      { step: 2, title: 'Alege marginea și stilul grilei', description: 'Alege direcția de extindere a marginii (de ex. partea dreaptă pentru tablete) și selectează șablonul de grilă.' },
      { step: 3, title: 'Coase pânza și descarcă', description: 'Dă clic pe executare ca să generezi pagini extinse, complete cu grile frumoase de ciornă.' },
    ],
    useCases: [
      { title: 'Pregătirea examenelor STEM', description: 'Coase margini cu grilă lângă întrebările de matematică și fizică, rezolvând derivările chiar lângă întrebare.', icon: 'edit-3' },
      { title: 'Analiza lecturilor în limbi străine', description: 'Adaugă margini liniate de caiet lângă eseurile în limbi străine, pentru analiza vocabularului și traducerea paragrafelor.', icon: 'book' },
      { title: 'Auditul planurilor arhitecturale', description: 'Adaugă spații goale de margine pe lateralul planurilor, pentru calcule inginerești și comentarii de revizuire ale clientului.', icon: 'columns' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Îmi va strivi textul PDF original?', answer: 'Deloc. Algoritmul extinde dimensiunea hârtiei spre exterior. Conținutul original își păstrează aspectul, fonturile și rezoluția; pur și simplu întindem spațiul alb de pe margini și desenăm grile pe el.' },
      { question: 'Pixurile standard de scris de mână pot scrie în ciornă?', answer: 'Da. Noile pagini PDF sunt compilate nativ. Aplicațiile populare de notițe pe tabletă, precum Goodnotes, Notability, Xodo și Acrobat, pot scrie, evidenția și mâzgăli direct în noul spațiu cu grilă.' },
      { question: 'Liniile grilei sunt întunecate și distrag atenția?', answer: 'Am selectat trei culori subtile, odihnitoare pentru ochi: albastru-gri moale, maro cald și verde strălucitor. Liniile sunt subțiri și blânde, servind ca ghidaje fără să te distragă de la conținutul original.' },
    ],
  },
  'photo-tiling-prepress': {
    title: 'Aranjare fotografie tip buletin DIY online gratuit',
    metaDescription: 'Decupează și aranjează fotografii tip pașaport/buletin pe hârtii foto standard de 5" sau 6" și ștampilează semne fizice precise de tăiere prepres. Instrument gratuit online.',
    keywords: ['aranjare fotografie buletin', 'tipărire fotografie pașaport', 'aranjare fotografie hârtie standard', 'aspect prepres fotografie buletin', 'ștampilare semne tăiere'],
    description: `
      <p>Vrei să aranjezi fotografii tip buletin DIY fără să instalezi programe și fără să-ți încarci fișierul pe un site de upload? Instrumentul gratuit KixPDF face totul direct în fila browserului: deschizi pagina, adaugi fișierul, ajustezi opțiunile și descarci rezultatul.</p>
      <p>Totul se procesează local, pe dispozitivul tău, așa că documentele private — contracte, extrase, scanări ale actelor — nu-ți părăsesc niciodată calculatorul. Nu trebuie cont și nu se adaugă filigran pe rezultat.</p>
      <p>Funcționează în browserele de pe Windows, Mac, Linux, Android și iPhone. Pune pagina la favorite și scapă definitiv de căutarea programelor de instalat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Importă fotografia tip pașaport', description: 'Încarcă instantaneul portret făcut cu camera sau imaginile față-verso ale cărții de identitate.' },
      { step: 2, title: 'Configurează hârtia și aspectul', description: 'Selectează dimensiunea hârtiei de tipărire-țintă (de ex. 6") și alege aspectele grilei (de ex. 8 copii ale fotografiilor de 1").' },
      { step: 3, title: 'Aranjează și exportă', description: 'Inspectează plăcile foto pe grila noastră și exportă PDF-ul tipăribil de înalt DPI.' },
    ],
    useCases: [
      { title: 'Fotografii tip pașaport în regim propriu', description: 'Aranjează portretele tip pașaport făcute cu mobilul pe o singură grilă de hârtie foto de 6" și tipărește 8 copii la o fracțiune din costurile standard de studio.', icon: 'user' },
      { title: 'Copie față-verso carte de identitate', description: 'Formatează scanările feței și spatelui cărților naționale de identitate îngrijit, pe foi standard Letter/A4, pentru depuneri oficiale.', icon: 'file-text' },
      { title: 'Foi cu miniaturi foto în masă', description: 'Aranjează mai multe amintiri de familie sau instantanee de design pe o hârtie cu grilă, ca să tipărești eficient foi de contact cu miniaturi.', icon: 'grid' },
    ],
    faq: [
      { question: 'Instrumentul chiar e gratuit?', answer: 'Da — instrumentele KixPDF sunt gratuite, fără cont, fără limită de probă și fără filigran pe rezultat.' },
      { question: 'Fișierele mele sunt încărcate pe un server?', answer: 'Nu. Procesarea are loc local, în browserul tău, așa că fișierele nu-ți părăsesc dispozitivul.' },
      { question: 'Dimensiunile tipărite vor corespunde specificațiilor oficiale de 1" sau 2"?', answer: 'Da. Motorul grilei măsoară folosind puncte PDF standard (72 pt = 1 inch), randând fotografiile de 1" exact la 25x35 mm, iar cele de 2" la 35x49 mm. Asigură-te că tipărești la „Actual Size / 100% Scale” în setările imprimantei.' },
      { question: 'Pot combina fotografii de 1" și 2" pe o singură foaie?', answer: 'Da. Oferim presetări hibride de aspect selectate (de ex. „4 copii de 1" + 4 copii de 2"”), permițându-ți să maximizezi spațiul hârtiei foto.' },
      { question: 'Șablonul include margini de sângerare?', answer: 'Da. Aspectele prepres rezervă o margine standard de siguranță la tipărire de 4 mm pe marginile hârtiei, prevenind ca rolele fizice ale imprimantei să decupeze fotografiile.' },
    ],
  }
};
