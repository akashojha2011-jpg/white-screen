import type { LanguageCode } from '../i18n/config';
import type { LocalizedLegalContent } from './legal';

export const ABOUT_METHODOLOGY: Record<LanguageCode, {
  paragraphs: string[];
  methodologyHeading: string;
  methodologyContent: string;
  authorHeading: string;
  authorContent: string;
}> = {
  en: {
    paragraphs: [
      'TheWhiteScreen.org was built with a clear engineering mission: to provide an ultra-fast, accurate, and distraction-free fullscreen display and calibration utility accessible instantly on any device worldwide without sign-ups, software downloads, or intrusive popups.',
      'Our static-first architecture guarantees instant 0ms canvas rendering, reliable offline browser execution, and transparent technical documentation supported by unobtrusive display advertising.',
    ],
    methodologyHeading: 'Display Calibration & Engineering Methodology',
    methodologyContent: 'Every solid color tool renders native 32-bit sRGB (IEC 61966-2-1) hex values directly inside the browser viewport using the W3C Fullscreen API and Screen Wake Lock API so panels do not dim during hardware inspections. Downloadable wallpapers are generated locally via HTML5 Canvas without lossy server re-compression.',
    authorHeading: 'Editorial Ownership & Maintenance',
    authorContent: 'TheWhiteScreen.org is independently maintained and edited by Akash Ojha. Every technical guide on display physics, PWM flicker testing, dead pixel standards (ISO 13406-2 / ISO 9241-307), and studio lighting is reviewed and updated regularly at https://www.thewhitescreen.org/.',
  },
  es: {
    paragraphs: [
      'TheWhiteScreen.org nació con una misión clara: ofrecer una herramienta de pantalla completa rápida, precisa y sin registros obligatorios, accesible al instante desde cualquier dispositivo.',
      'Nuestra arquitectura estática garantiza carga instantánea y documentación técnica independiente mantenida mediante publicidad discreta.',
    ],
    methodologyHeading: 'Metodología de Calibración y Pruebas',
    methodologyContent: 'Cada herramienta proyecta coordenadas sRGB de 32 bits directamente en el navegador utilizando las APIs Fullscreen y Screen Wake Lock para evitar que el monitor entre en suspensión durante diagnósticos. Los fondos descargables se generan localmente mediante HTML5 Canvas sin compresión destructiva.',
    authorHeading: 'Autoría y Mantenimiento Editorial',
    authorContent: 'TheWhiteScreen.org es mantenido de forma independiente por Akash Ojha. Todas las guías técnicas sobre paneles OLED/IPS, parpadeo PWM y estándares de píxeles defectuosos (ISO 9241-307) se revisan periódicamente.',
  },
  fr: {
    paragraphs: [
      'TheWhiteScreen.org a été conçu avec une mission claire : fournir un outil plein écran rapide, précis et sans inscription, accessible instantanément sur tout appareil.',
      'Notre architecture statique assure un affichage instantané et une bibliothèque de guides techniques financée de manière transparente par des annonces non intrusives.',
    ],
    methodologyHeading: 'Méthodologie de Calibration et Tests d’Écran',
    methodologyContent: 'Chaque couleur affiche des valeurs sRGB 32 bits natives via les API HTML5 Fullscreen et Screen Wake Lock afin d’empêcher la mise en veille pendant vos inspections matérielles. Les fonds téléchargeables sont rendus localement sans compression serveur.',
    authorHeading: 'Édition & Maintenance',
    authorContent: 'TheWhiteScreen.org est développé et maintenu indépendamment par Akash Ojha. Nos dossiers techniques sur les dalles OLED/IPS, le scintillement PWM et les normes de pixels (ISO 9241-307) sont actualisés régulièrement.',
  },
  de: {
    paragraphs: [
      'TheWhiteScreen.org wurde mit einem klaren Ziel entwickelt: ein extrem schnelles, präzises Vollbild-Werkzeug ohne Registrierung bereitzustellen, das auf jedem Endgerät sofort funktioniert.',
      'Unsere statische Architektur garantiert blitzschnelle Ladezeiten sowie fundierte Fachratgeber, die durch unaufdringliche Werbung finanziert werden.',
    ],
    methodologyHeading: 'Kalibrierungs- & Testmethodik',
    methodologyContent: 'Jedes Farbwerkzeug rendert native 32-Bit-sRGB-Werte über die W3C Fullscreen- und Screen-Wake-Lock-API, damit Bildschirme während Hardware-Prüfungen aktiv bleiben. Alle Wallpaper-Exporte entstehen lokal über HTML5 Canvas ohne verlustbehaftete Serverkomprimierung.',
    authorHeading: 'Redaktion & Pflege',
    authorContent: 'TheWhiteScreen.org wird unabhängig von Akash Ojha betrieben und redaktionell gepflegt. Alle Ratgeber zu Display-Panels, PWM-Flimmern und Pixelfehlerklassen (ISO 9241-307) werden regelmäßig geprüft.',
  },
  pt: {
    paragraphs: [
      'O TheWhiteScreen.org foi criado com um objetivo claro: disponibilizar uma ferramenta de tela cheia ultrarrápida, precisa e sem necessidade de cadastro em qualquer dispositivo.',
      'Nossa arquitetura estática garante renderização instantânea e guias técnicos gratuitos sustentados por anúncios discretos.',
    ],
    methodologyHeading: 'Metodologia de Calibração e Testes',
    methodologyContent: 'Cada tela projeta valores sRGB de 32 bits nativos com suporte às APIs Fullscreen e Screen Wake Lock para manter o monitor ativo durante testes de hardware. Os papéis de parede são gerados localmente em HTML5 Canvas sem perdas.',
    authorHeading: 'Responsabilidade Editorial',
    authorContent: 'O TheWhiteScreen.org é mantido de forma independente por Akash Ojha, com revisão contínua dos tutoriais técnicos sobre painéis OLED, IPS, PWM e iluminação.',
  },
  id: {
    paragraphs: [
      'TheWhiteScreen.org dibangun dengan misi menyediakan utilitas layar penuh yang cepat, akurat, dan bebas pendaftaran akun untuk berbagai perangkat di seluruh dunia.',
      'Arsitektur statis kami menjamin pemuatan instan sekaligus menghadirkan panduan teknis gratis yang didukung oleh iklan tampilan yang wajar.',
    ],
    methodologyHeading: 'Metodologi Kalibrasi & Pengujian Layar',
    methodologyContent: 'Setiap alat warna menampilkan nilai sRGB 32-bit secara presisi menggunakan HTML5 Fullscreen API dan Screen Wake Lock API agar layar tidak mati saat inspeksi piksel. Semua gambar wallpaper dirender langsung di browser.',
    authorHeading: 'Pengelola & Redaksi',
    authorContent: 'TheWhiteScreen.org dikelola secara independen oleh Akash Ojha dengan pembaruan berkala untuk panduan panel layar, pengujian flicker PWM, dan kalibrasi warna.',
  },
  it: {
    paragraphs: [
      'TheWhiteScreen.org nasce con l’obiettivo di offrire uno strumento a schermo intero rapido, preciso e senza registrazioni obbligatorie su qualsiasi dispositivo.',
      'L’architettura statica assicura caricamento istantaneo e guide tecniche gratuite supportate da annunci pubblicitari discreti.',
    ],
    methodologyHeading: 'Metodologia di Calibrazione Display',
    methodologyContent: 'Ogni strumento renderizza valori sRGB a 32 bit tramite le API Fullscreen e Screen Wake Lock per evitare lo spegnimento automatico durante i test hardware.',
    authorHeading: 'Gestione Editoriale',
    authorContent: 'Il sito è curato indipendentemente da Akash Ojha, con aggiornamenti costanti alle guide su pannelli OLED/IPS, PWM e test pixel.',
  },
  nl: {
    paragraphs: [
      'TheWhiteScreen.org is gebouwd om een snelle, nauwkeurige fullscreen schermtool te bieden die zonder registratie op elk apparaat werkt.',
      'Onze statische architectuur garandeert directe weergave en gratis technische gidsen die worden ondersteund door niet-opdringerige advertenties.',
    ],
    methodologyHeading: 'Test- & Kalibratiemethodologie',
    methodologyContent: 'Elke kleurtool gebruikt 32-bits sRGB-waarden via de Fullscreen- en Screen Wake Lock-API zodat uw scherm tijdens inspecties niet dimt.',
    authorHeading: 'Redactie & Onderhoud',
    authorContent: 'TheWhiteScreen.org wordt onafhankelijk onderhouden door Akash Ojha.',
  },
  pl: {
    paragraphs: [
      'TheWhiteScreen.org powstał, aby zapewnić szybkie i precyzyjne narzędzie pełnoekranowe dostępne od ręki bez zakładania konta.',
      'Statyczna architektura gwarantuje natychmiastowe działanie oraz darmowe poradniki wspierane przez nienachalne reklamy.',
    ],
    methodologyHeading: 'Metodologia Kalibracji i Testów',
    methodologyContent: 'Narzędzia wyświetlają 32-bitowe kolory sRGB z obsługą Fullscreen API i Screen Wake Lock, zapobiegając wygaszaniu ekranu podczas testów.',
    authorHeading: 'Autor i Redakcja',
    authorContent: 'Serwis TheWhiteScreen.org jest niezależnie rozwijany i aktualizowany przez Akasha Ojhę.',
  },
  tr: {
    paragraphs: [
      'TheWhiteScreen.org, kayıt gerektirmeden her cihazda anında çalışan hızlı ve hassas bir tam ekran aracı sunmak için tasarlanmıştır.',
      'Statik mimarimiz sıfır gecikmeli görüntüleme ve ölçülü reklamlarla desteklenen ücretsiz teknik rehberler sağlar.',
    ],
    methodologyHeading: 'Ekran Kalibrasyon Metodolojisi',
    methodologyContent: 'Her renk ekranı Fullscreen API ve Screen Wake Lock desteğiyle yerel 32-bit sRGB değerlerini işler; böylece donanım kontrolleri sırasında ekran kapanmaz.',
    authorHeading: 'Editörlük ve Bakım',
    authorContent: 'TheWhiteScreen.org, Akash Ojha tarafından bağımsız olarak geliştirilmekte ve güncellenmektedir.',
  },
  ja: {
    paragraphs: [
      'TheWhiteScreen.orgは、登録不要で世界中のあらゆるデバイスから即座に利用できる高速・高精度な全画面ディスプレイツールを提供するために開発されました。',
      '静的アーキテクチャによる高速表示と、控えめな広告収益によって支えられた無料の技術解説ガイドをお届けしています。',
    ],
    methodologyHeading: '校正・テスト手法について',
    methodologyContent: '各ツールはブラウザ内で32bit sRGB値を直接描画し、Fullscreen APIおよびScreen Wake Lock APIを活用して検査中の自動スリープを防止します。',
    authorHeading: '運営・編集責任',
    authorContent: 'TheWhiteScreen.orgはAkash Ojhaによって独自に開発・運営されており、ディスプレイ技術ガイドは定期的に見直し・更新されています。',
  },
  ko: {
    paragraphs: [
      'TheWhiteScreen.org는 회원가입 없이 모든 기기에서 즉시 실행되는 빠르고 정확한 전체화면 디스플레이 유틸리티를 제공하기 위해 제작되었습니다.',
      '정적 웹 아키텍처로 지연 없는 렌더링을 구현하며, 과하지 않은 디스플레이 광고를 통해 무료 기술 가이드를 운영합니다.',
    ],
    methodologyHeading: '디스플레이 교정 및 테스트 방식',
    methodologyContent: '모든 색상 도구는 브라우저 내에서 32비트 sRGB 값을 직접 렌더링하며, Fullscreen API 및 Screen Wake Lock API로 테스트 중 화면 꺼짐을 방지합니다.',
    authorHeading: '운영 및 편집',
    authorContent: 'TheWhiteScreen.org는 Akash Ojha가 독립적으로 운영하며 디스플레이 공학 가이드를 지속적으로 최신 상태로 유지합니다.',
  },
  ru: {
    paragraphs: [
      'TheWhiteScreen.org создан для того, чтобы предоставить быстрый, точный полноэкранный инструмент без регистрации, мгновенно работающий на любом устройстве.',
      'Статическая архитектура гарантирует мгновенный отклик и бесплатную библиотеку технических руководств, поддерживаемую ненавязчивой рекламой.',
    ],
    methodologyHeading: 'Методика калибровки и тестирования',
    methodologyContent: 'Каждый экранный инструмент отображает точные 32-битные значения sRGB с поддержкой Fullscreen API и Screen Wake Lock, чтобы дисплей не гас во время диагностики.',
    authorHeading: 'Редакция и поддержка',
    authorContent: 'Проект TheWhiteScreen.org независимо поддерживается Акашем Оджхой; все технические материалы регулярно проверяются и обновляются.',
  },
  ar: {
    paragraphs: [
      'تأسس موقع TheWhiteScreen.org لتقديم أداة شاشة كاملة سريعة ودقيقة دون تسجيل حساب، وتعمل فوراً على أي جهاز حول العالم.',
      'تضمن البنية الثابتة سرعة التحميل الفورية مع توفير مكتبة مجانية من الأدلة التقنية المدعومة بإعلانات غير متطفلة.',
    ],
    methodologyHeading: 'منهجية الفحص والمعايرة البصرية',
    methodologyContent: 'تعرض كل أداة ألوان sRGB قياسية بدقة 32 بت مباشرة داخل المتصفح مع دعم واجهتي Fullscreen API وScreen Wake Lock لمنع انطفاء الشاشة أثناء فحص البكسلات.',
    authorHeading: 'الإدارة والتحرير',
    authorContent: 'يُدار موقع TheWhiteScreen.org ويُحدث محتواه التقني بشكل مستقل بواسطة Akash Ojha مع مراجعة مستمرة لأدلة فحص الشاشات.',
  },
};

