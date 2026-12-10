import type { LanguageCode } from '../i18n/config';

export interface ColorDeepDiveSection {
  title: string;
  paragraphs: string[];
}

export const COLOR_ENGINEERING_EN: Record<string, ColorDeepDiveSection[]> = {
  'black-screen': [
    {
      title: 'True #000000 Black on OLED vs Backlit LCD Hardware',
      paragraphs: [
        'Displaying pure #000000 (RGB 0, 0, 0) reveals fundamental hardware differences between panel architectures. On self-emissive OLED and AMOLED screens, #000000 cuts power to organic subpixels completely—yielding true zero-nit black levels, infinite contrast, and 40%–75% display power savings.',
        'On traditional IPS, VA, or TN LCD monitors, a constant white LED backlight remains active behind closed liquid crystals. Viewing a pure black fullscreen display inside a dark room immediately highlights mechanical frame backlight bleed, edge clouding, IPS corner glow, and permanently lit stuck "hot" subpixels.',
      ],
    },
    {
      title: 'Dual-Monitor Focus, Cinema & Non-Disruptive Standby',
      paragraphs: [
        'Powering off a secondary monitor via its hardware button causes Windows and macOS to disconnect the DisplayPort or HDMI handshaking signal, scattering open application windows across desktops. Fullscreen Black hides the unused display cleanly while keeping desktop geometry intact.',
        'With Screen Wake Lock active, our Black Screen prevents unexpected lock-screen flashes during audio lectures, ambient music playback, or overnight sleep environments.',
      ],
    },
  ],
  'blue-screen': [
    {
      title: '450–495nm Blue Channel Isolation & Subpixel Diagnostics',
      paragraphs: [
        'Filling your monitor with pure digital blue (#0000FF / RGB 0, 0, 255) drives only the blue subpixel array to 100% intensity while keeping red and green emitters dark. Because human eyes have lower spatial acuity for blue light, unlit black dead subpixels or stuck bright green/red dots stand out sharply during hardware inspections.',
        'This screen also verifies uniform phosphor response on WLED and quantum-dot backlights—exposing yellowed aged panels or uneven blue-to-white conversion.',
      ],
    },
    {
      title: 'Daytime Alertness & Cool Studio Rim Lighting',
      paragraphs: [
        'Short-wavelength blue illumination (~460nm peak) stimulates melanopsin ganglion cells linked to daytime alertness and focus. At low brightness beside a desk, pure blue provides a calm nocturnal backdrop or crisp cybernetic rim lighting for portrait and product videography.',
      ],
    },
  ],
  'green-screen': [
    {
      title: 'Why #00FF00 Chroma Key Maximizes Camera Sensor Clarity',
      paragraphs: [
        'Digital cameras and webcams use a Bayer filter mosaic containing 50% green photosites compared to 25% red and 25% blue. Consequently, a pure green #00FF00 (RGB 0, 255, 0) field captures twice the spatial luminance detail and cleaner compression edges in OBS Studio, Zoom, and Premiere Pro.',
        'Because pure green lies directly opposite human skin tones on the chromaticity plane, chroma keyers isolate foreground subjects cleanly without clipping warm facial tones.',
      ],
    },
    {
      title: 'Preventing Green Bounce Spill on Desk Setups',
      paragraphs: [
        'When using a secondary monitor or tablet as a tabletop green screen for product B-roll or mobile device mockups, reduce display brightness to 55%–65% so the camera sensor never clips into white. Position subjects at least 40 cm forward and light them with a separate neutral white key source.',
      ],
    },
  ],
  'red-screen': [
    {
      title: '630–660nm Scotopic Night Vision & Rhodopsin Preservation',
      paragraphs: [
        'After 20 to 40 minutes in darkness, human rod cells accumulate light-sensitive rhodopsin pigment, increasing low-light acuity dramatically. Even a fleeting glance at a white or blue smartphone screen bleaches rhodopsin instantly, forcing up to 30 minutes of re-adaptation.',
        'Pure red #FF0000 (RGB 255, 0, 0) emits long wavelengths outside the rod absorption peak, allowing astronomers, pilots, and campers to read star charts or equipment dials at 10%–25% brightness without blinding night vision.',
      ],
    },
    {
      title: 'Analog Darkrooms & Red Subpixel Inspection',
      paragraphs: [
        'On OLED displays, pure red activates exclusively red organic diodes with zero white backlight bleed. On LCDs, inspect red uniformity carefully for faint dark dead pixels or cyan/green stuck transistors.',
      ],
    },
  ],
  'yellow-screen': [
    {
      title: 'Dual Red + Green Subpixel Luminance (RGB 255, 255, 0)',
      paragraphs: [
        'On an RGB display, pure yellow (#FFFF00) requires simultaneous 100% activation of both red and green subpixels while turning blue subpixels completely off. This creates one of the highest perceived luminance colors for human photopic vision, near our peak spectral sensitivity at 555nm.',
        'Testing with a yellow screen confirms balanced red-green subpixel tracking—any dead green subpixel turns red, and any dead red subpixel turns green.',
      ],
    },
    {
      title: 'High-Contrast Amber Reading & Warm Ambient Glow',
      paragraphs: [
        'Because yellow #FFFF00 emits zero blue channel energy (B = 0), dimming our Yellow Screen to 30%–50% yields a warm amber reading lamp suitable for late-night desk notes without harsh 460nm glare.',
      ],
    },
  ],
  'orange-screen': [
    {
      title: 'Circadian Evening Lighting Without Blue-Spectrum Glare',
      paragraphs: [
        'Pure orange (#FFA500 / RGB 255, 165, 0) reduces green intensity and completely removes the blue channel (B = 0), emulating warm sunset and candlelight spectra around 2000K–2400K.',
        'Displaying a dimmed orange screen on a spare tablet or secondary monitor beside your workspace creates relaxing peripheral bias light that avoids suppressing evening melatonin production.',
      ],
    },
    {
      title: 'Warm Atmospheric Rim Light for Video & Portraits',
      paragraphs: [
        'Creators frequently place a full-screen orange laptop behind or beside subjects to cast warm golden-hour rim highlights across hair, metal surfaces, and studio backgrounds.',
      ],
    },
  ],
  'pink-screen': [
    {
      title: 'Soft Beauty Fill Lighting for Video Calls & Portraits',
      paragraphs: [
        'Pure light pink (#FFC0CB / RGB 255, 192, 203) blends full red luminance with balanced green and blue channels, producing a warm pastel glow that naturally warms pale skin tones and minimizes harsh under-eye shadows on webcams.',
        'Unlike stark cold 6500K white light, a pink screen imparts subtle cosmetic warmth prized by portrait photographers, streamers, and beauty creators.',
      ],
    },
    {
      title: 'Balanced Full-Spectrum Subpixel Verification',
      paragraphs: [
        'Because pink exercises all three RGB channels simultaneously at high luminance (255, 192, 203), it provides a gentler alternative to pure white when checking for panel clouding, dark dust particles, and edge vignette.',
      ],
    },
  ],
  'purple-screen': [
    {
      title: 'Red + Blue Subpixel Integrity & Green-Channel Fault Check',
      paragraphs: [
        'Deep purple (#800080 / RGB 128, 0, 128) illuminates red and blue subpixels symmetrically at half voltage while shutting green subpixels off. Any stuck green transistor immediately sparkles brightly against the rich purple backdrop, while non-uniform red/blue tracking shows up as magenta or indigo patches.',
      ],
    },
    {
      title: 'Creative Ambient Backdrop for Streaming & Desks',
      paragraphs: [
        'A muted purple fullscreen display serves as a popular low-glare studio accent light behind monitors, keyboards, or camera lenses when paired with cyan or magenta RGB room strips.',
      ],
    },
  ],
  'grey-screen': [
    {
      title: '18% Perceptual Mid-Grey (#808080) & Dirty Screen Effect Testing',
      paragraphs: [
        'Pure white clips all subpixels at 255 and hides mid-tone brightness flaws. Standard sRGB neutral grey (#808080 / RGB 128, 128, 128) sits directly in the middle of the gamma-encoded brightness scale—making LCD backlight clouding, Dirty Screen Effect (DSE) blotches, and OLED vertical grey banding immediately visible.',
        'When inspecting a new monitor or TV, always test 50% grey uniformity with ambient room lights dimmed and view straight-on from your normal seating position.',
      ],
    },
    {
      title: 'Custom Camera White Balance & Histogram Calibration',
      paragraphs: [
        'Photographers and streamers point cameras at #808080 (with macOS True Tone and Windows Night Light disabled) to verify that R, G, and B histogram peaks align cleanly—eliminating green or warm color casts before recording.',
      ],
    },
  ],
};