export const ADSENSE_PRIVACY_SECTION: Record<LanguageCode, { heading: string; content: string; bullets: string[] }> = {
  en: {
    heading: 'Google AdSense & Third-Party Advertising Cookies',
    content: 'We partner with Google AdSense (Publisher ID: ca-pub-6119304743747461) to help keep TheWhiteScreen.org free to access. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites.',
    bullets: [
      'Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to TheWhiteScreen.org and/or other sites on the Internet.',
      'Users may opt out of personalized advertising at any time by visiting Google Ads Settings (https://adssettings.google.com/) or via YourAdChoices (https://optout.aboutads.info/).',
      'To learn how Google uses data when you use partner sites, review Google’s Advertising Privacy Policy at https://policies.google.com/technologies/ads.',
    ],
  },
  es: {
    heading: 'Google AdSense y Cookies Publicitarias de Terceros',
    content: 'Utilizamos Google AdSense (ID: ca-pub-6119304743747461) para mantener TheWhiteScreen.org gratuito. Proveedores terceros, incluido Google, emplean cookies para mostrar anuncios según las visitas previas del usuario.',
    bullets: [
      'El uso de cookies publicitarias permite a Google y sus socios mostrar anuncios basados en visitas anteriores a este u otros sitios web.',
      'Puedes inhabilitar la publicidad personalizada en la Configuración de anuncios de Google (https://adssettings.google.com/).',
      'Consulta cómo Google trata la información en https://policies.google.com/technologies/ads.',
    ],
  },
  fr: {
    heading: 'Google AdSense et Cookies Publicitaires Tiers',
    content: 'Nous utilisons Google AdSense (ca-pub-6119304743747461) pour financer l’accès gratuit à TheWhiteScreen.org. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction des visites antérieures.',
    bullets: [
      'Les cookies publicitaires permettent à Google et ses partenaires d’adapter les annonces selon votre navigation.',
      'Vous pouvez désactiver la personnalisation des annonces dans les Paramètres des annonces Google (https://adssettings.google.com/).',
      'Plus d’informations sur les règles de Google : https://policies.google.com/technologies/ads.',
    ],
  },
  de: {
    heading: 'Google AdSense & Werbe-Cookies von Drittanbietern',
    content: 'Zur Finanzierung unseres kostenlosen Angebots nutzen wir Google AdSense (ca-pub-6119304743747461). Drittanbieter einschließlich Google verwenden Cookies, um Anzeigen basierend auf vorherigen Website-Besuchen auszuliefern.',
    bullets: [
      'Werbe-Cookies ermöglichen es Google und Partnern, Anzeigen anhand Ihres Besuchs auf dieser oder anderen Websites bereitzustellen.',
      'Sie können personalisierte Werbung jederzeit über die Google-Anzeigeneinstellungen (https://adssettings.google.com/) deaktivieren.',
      'Weitere Informationen finden Sie unter https://policies.google.com/technologies/ads.',
    ],
  },
  pt: {
    heading: 'Google AdSense e Cookies de Publicidade de Terceiros',
    content: 'Utilizamos o Google AdSense (ca-pub-6119304743747461) para manter o serviço gratuito. Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base em visitas anteriores.',
    bullets: [
      'Os cookies de publicidade permitem ao Google e parceiros exibir anúncios com base no histórico de visitas.',
      'Você pode desativar a publicidade personalizada em Configurações de Anúncios do Google (https://adssettings.google.com/).',
      'Consulte detalhes em https://policies.google.com/technologies/ads.',
    ],
  },
  id: {
    heading: 'Google AdSense & Cookie Periklanan Pihak Ketiga',
    content: 'Kami menggunakan Google AdSense (ca-pub-6119304743747461) agar layanan tetap gratis. Vendor pihak ketiga, termasuk Google, menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan sebelumnya.',
    bullets: [
      'Cookie iklan memungkinkan Google dan mitranya menayangkan iklan yang relevan berdasarkan kunjungan pengguna ke situs ini atau situs lain.',
      'Anda dapat menonaktifkan iklan yang dipersonalisasi kapan saja melalui Setelan Iklan Google (https://adssettings.google.com/).',
      'Pelajari cara Google mengelola data iklan di https://policies.google.com/technologies/ads.',
    ],
  },
  it: {
    heading: 'Google AdSense e Cookie Pubblicitari di Terze Parti',
    content: 'Utilizziamo Google AdSense (ca-pub-6119304743747461) per sostenere gratuitamente il sito. Fornitori di terze parti, incluso Google, usano cookie per pubblicare annunci basati sulle visite precedenti.',
    bullets: [
      'I cookie pubblicitari consentono a Google e ai partner di mostrare annunci pertinenti.',
      'Puoi disattivare la pubblicità personalizzata nelle Impostazioni annunci di Google (https://adssettings.google.com/).',
      'Dettagli disponibili su https://policies.google.com/technologies/ads.',
    ],
  },
  nl: {
    heading: 'Google AdSense & Advertentiecookies van Derden',
    content: 'We gebruiken Google AdSense (ca-pub-6119304743747461) om deze site gratis te houden. Externe leveranciers, waaronder Google, gebruiken cookies om advertenties weer te geven op basis van eerdere bezoeken.',
    bullets: [
      'Advertentiecookies stellen Google en partners in staat advertenties te tonen op basis van uw bezoek.',
      'U kunt gepersonaliseerde advertenties uitschakelen via Google Advertentie-instellingen (https://adssettings.google.com/).',
      'Meer informatie: https://policies.google.com/technologies/ads.',
    ],
  },
  pl: {
    heading: 'Google AdSense i Pliki Cookie Reklamowe',
    content: 'Korzystamy z Google AdSense (ca-pub-6119304743747461), aby utrzymać bezpłatny dostęp do narzędzi. Zewnętrzni dostawcy, w tym Google, używają plików cookie do wyświetlania reklam na podstawie wcześniejszych wizyt.',
    bullets: [
      'Pliki cookie reklamowe umożliwiają Google i partnerom wyświetlanie reklam dopasowanych do odwiedzin.',
      'Możesz zrezygnować z personalizacji reklam w Ustawieniach reklam Google (https://adssettings.google.com/).',
      'Szczegóły: https://policies.google.com/technologies/ads.',
    ],
  },
  tr: {
    heading: 'Google AdSense ve Üçüncü Taraf Reklam Çerezleri',
    content: 'Siteyi ücretsiz sunabilmek için Google AdSense (ca-pub-6119304743747461) kullanıyoruz. Google dahil üçüncü taraf satıcılar, önceki ziyaretlere göre reklam sunmak için çerez kullanır.',
    bullets: [
      'Reklam çerezleri, Google ve iş ortaklarının ziyaretlerinize dayalı reklamlar göstermesini sağlar.',
      'Kişiselleştirilmiş reklamları Google Reklam Ayarları (https://adssettings.google.com/) üzerinden devre dışı bırakabilirsiniz.',
      'Ayrıntılar için https://policies.google.com/technologies/ads adresini ziyaret edin.',
    ],
  },
  ja: {
    heading: 'Google AdSenseおよび第三者配信の広告Cookieについて',
    content: '当サイトを無料で運営するため、Google AdSense（ca-pub-6119304743747461）を利用しています。Googleを含む第三者配信事業者は、過去のアクセス情報に基づいて広告を配信するためにCookieを使用します。',
    bullets: [
      '広告Cookieを使用することで、Googleやそのパートナーは当サイトや他サイトへのアクセス情報に基づく広告を表示できます。',
      'ユーザーはGoogleの広告設定（https://adssettings.google.com/）からパーソナライズ広告を無効にできます。',
      'Googleによるデータ利用の詳細は https://policies.google.com/technologies/ads をご覧ください。',
    ],
  },
  ko: {
    heading: 'Google 애드센스 및 제3자 광고 쿠키 안내',
    content: '본 사이트를 무료로 운영하기 위해 Google AdSense(ca-pub-6119304743747461)를 사용합니다. Google을 포함한 제3자 공급업체는 이전 방문 기록을 바탕으로 광고를 게재하기 위해 쿠키를 사용합니다.',
    bullets: [
      '광고 쿠키를 통해 Google과 파트너는 방문 기록에 기반한 맞춤형 광고를 표시할 수 있습니다.',
      'Google 광고 설정(https://adssettings.google.com/)에서 언제든 맞춤형 광고를 해제할 수 있습니다.',
      '자세한 내용은 https://policies.google.com/technologies/ads 를 참고하세요.',
    ],
  },
  ru: {
    heading: 'Google AdSense и сторонние рекламные файлы Cookie',
    content: 'Для поддержания бесплатной работы сайта мы используем Google AdSense (ca-pub-6119304743747461). Сторонние поставщики, включая Google, применяют файлы cookie для показа объявлений с учетом предыдущих посещений.',
    bullets: [
      'Рекламные файлы cookie позволяют Google и партнерам показывать релевантные объявления.',
      'Вы можете отключить персонализированную рекламу в Настройках рекламы Google (https://adssettings.google.com/).',
      'Подробнее о политике Google: https://policies.google.com/technologies/ads.',
    ],
  },
  ar: {
    heading: 'إعلانات Google AdSense وملفات تعريف الارتباط للجهات الخارجية',
    content: 'نستخدم خدمة Google AdSense (ca-pub-6119304743747461) لدعم استمرار الموقع مجاناً. يستخدم موردو الجهات الخارجية، بمن فيهم Google، ملفات تعريف الارتباط لعرض الإعلانات بناءً على زيارات المستخدم السابقة.',
    bullets: [
      'تُمكّن ملفات تعريف الارتباط الإعلانية شركة Google وشركاءها من عرض إعلانات مخصصة لزوار الموقع.',
      'يمكنك تعطيل الإعلانات المخصصة في أي وقت عبر إعدادات إعلانات Google (https://adssettings.google.com/).',
      'لمعرفة المزيد حول استخدام Google للبيانات: https://policies.google.com/technologies/ads.',
    ],
  },
};

export function patchLegalContent(
  id: string,
  lang: LanguageCode,
  base: LocalizedLegalContent | undefined
): LocalizedLegalContent | undefined {
  if (!base) return undefined;

  if (id === 'about') {
    const patch = ABOUT_METHODOLOGY[lang] || ABOUT_METHODOLOGY.en;
    return {
      ...base,
      paragraphs: patch.paragraphs,
      sections: [
        ...base.sections,
        { heading: patch.methodologyHeading, content: patch.methodologyContent },
        { heading: patch.authorHeading, content: patch.authorContent },
      ],
    };
  }

  if (id === 'privacy-policy' || id === 'cookie-policy') {
    const adSec = ADSENSE_PRIVACY_SECTION[lang] || ADSENSE_PRIVACY_SECTION.en;
    const cleanParagraphs = base.paragraphs.map((p) =>
      p
        .replace(/Nous refusons les traceurs publicitaires intrusifs[^.]*\./gi, '')
        .replace(/Wir verzichten auf aufdringliche Tracking-Cookies von Werbenetzwerken\./gi, '')
        .replace(/não fazemos uso de cookies invasivos para rastreamento publicitário\./gi, 'utilizamos transparência sobre cookies funcionais e publicitários.')
        .trim()
    ).filter(Boolean);

    const cleanTitle =
      id === 'cookie-policy' && lang === 'pt'
        ? 'Política de Cookies e Armazenamento Local - TheWhiteScreen.org'
        : base.title;

    return {
      ...base,
      title: cleanTitle,
      paragraphs: cleanParagraphs,
      sections: [...base.sections, adSec],
    };
  }

  return base;
}