const LANG_PREFIX: Record<LanguageCode, string> = {
  en: '',
  es: 'Especificación óptica',
  fr: 'Note d’ingénierie optique',
  de: 'Optische Spezifikation',
  pt: 'Nota de engenharia óptica',
  id: 'Catatan teknik optik',
  it: 'Nota tecnica ottica',
  nl: 'Optische technische noot',
  pl: 'Specyfikacja optyczna',
  tr: 'Optik mühendislik notu',
  ja: '光学仕様メモ',
  ko: '광학 사양 안내',
  ru: 'Оптическая спецификация',
  ar: 'ملاحظة هندسية بصرية',
};

export const COLOR_OPTICAL_SPECS: Record<string, Record<LanguageCode, string>> = {
  'black-screen': {
    en: '0 nit theoretical emission on OLED (subpixels powered off); exposes LCD edge backlight bleed & IPS corner glow.',
    es: 'Emisión teórica de 0 nits en OLED (subpíxeles apagados); revela fugas de luz LCD e IPS glow en sala oscura.',
    fr: 'Émission théorique de 0 nit sur OLED (sous-pixels éteints) ; révèle les fuites de rétroéclairage LCD et l’IPS glow.',
    de: '0 Nits Emission auf OLED (Subpixel aus); deckt LCD-Backlight-Bleed und IPS-Glow im dunklen Raum sofort auf.',
    pt: 'Emissão teórica de 0 nits em OLED (pixels desligados); expõe vazamento de luz LCD e IPS glow no escuro.',
    id: 'Emisi 0 nit pada OLED (subpiksel mati); mengungkap kebocoran lampu latar LCD dan IPS glow di ruang gelap.',
    it: 'Emissione 0 nit su OLED (subpixel spenti); rivela backlight bleed LCD e IPS glow al buio.',
    nl: '0 nits emissie op OLED (pixels uit); onthult LCD backlight bleed en IPS glow in het donker.',
    pl: 'Emisja 0 nitów na OLED (wyłączone piksele); ujawnia wycieki podświetlenia LCD i IPS glow w ciemności.',
    tr: 'OLED panellerde 0 nit (alt pikseller kapalı); karanlıkta LCD ışık sızmasını ve IPS parlamasını açığa çıkarır.',
    ja: 'OLEDでは発光ゼロ（サブピクセル完全消灯）。暗室ではLCDの光漏れやIPSグローを鮮明に検出可能。',
    ko: 'OLED에서 0니트 완전 소등 구현. 암실에서 LCD 빛샘 및 IPS 글로우를 즉시 식별합니다.',
    ru: 'Теоретическая яркость 0 нит на OLED (пиксели отключены); выявляет засветы LCD и IPS-свечение в темноте.',
    ar: 'انبعاث صفري نظري على شاشات OLED (إطفاء كامل للبكسلات)؛ ويكشف تسرب إضاءة LCD وتوهج IPS في الظلام.',
  },
  'blue-screen': {
    en: '450–495nm short-wavelength blue emission; isolates blue LCD/OLED subpixels at RGB(0, 0, 255).',
    es: 'Longitud de onda azul 450–495 nm; aísla los subpíxeles azules en RGB(0, 0, 255).',
    fr: 'Longueur d’onde bleue 450–495 nm ; isole les sous-pixels bleus à RVB(0, 0, 255).',
    de: '450–495 nm Blaulicht-Wellenlänge; isoliert blaue Subpixel bei RGB(0, 0, 255).',
    pt: 'Comprimento de onda azul 450–495 nm; isola subpixels azuis em RGB(0, 0, 255).',
    id: 'Panjang gelombang biru 450–495 nm; mengisolasi subpiksel biru pada RGB(0, 0, 255).',
    it: 'Lunghezza d’onda blu 450–495 nm; isola i subpixel blu a RGB(0, 0, 255).',
    nl: '450–495 nm blauwe golflengte; isoleert blauwe subpixels op RGB(0, 0, 255).',
    pl: 'Długość fali 450–495 nm; izoluje niebieskie subpiksele przy RGB(0, 0, 255).',
    tr: '450–495 nm mavi dalga boyu; RGB(0, 0, 255) değerinde mavi alt pikselleri yalıtır.',
    ja: '波長450〜495nmの純青表示。RGB(0, 0, 255)で青色サブピクセルのみを単独点灯。',
    ko: '450~495nm 청색 파장대; RGB(0, 0, 255)로 파란색 서브픽셀만 단독 구동합니다.',
    ru: 'Коротковолновое синее излучение 450–495 нм; изолирует синие субпиксели при RGB(0, 0, 255).',
    ar: 'طول موجي أزرق 450–495 نانومتر؛ يعزل البكسلات الفرعية الزرقاء بدقة RGB(0, 0, 255).',
  },
  'green-screen': {
    en: '520–560nm chroma green; leverages 2× Bayer green sensor resolution at RGB(0, 255, 0).',
    es: 'Verde croma 520–560 nm; aprovecha doble resolución verde del sensor Bayer en RGB(0, 255, 0).',
    fr: 'Vert chroma 520–560 nm ; exploite la double densité verte du capteur Bayer à RVB(0, 255, 0).',
    de: '520–560 nm Chroma-Grün; nutzt doppelte grüne Bayer-Sensordichte bei RGB(0, 255, 0).',
    pt: 'Verde chroma 520–560 nm; aproveita o dobro de resolução verde do sensor Bayer em RGB(0, 255, 0).',
    id: 'Hijau chroma 520–560 nm; memanfaatkan resolusi hijau 2× sensor Bayer pada RGB(0, 255, 0).',
    it: 'Verde chroma 520–560 nm; sfrutta la doppia risoluzione verde del sensore Bayer a RGB(0, 255, 0).',
    nl: '520–560 nm chroma-groen; benut 2× groene Bayer-sensorresolutie op RGB(0, 255, 0).',
    pl: 'Zieleń chroma 520–560 nm; wykorzystuje podwójną gęstość zieloną matrycy Bayera przy RGB(0, 255, 0).',
    tr: '520–560 nm chroma yeşili; RGB(0, 255, 0) ile Bayer sensördeki 2× yeşil çözünürlükten yararlanır.',
    ja: '520〜560nmのクロマキー緑。ベイヤー配列で最も解像度が高い緑チャネルRGB(0, 255, 0)を活用。',
    ko: '520~560nm 크로마키 그린; 베이어 센서의 2배 녹색 화소 밀도 RGB(0, 255, 0)를 활용합니다.',
    ru: 'Хромакей-зеленый 520–560 нм; использует двойную плотность зеленых фотоячеек Bayer при RGB(0, 255, 0).',
    ar: 'أخضر كروما 520–560 نانومتر؛ يستفيد من ضعف دقة مستشعر باير الخضراء عند RGB(0, 255, 0).',
  },
  'red-screen': {
    en: '630–660nm deep red; sits outside rod rhodopsin sensitivity to preserve scotopic night vision.',
    es: 'Rojo profundo 630–660 nm; fuera del pico de absorción de rodopsina para conservar visión nocturna.',
    fr: 'Rouge profond 630–660 nm ; hors du pic de la rhodopsine pour préserver la vision nocturne.',
    de: '630–660 nm Tiefrot; außerhalb der Rhodopsin-Empfindlichkeit zum Schutz der Nachtsicht.',
    pt: 'Vermelho profundo 630–660 nm; fora do pico da rodopsina para preservar a visão noturna.',
    id: 'Merah pekat 630–660 nm; di luar puncak serapan rodopsin untuk menjaga penglihatan malam.',
    it: 'Rosso profondo 630–660 nm; fuori dal picco della rodopsina per proteggere la visione notturna.',
    nl: '630–660 nm dieprood; buiten rodopsine-gevoeligheid om nachtzicht te behouden.',
    pl: 'Głęboka czerwień 630–660 nm; poza szczytem czułości rodopsyny dla ochrony widzenia nocnego.',
    tr: '630–660 nm derin kırmızı; gece görüşünü korumak için rodopsin duyarlılık sınırının dışındadır.',
    ja: '630〜660nmの深赤色。桿体細胞のロドプシン吸収帯を避け、暗順応（夜間視力）を保護。',
    ko: '630~660nm 심적색 파장; 간상세포 로돕신 흡수를 피해 야간 암순응 시력을 보호합니다.',
    ru: 'Глубокий красный 630–660 нм; лежит вне пика чувствительности родопсина, сохраняя ночное зрение.',
    ar: 'أحمر عميق 630–660 نانومتر؛ يقع خارج ذروة امتصاص الرودوبسين للحفاظ على الرؤية الليلية.',
  },
  'yellow-screen': {
    en: '570–590nm spectral equivalent (R+G at 100%, B=0); high photopic contrast with zero blue channel output.',
    es: 'Equivalente espectral 570–590 nm (R+G al 100%, B=0); alto contraste sin emisión del canal azul.',
    fr: 'Équivalent 570–590 nm (R+V à 100%, B=0) ; contraste élevé sans aucune émission bleue.',
    de: '570–590 nm Spektraläquivalent (R+G 100%, B=0); hoher Kontrast ohne Blaulichtanteil.',
    pt: 'Equivalente 570–590 nm (R+G a 100%, B=0); alto contraste sem emissão do canal azul.',
    id: 'Setara spektral 570–590 nm (R+G 100%, B=0); kontras tinggi tanpa cahaya saluran biru.',
    it: 'Equivalente 570–590 nm (R+G 100%, B=0); elevato contrasto senza emissione blu.',
    nl: '570–590 nm equivalent (R+G 100%, B=0); hoog contrast zonder blauw kanaal.',
    pl: 'Odpowiednik 570–590 nm (R+G 100%, B=0); wysoki kontrast bez emisji niebieskiej.',
    tr: '570–590 nm karşılığı (R+G %100, B=0); mavi kanal çıkışı olmadan yüksek görünürlük.',
    ja: '570〜590nm相当（R+G 100%、B=0）。青チャネル発光ゼロで視認性の高い暖色表示。',
    ko: '570~590nm 상당(R+G 100%, B=0); 청색광 출력 없이 높은 시인성을 제공합니다.',
    ru: 'Спектральный эквивалент 570–590 нм (R+G 100%, B=0); высокая яркость при нулевом синем канале.',
    ar: 'مكافئ طيفي 570–590 نانومتر (أحمر+أخضر 100%، أزرق=0)؛ تباين عالٍ بدون إشعاع أزرق.',
  },
  'orange-screen': {
    en: '~2200K warm amber spectrum (RGB 255, 165, 0; B=0); circadian-friendly evening bias lighting.',
    es: 'Espectro ámbar ~2200K (RGB 255, 165, 0; B=0); luz nocturna amigable con el ritmo circadiano.',
    fr: 'Spectre ambre ~2200K (RVB 255, 165, 0 ; B=0) ; éclairage d’ambiance doux pour le soir.',
    de: '~2200K warmes Bernsteinspektrum (RGB 255, 165, 0; B=0); zirkadianfreundliches Abendlicht.',
    pt: 'Espectro âmbar ~2200K (RGB 255, 165, 0; B=0); luz noturna amigável ao ciclo circadiano.',
    id: 'Spektrum amber hangat ~2200K (RGB 255, 165, 0; B=0); ramah ritme sirkadian malam.',
    it: 'Spettro ambra ~2200K (RGB 255, 165, 0; B=0); luce serale amica del ritmo circadiano.',
    nl: '~2200K warm amberspectrum (RGB 255, 165, 0; B=0); slaapvriendelijke avondverlichting.',
    pl: 'Ciepłe spektrum bursztynowe ~2200K (RGB 255, 165, 0; B=0); wieczorne światło przyjazne dla snu.',
    tr: '~2200K sıcak kehribar spektrumu (RGB 255, 165, 0; B=0); akşam sirkadiyen ritmine uyumlu.',
    ja: '約2200Kの暖色アンバー光（RGB 255, 165, 0、B=0）。夜間の体内時計に優しい間接光。',
    ko: '약 2200K 따뜻한 호박색 스펙트럼(RGB 255, 165, 0, B=0); 수면 리듬 친화적 야간 조명.',
    ru: 'Теплый янтарный спектр ~2200K (RGB 255, 165, 0; B=0); щадящая вечерняя подсветка.',
    ar: 'طيف كهرماني دافئ ~2200K بقيم (RGB 255, 165, 0؛ أزرق=0)؛ إضاءة مسائية مريحة للإيقاع الحيوي.',
  },
  'pink-screen': {
    en: 'Soft pastel rose (RGB 255, 192, 203); flatters skin undertones on webcam and beauty portrait setups.',
    es: 'Rosa pastel suave (RGB 255, 192, 203); favorece los tonos de piel en cámara web y retratos.',
    fr: 'Rose pastel doux (RVB 255, 192, 203) ; valorise les carnations sur webcam et portraits.',
    de: 'Sanftes Pastellrosa (RGB 255, 192, 203); schmeichelt Hauttönen vor Webcam und Porträtkamera.',
    pt: 'Rosa pastel suave (RGB 255, 192, 203); valoriza tons de pele em chamadas de vídeo e retratos.',
    id: 'Merah muda pastel lembut (RGB 255, 192, 203); menonjolkan rona kulit di webcam dan potret.',
    it: 'Rosa pastello morbido (RGB 255, 192, 203); valorizza l’incarnato in webcam e ritratti.',
    nl: 'Zacht pastelroze (RGB 255, 192, 203); flatteert huidtinten bij webcams en portretten.',
    pl: 'Miękki pastelowy róż (RGB 255, 192, 203); korzystnie oświetla cerę przed kamerą.',
    tr: 'Yumuşak pastel pembe (RGB 255, 192, 203); web kamerası ve portrelerde cilt tonlarını canlandırır.',
    ja: '柔らかいパステルピンク（RGB 255, 192, 203）。Webカメラやポートレートで肌色を自然に補正。',
    ko: '부드러운 파스텔 핑크(RGB 255, 192, 203); 웹캠 및 인물 촬영 시 피부 톤을 화사하게 보정합니다.',
    ru: 'Мягкий пастельный розовый (RGB 255, 192, 203); выравнивает оттенок кожи в веб-камерах.',
    ar: 'وردي باستيل ناعم (RGB 255, 192, 203)؛ يُبرز نعومة لون البشرة في مكالمات الفيديو وصور البورتريه.',
  },
  'purple-screen': {
    en: 'Balanced R+B emission with Green=0 (RGB 128, 0, 128); instantly exposes stuck green subpixels.',
    es: 'Emisión R+B equilibrada con Verde=0 (RGB 128, 0, 128); delata al instante subpíxeles verdes atascados.',
    fr: 'Émission R+B équilibrée avec Vert=0 (RVB 128, 0, 128) ; détecte aussitôt les sous-pixels verts figés.',
    de: 'Ausgewogene R+B-Emission bei Grün=0 (RGB 128, 0, 128); deckt hängende grüne Subpixel sofort auf.',
    pt: 'Emissão R+B equilibrada com Verde=0 (RGB 128, 0, 128); revela subpixels verdes travados.',
    id: 'Emisi R+B seimbang dengan Hijau=0 (RGB 128, 0, 128); langsung menampakkan subpiksel hijau macet.',
    it: 'Emissione R+B bilanciata con Verde=0 (RGB 128, 0, 128); evidenzia subpixel verdi bloccati.',
    nl: 'Gebalanceerde R+B-emissie met Groen=0 (RGB 128, 0, 128); toont vastzittende groene pixels direct.',
    pl: 'Zbalansowana emisja R+B przy Zielonym=0 (RGB 128, 0, 128); natychmiast wykrywa zablokowane zielone subpiksele.',
    tr: 'Yeşil=0 ile dengeli R+B çıkışı (RGB 128, 0, 128); takılı kalan yeşil alt pikselleri anında ortaya çıkarır.',
    ja: 'G=0でR+B均等発光（RGB 128, 0, 128）。緑色の輝点ドット抜けを即座に判別可能。',
    ko: 'G=0, R+B 균형 발광(RGB 128, 0, 128); 녹색 멈춘 서브픽셀을 즉시 식별합니다.',
    ru: 'Сбалансированное R+B излучение при G=0 (RGB 128, 0, 128); мгновенно выявляет застрявшие зеленые субпиксели.',
    ar: 'انبعاث متوازن للأحمر والأزرق مع إيقاف الأخضر (RGB 128, 0, 128)؛ يكشف البكسلات الخضراء العالقة فوراً.',
  },
  'grey-screen': {
    en: 'Perceptual 18% sRGB middle grey (RGB 128, 128, 128); exposes DSE banding, LCD clouding & custom white balance shifts.',
    es: 'Gris medio sRGB al 18% (RGB 128, 128, 128); revela efecto DSE, clouding y balance de blancos.',
    fr: 'Gris neutre 18% sRGB (RVB 128, 128, 128) ; expose le DSE, le clouding et régle la balance des blancs.',
    de: '18-%-sRGB-Mittelgrau (RGB 128, 128, 128); entlarvt DSE-Banding, Clouding und Weißabgleichs-Fehler.',
    pt: 'Cinza médio sRGB 18% (RGB 128, 128, 128); expõe efeito DSE, clouding e calibra balanço de branco.',
    id: 'Abu-abu tengah sRGB 18% (RGB 128, 128, 128); mengungkap banding DSE, clouding LCD & white balance.',
    it: 'Grigio medio sRGB 18% (RGB 128, 128, 128); rivela DSE, clouding e bilanciamento del bianco.',
    nl: '18% sRGB middengrijs (RGB 128, 128, 128); legt DSE-strepen, clouding en witbalansafwijkingen bloot.',
    pl: 'Średnia szarość sRGB 18% (RGB 128, 128, 128); ujawnia efekt DSE, clouding i kalibruje balans bieli.',
    tr: '%18 sRGB orta gri (RGB 128, 128, 128); DSE şeritlerini, bulutlanmayı ve beyaz dengesini ortaya çıkarır.',
    ja: 'sRGB中間グレー（RGB 128, 128, 128 / 18%反射相当）。DSEムラや縦縞、カメラのホワイトバランス基準に最適。',
    ko: 'sRGB 18% 중간 회색(RGB 128, 128, 128); DSE 얼룩, OLED 세로 줄무늬 및 화이트밸런스 기준용입니다.',
    ru: 'Нейтральный 18% sRGB серый (RGB 128, 128, 128); выявляет DSE, бандинг OLED и калибрует баланс белого.',
    ar: 'رمادي متوسط sRGB بنسبة 18% (RGB 128, 128, 128)؛ يكشف تشوهات التجانس DSE وتضبط توازن اللون الأبيض.',
  },
};
