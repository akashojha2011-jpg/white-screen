import type { LanguageCode } from './config';

export interface PageSlugMapping {
  id: string; // Internal canonical ID
  type: 'home' | 'hub' | 'color' | 'tool' | 'wallpaper' | 'theme' | 'guide' | 'legal';
  slugs: Record<LanguageCode, string>;
}

export const SLUG_REGISTRY: PageSlugMapping[] = [
  {
    "id": "home",
    "type": "home",
    "slugs": {
      "en": "",
      "es": "",
      "fr": "",
      "de": "",
      "pt": "",
      "id": "",
      "it": "",
      "nl": "",
      "pl": "",
      "tr": "",
      "ja": "",
      "ko": "",
      "ru": "",
      "ar": ""
    }
  },
  {
    "id": "colors",
    "type": "hub",
    "slugs": {
      "en": "colors",
      "es": "colores",
      "fr": "couleurs",
      "de": "farben",
      "pt": "cores",
      "id": "warna",
      "it": "colori",
      "nl": "kleuren",
      "pl": "kolory",
      "tr": "renkler",
      "ja": "iro",
      "ko": "saek",
      "ru": "cveta",
      "ar": "alwan"
    }
  },
  {
    "id": "tools",
    "type": "hub",
    "slugs": {
      "en": "tools",
      "es": "herramientas",
      "fr": "outils",
      "de": "werkzeuge",
      "pt": "ferramentas",
      "id": "alat",
      "it": "strumenti",
      "nl": "hulpmiddelen",
      "pl": "narzedzia",
      "tr": "araclar",
      "ja": "tsuru",
      "ko": "dogu",
      "ru": "instrumenty",
      "ar": "adawat"
    }
  },
  {
    "id": "wallpapers",
    "type": "hub",
    "slugs": {
      "en": "wallpapers",
      "es": "fondos-de-pantalla",
      "fr": "fonds-decran",
      "de": "hintergruende",
      "pt": "papeis-de-parede",
      "id": "wallpaper",
      "it": "sfondi",
      "nl": "achtergronden",
      "pl": "tapety",
      "tr": "duvar-kagitlari",
      "ja": "kabegami",
      "ko": "baegyeonghwamyeon",
      "ru": "oboi",
      "ar": "khalfiyyat"
    }
  },
  {
    "id": "themes",
    "type": "hub",
    "slugs": {
      "en": "themes",
      "es": "temas",
      "fr": "themes",
      "de": "themen",
      "pt": "temas",
      "id": "tema",
      "it": "temi",
      "nl": "themas",
      "pl": "motywy",
      "tr": "temalar",
      "ja": "tema-haikei",
      "ko": "tema",
      "ru": "temy",
      "ar": "simat"
    }
  },
  {
    "id": "guides",
    "type": "hub",
    "slugs": {
      "en": "guides",
      "es": "guias",
      "fr": "guides",
      "de": "anleitungen",
      "pt": "guias",
      "id": "panduan",
      "it": "guide",
      "nl": "gidsen",
      "pl": "poradniki",
      "tr": "rehberler",
      "ja": "gaido",
      "ko": "gaideu",
      "ru": "rukovodstva",
      "ar": "adillah"
    }
  },
  {
    "id": "black-screen",
    "type": "color",
    "slugs": {
      "en": "black-screen",
      "es": "pantalla-negra",
      "fr": "ecran-noir",
      "de": "schwarzer-bildschirm",
      "pt": "tela-preta",
      "id": "layar-hitam",
      "it": "schermo-nero",
      "nl": "zwart-scherm",
      "pl": "czarny-ekran",
      "tr": "siyah-ekran",
      "ja": "kuroi-gamen",
      "ko": "geom-eun-hwamyeon",
      "ru": "chernyj-ekran",
      "ar": "shasha-sawda"
    }
  },
  {
    "id": "blue-screen",
    "type": "color",
    "slugs": {
      "en": "blue-screen",
      "es": "pantalla-azul",
      "fr": "ecran-bleu",
      "de": "blauer-bildschirm",
      "pt": "tela-azul",
      "id": "layar-biru",
      "it": "schermo-blu",
      "nl": "blauw-scherm",
      "pl": "niebieski-ekran",
      "tr": "mavi-ekran",
      "ja": "aoi-gamen",
      "ko": "paran-hwamyeon",
      "ru": "sinij-ekran",
      "ar": "shasha-zarqa"
    }
  },
  {
    "id": "green-screen",
    "type": "color",
    "slugs": {
      "en": "green-screen",
      "es": "pantalla-verde",
      "fr": "ecran-vert",
      "de": "gruener-bildschirm",
      "pt": "tela-verde",
      "id": "layar-hijau",
      "it": "schermo-verde",
      "nl": "groen-scherm",
      "pl": "zielony-ekran",
      "tr": "yesil-ekran",
      "ja": "midori-no-gamen",
      "ko": "chorok-hwamyeon",
      "ru": "zelenyj-ekran",
      "ar": "shasha-khadra"
    }
  },
  {
    "id": "red-screen",
    "type": "color",
    "slugs": {
      "en": "red-screen",
      "es": "pantalla-roja",
      "fr": "ecran-rouge",
      "de": "roter-bildschirm",
      "pt": "tela-vermelha",
      "id": "layar-merah",
      "it": "schermo-rosso",
      "nl": "rood-scherm",
      "pl": "czerwony-ekran",
      "tr": "kirmizi-ekran",
      "ja": "akai-gamen",
      "ko": "ppalgan-hwamyeon",
      "ru": "krasnyj-ekran",
      "ar": "shasha-hamra"
    }
  },
  {
    "id": "yellow-screen",
    "type": "color",
    "slugs": {
      "en": "yellow-screen",
      "es": "pantalla-amarilla",
      "fr": "ecran-jaune",
      "de": "gelber-bildschirm",
      "pt": "tela-amarela",
      "id": "layar-kuning",
      "it": "schermo-giallo",
      "nl": "geel-scherm",
      "pl": "zolty-ekran",
      "tr": "sari-ekran",
      "ja": "kiiroi-gamen",
      "ko": "noran-hwamyeon",
      "ru": "zheltyj-ekran",
      "ar": "shasha-safra"
    }
  },
  {
    "id": "orange-screen",
    "type": "color",
    "slugs": {
      "en": "orange-screen",
      "es": "pantalla-naranja",
      "fr": "ecran-orange",
      "de": "oranger-bildschirm",
      "pt": "tela-laranja",
      "id": "layar-oranye",
      "it": "schermo-arancione",
      "nl": "oranje-scherm",
      "pl": "pomaranczowy-ekran",
      "tr": "turuncu-ekran",
      "ja": "orenji-gamen",
      "ko": "juhwang-hwamyeon",
      "ru": "oranzhevyj-ekran",
      "ar": "shasha-burtuqaliyya"
    }
  },
  {
    "id": "pink-screen",
    "type": "color",
    "slugs": {
      "en": "pink-screen",
      "es": "pantalla-rosa",
      "fr": "ecran-rose",
      "de": "rosa-bildschirm",
      "pt": "tela-rosa",
      "id": "layar-merah-muda",
      "it": "schermo-rosa",
      "nl": "roze-scherm",
      "pl": "rozowy-ekran",
      "tr": "pembe-ekran",
      "ja": "pinku-gamen",
      "ko": "pingkeu-hwamyeon",
      "ru": "rozovyj-ekran",
      "ar": "shasha-wardiyya"
    }
  },
  {
    "id": "purple-screen",
    "type": "color",
    "slugs": {
      "en": "purple-screen",
      "es": "pantalla-morada",
      "fr": "ecran-violet",
      "de": "lila-bildschirm",
      "pt": "tela-roxa",
      "id": "layar-ungu",
      "it": "schermo-viola",
      "nl": "paars-scherm",
      "pl": "fioletowy-ekran",
      "tr": "mor-ekran",
      "ja": "murasaki-gamen",
      "ko": "bora-hwamyeon",
      "ru": "fioletovyj-ekran",
      "ar": "shasha-banafsajiyya"
    }
  },
  {
    "id": "grey-screen",
    "type": "color",
    "slugs": {
      "en": "grey-screen",
      "es": "pantalla-gris",
      "fr": "ecran-gris",
      "de": "grauer-bildschirm",
      "pt": "tela-cinza",
      "id": "layar-abu-abu",
      "it": "schermo-grigio",
      "nl": "grijs-scherm",
      "pl": "szary-ekran",
      "tr": "gri-ekran",
      "ja": "gure-gamen",
      "ko": "hoesack-hwamyeon",
      "ru": "seryj-ekran",
      "ar": "shasha-ramadiyya"
    }
  },
  {
    "id": "dead-pixel-test",
    "type": "tool",
    "slugs": {
      "en": "dead-pixel-test",
      "es": "prueba-pixeles-muertos",
      "fr": "test-pixel-mort",
      "de": "pixelfehler-test",
      "pt": "teste-pixels-mortos",
      "id": "tes-piksel-mati",
      "it": "test-pixel-bruciati",
      "nl": "dode-pixel-test",
      "pl": "test-martwych-pikseli",
      "tr": "olu-piksel-testi",
      "ja": "dot-nuke-test",
      "ko": "bullyang-hwaso-teseuteu",
      "ru": "test-bityh-pikselej",
      "ar": "fahs-al-biksilat-al-mayyita"
    }
  },
  {
    "id": "screen-cleaning",
    "type": "tool",
    "slugs": {
      "en": "screen-cleaning",
      "es": "limpiar-pantalla",
      "fr": "nettoyer-ecran",
      "de": "bildschirm-reinigen",
      "pt": "limpar-tela",
      "id": "membersihkan-layar",
      "it": "pulizia-schermo",
      "nl": "scherm-schoonmaken",
      "pl": "czyszczenie-ekranu",
      "tr": "ekran-temizleme",
      "ja": "gamen-souji",
      "ko": "hwamyeon-cheongso",
      "ru": "ochistka-ekrana",
      "ar": "tanzeef-al-shasha"
    }
  },
  {
    "id": "zoom-ring-light",
    "type": "tool",
    "slugs": {
      "en": "zoom-ring-light",
      "es": "luz-para-zoom",
      "fr": "eclairage-zoom",
      "de": "zoom-videobeleuchtung",
      "pt": "luz-para-zoom",
      "id": "lampu-video-zoom",
      "it": "luce-ring-light-zoom",
      "nl": "zoom-ringlamp-scherm",
      "pl": "swiatlo-do-zoom-ring-light",
      "tr": "zoom-halka-isik-ekran",
      "ja": "zoom-raito-gamen",
      "ko": "zoom-jogmyeong-hwamyeon",
      "ru": "podsvetka-dlya-zoom",
      "ar": "idaat-zoom-al-halaqiyya"
    }
  },
  {
    "id": "screen-flicker-test",
    "type": "tool",
    "slugs": {
      "en": "screen-flicker-test",
      "es": "prueba-parpadeo-pantalla",
      "fr": "test-scintillement-ecran",
      "de": "bildschirm-flimmer-test",
      "pt": "teste-cintilacao-tela",
      "id": "tes-layar-berkedip",
      "it": "test-sfarfallio-schermo",
      "nl": "schermflikkering-test",
      "pl": "test-migotania-ekranu",
      "tr": "ekran-titreme-testi",
      "ja": "gamen-chiratsuki-test",
      "ko": "hwamyeon-kkambag-im-teseuteu",
      "ru": "test-mersaniya-ekrana",
      "ar": "fahs-wamiyad-al-shasha"
    }
  },
  {
    "id": "backlight-bleed-test",
    "type": "tool",
    "slugs": {
      "en": "backlight-bleed-test",
      "es": "prueba-fuga-de-luz",
      "fr": "test-fuite-de-lumiere",
      "de": "backlight-bleed-test",
      "pt": "teste-vazamento-luz",
      "id": "tes-kebocoran-cahaya",
      "it": "test-fuga-di-luce",
      "nl": "backlight-bleed-test",
      "pl": "test-ulotu-podswietlenia",
      "tr": "isik-sizmasi-testi",
      "ja": "bakku-raito-more-test",
      "ko": "bissaem-teseuteu",
      "ru": "test-zasvetov-ekrana",
      "ar": "fahs-tasarrub-al-idaa"
    }
  },
  {
    "id": "oled-burn-in-test",
    "type": "tool",
    "slugs": {
      "en": "oled-burn-in-test",
      "es": "prueba-burn-in-oled",
      "fr": "test-marquage-oled",
      "de": "oled-einbrenn-test",
      "pt": "teste-burn-in-oled",
      "id": "tes-burn-in-oled",
      "it": "test-burn-in-oled",
      "nl": "oled-inbrand-test",
      "pl": "test-wypalenia-oled",
      "tr": "oled-yanmasi-testi",
      "ja": "oled-yaki-tsuki-test",
      "ko": "oled-beonin-teseuteu",
      "ru": "test-vygoraniya-oled",
      "ar": "fahs-ihtiraq-oled"
    }
  },
  {
    "id": "monitor-uniformity-test",
    "type": "tool",
    "slugs": {
      "en": "monitor-uniformity-test",
      "es": "prueba-uniformidad-monitor",
      "fr": "test-uniformite-moniteur",
      "de": "monitor-homogenitaet-test",
      "pt": "teste-uniformidade-monitor",
      "id": "tes-keseragaman-monitor",
      "it": "test-uniformita-monitor",
      "nl": "monitor-uniformiteit-test",
      "pl": "test-jednolitosci-monitora",
      "tr": "monitor-homojenlik-testi",
      "ja": "monita-kintousei-test",
      "ko": "moniteo-gyun-il-do-teseuteu",
      "ru": "test-ravnomernosti-monitora",
      "ar": "fahs-tajānus-al-shasha"
    }
  },
  {
    "id": "tracing-lightbox",
    "type": "tool",
    "slugs": {
      "en": "tracing-lightbox",
      "es": "mesa-de-luz-para-dibujo",
      "fr": "table-lumineuse-dessin",
      "de": "zeichen-leuchttisch",
      "pt": "mesa-de-luz-desenho",
      "id": "meja-sinar-menjiplak",
      "it": "tavolo-luminoso-disegno",
      "nl": "lichtbak-tekenen-scherm",
      "pl": "podswietlana-deska-do-kalkowania",
      "tr": "cizim-isikli-kutu-ekran",
      "ja": "toresu-dai-raito-bokkusu",
      "ko": "teuriseu-laiteubakseu",
      "ru": "ekran-dlya-pererisovki-lajtboks",
      "ar": "sandouq-idaa-al-rasm"
    }
  },
  {
    "id": "photography-backdrop",
    "type": "tool",
    "slugs": {
      "en": "photography-backdrop",
      "es": "fondo-para-fotografia",
      "fr": "fond-de-photographie",
      "de": "fotografie-hintergrund",
      "pt": "fundo-para-fotografia",
      "id": "latar-belakang-fotografi",
      "it": "sfondo-fotografico-schermo",
      "nl": "fotografie-achtergrond-scherm",
      "pl": "tlo-fotograficzne-ekran",
      "tr": "fotograf-arka-plani-ekran",
      "ja": "shashin-haikei-gamen",
      "ko": "sajin-chwal-yeong-bae-gyeong-hwamyeon",
      "ru": "fon-dlya-predmetnoj-semki",
      "ar": "khalfiyyat-tasweer-al-muntajat"
    }
  },
  {
    "id": "color-picker-fullscreen",
    "type": "tool",
    "slugs": {
      "en": "color-picker-fullscreen",
      "es": "selector-color-pantalla-completa",
      "fr": "selecteur-couleur-plein-ecran",
      "de": "vollbild-farbwaehler",
      "pt": "seletor-cor-tela-cheia",
      "id": "pemilih-warna-layar-penuh",
      "it": "selettore-colore-schermo-intero",
      "nl": "kleurkiezer-volledig-scherm",
      "pl": "pelnoekranowy-wybor-koloru",
      "tr": "tam-ekran-renk-secici",
      "ja": "zen-gamen-kara-pikka",
      "ko": "jeonche-hwamyeon-saeksang-seontaekgi",
      "ru": "polnoekrannyj-vybor-cveta",
      "ar": "adāt-ikhtiyar-al-lawn-bi-kamil-al-shasha"
    }
  },
  {
    "id": "fullscreen-rgb-cycle",
    "type": "tool",
    "slugs": {
      "en": "fullscreen-rgb-cycle",
      "es": "ciclo-rgb-pantalla-completa",
      "fr": "cycle-rgb-plein-ecran",
      "de": "vollbild-rgb-zyklus",
      "pt": "ciclo-rgb-tela-cheia",
      "id": "siklus-rgb-layar-penuh",
      "it": "ciclo-colori-rgb-schermo",
      "nl": "volledig-scherm-rgb-cyclus",
      "pl": "cykl-kolorow-rgb-pelny-ekran",
      "tr": "tam-ekran-rgb-renk-dongusu",
      "ja": "zen-gamen-rgb-saikuru",
      "ko": "jeonche-hwamyeon-rgb-sunhwan",
      "ru": "rgb-cikl-pikselej-na-ves-ekran",
      "ar": "dawrat-rgb-li-fahs-al-biksilat"
    }
  },
  {
    "id": "screen-timer",
    "type": "tool",
    "slugs": {
      "en": "screen-timer",
      "es": "temporizador-pantalla",
      "fr": "minuteur-ecran",
      "de": "bildschirm-timer",
      "pt": "temporizador-tela",
      "id": "penghitung-waktu-layar",
      "it": "timer-schermo",
      "nl": "scherm-timer",
      "pl": "timer-ekranu",
      "tr": "ekran-zamanlayici",
      "ja": "gamen-taima",
      "ko": "hwamyeon-taimeor",
      "ru": "tajmer-na-ves-ekran",
      "ar": "muwaqqit-al-shasha-al-kamila"
    }
  },
  {
    "id": "white-wallpaper",
    "type": "wallpaper",
    "slugs": {
      "en": "white-wallpaper",
      "es": "fondo-blanco",
      "fr": "fond-ecran-blanc",
      "de": "weisses-hintergrundbild",
      "pt": "papel-de-parede-branco",
      "id": "wallpaper-putih",
      "it": "sfondo-bianco",
      "nl": "witte-achtergrond",
      "pl": "biale-tlo",
      "tr": "beyaz-duvar-kagidi",
      "ja": "shiroi-kabegami",
      "ko": "hayan-bae-gyeong-hwamyeon",
      "ru": "belye-oboi",
      "ar": "khalfiyyat-bayda"
    }
  },
  {
    "id": "black-wallpaper",
    "type": "wallpaper",
    "slugs": {
      "en": "black-wallpaper",
      "es": "fondo-negro",
      "fr": "fond-ecran-noir",
      "de": "schwarzes-hintergrundbild",
      "pt": "papel-de-parede-preto",
      "id": "wallpaper-hitam",
      "it": "sfondo-nero",
      "nl": "zwarte-achtergrond",
      "pl": "czarne-tlo",
      "tr": "siyah-duvar-kagidi",
      "ja": "kuroi-kabegami",
      "ko": "geom-eun-bae-gyeong-hwamyeon",
      "ru": "chernye-oboi",
      "ar": "khalfiyyat-sawda"
    }
  },
  {
    "id": "blue-wallpaper",
    "type": "wallpaper",
    "slugs": {
      "en": "blue-wallpaper",
      "es": "fondo-azul",
      "fr": "fond-ecran-bleu",
      "de": "blaues-hintergrundbild",
      "pt": "papel-de-parede-azul",
      "id": "wallpaper-biru",
      "it": "sfondo-blu",
      "nl": "blauwe-achtergrond",
      "pl": "niebieskie-tlo",
      "tr": "mavi-duvar-kagidi",
      "ja": "aoi-kabegami",
      "ko": "paran-bae-gyeong-hwamyeon",
      "ru": "sinie-oboi",
      "ar": "khalfiyyat-zarqa"
    }
  },
  {
    "id": "green-wallpaper",
    "type": "wallpaper",
    "slugs": {
      "en": "green-wallpaper",
      "es": "fondo-verde",
      "fr": "fond-ecran-vert",
      "de": "gruenes-hintergrundbild",
      "pt": "papel-de-parede-verde",
      "id": "wallpaper-hijau",
      "it": "sfondo-verde",
      "nl": "groene-achtergrond",
      "pl": "zielone-tlo",
      "tr": "yesil-duvar-kagidi",
      "ja": "midori-no-kabegami",
      "ko": "chorok-bae-gyeong-hwamyeon",
      "ru": "zelenye-oboi",
      "ar": "khalfiyyat-khadra"
    }
  },
  {
    "id": "red-wallpaper",
    "type": "wallpaper",
    "slugs": {
      "en": "red-wallpaper",
      "es": "fondo-rojo",
      "fr": "fond-ecran-rouge",
      "de": "rotes-hintergrundbild",
      "pt": "papel-de-parede-vermelho",
      "id": "wallpaper-merah",
      "it": "sfondo-rosso",
      "nl": "rode-achtergrond",
      "pl": "czerwone-tlo",
      "tr": "kirmizi-duvar-kagidi",
      "ja": "akai-kabegami",
      "ko": "ppalgan-bae-gyeong-hwamyeon",
      "ru": "krasnye-oboi",
      "ar": "khalfiyyat-hamra"
    }
  },
  {
    "id": "sky-background",
    "type": "theme",
    "slugs": {
      "en": "sky-background",
      "es": "fondo-cielo",
      "fr": "fond-ecran-ciel",
      "de": "himmel-hintergrund",
      "pt": "fundo-ceu",
      "id": "latar-belakang-langit",
      "it": "sfondo-cielo",
      "nl": "lucht-achtergrond",
      "pl": "tlo-niebo",
      "tr": "gokyuzu-arka-plan",
      "ja": "sora-haikei",
      "ko": "haneul-bae-gyeong",
      "ru": "fon-nebo",
      "ar": "khalfiyyat-sama"
    }
  },
  {
    "id": "gradient-background",
    "type": "theme",
    "slugs": {
      "en": "gradient-background",
      "es": "fondo-degradado",
      "fr": "fond-degrade",
      "de": "farbverlauf-hintergrund",
      "pt": "fundo-degrade",
      "id": "latar-belakang-gradasi",
      "it": "sfondo-sfumato",
      "nl": "verloop-achtergrond",
      "pl": "tlo-gradient",
      "tr": "gradyan-arka-plan",
      "ja": "guradeshon-haikei",
      "ko": "geuradae-isyeon-bae-gyeong",
      "ru": "fon-gradient",
      "ar": "khalfiyyat-tadarruj"
    }
  },
  {
    "id": "space-background",
    "type": "theme",
    "slugs": {
      "en": "space-background",
      "es": "fondo-espacial",
      "fr": "fond-espace",
      "de": "weltraum-hintergrund",
      "pt": "fundo-espaco",
      "id": "latar-belakang-luar-angkasa",
      "it": "sfondo-spazio",
      "nl": "ruimte-achtergrond",
      "pl": "tlo-kosmos",
      "tr": "uzay-arka-plan",
      "ja": "uchuu-haikei",
      "ko": "uju-bae-gyeong",
      "ru": "fon-kosmos",
      "ar": "khalfiyyat-fada"
    }
  },
  {
    "id": "paper-background",
    "type": "theme",
    "slugs": {
      "en": "paper-background",
      "es": "fondo-papel",
      "fr": "fond-papier",
      "de": "papier-hintergrund",
      "pt": "fundo-papel",
      "id": "latar-belakang-kertas",
      "it": "sfondo-carta",
      "nl": "papier-achtergrond",
      "pl": "tlo-papier",
      "tr": "kagit-arka-plan",
      "ja": "kami-haikei",
      "ko": "jong-i-bae-gyeong",
      "ru": "fon-bumaga",
      "ar": "khalfiyyat-waraq"
    }
  },
  {
    "id": "sunset-background",
    "type": "theme",
    "slugs": {
      "en": "sunset-background",
      "es": "fondo-atardecer",
      "fr": "fond-coucher-soleil",
      "de": "sonnenuntergang-hintergrund",
      "pt": "fundo-por-do-sol",
      "id": "latar-belakang-matahari-terbenam",
      "it": "sfondo-tramonto",
      "nl": "zonsondergang-achtergrond",
      "pl": "tlo-zachod-slonca",
      "tr": "gun-batimi-arka-plan",
      "ja": "yuuyake-haikei",
      "ko": "noeul-bae-gyeong",
      "ru": "fon-zakat",
      "ar": "khalfiyyat-ghuroob"
    }
  },
  {
    "id": "how-to-clean-laptop-screen-safely",
    "type": "guide",
    "slugs": {
      "en": "how-to-clean-laptop-screen-safely",
      "es": "como-limpiar-pantalla-laptop-seguridad",
      "fr": "comment-nettoyer-ecran-ordinateur-securite",
      "de": "laptop-bildschirm-sicher-reinigen-anleitung",
      "pt": "como-limpar-tela-notebook-com-seguranca",
      "id": "cara-membersihkan-layar-laptop-dengan-aman",
      "it": "come-pulire-schermo-laptop-in-sicurezza",
      "nl": "laptop-scherm-veilig-schoonmaken",
      "pl": "jak-bezpiecznie-wyczyscic-ekran-laptopa",
      "tr": "laptop-ekrani-guvenle-nasil-temizlenir",
      "ja": "noto-pasokon-gamen-souji-houhou",
      "ko": "noteubuk-hwamyeon-anjeon-cheongso-beop",
      "ru": "kak-bezopasno-pochistit-ekran-noutbuka",
      "ar": "kayfa-tunazzif-shashat-al-hasoub-bi-aman"
    }
  },
  {
    "id": "how-to-check-dead-pixels-iphone-monitor",
    "type": "guide",
    "slugs": {
      "en": "how-to-check-dead-pixels-iphone-monitor",
      "es": "como-detectar-pixeles-muertos-pantalla",
      "fr": "comment-verifier-pixels-morts-ecran",
      "de": "pixelfehler-pruefen-monitor-smartphone",
      "pt": "como-verificar-pixels-mortos-monitor",
      "id": "cara-cek-piksel-mati-pada-layar",
      "it": "come-controllare-pixel-bruciati-iphone-monitor",
      "nl": "dode-pixels-controleren-iphone-monitor",
      "pl": "jak-sprawdzic-martwe-piksele-iphone-monitor",
      "tr": "iphone-ve-monitorde-olu-piksel-nasil-kontrol-edilir",
      "ja": "iphone-monita-dot-nuke-kakunin-houhou",
      "ko": "iphone-moniteo-bullyang-hwaso-hwagin-beop",
      "ru": "kak-proverit-bitye-pikseli-na-iphone-i-monitore",
      "ar": "kayfa-tafhas-al-biksilat-al-mayyita-iphone-wa-shasha"
    }
  },
  {
    "id": "can-white-screen-work-as-ring-light",
    "type": "guide",
    "slugs": {
      "en": "can-white-screen-work-as-ring-light",
      "es": "usar-pantalla-blanca-como-luz-de-relleno",
      "fr": "utiliser-ecran-blanc-comme-eclairage-zoom",
      "de": "weisser-bildschirm-als-videolicht-fuer-zoom",
      "pt": "usar-tela-branca-como-anel-de-luz",
      "id": "menggunakan-layar-putih-sebagai-lampu-video",
      "it": "schermo-bianco-come-luce-ring-light",
      "nl": "kan-wit-scherm-als-ringlamp-werken",
      "pl": "czy-bialy-ekran-moze-sluzyc-jako-lampa-ring",
      "tr": "beyaz-ekran-halka-isik-olarak-kullanilabilir-mi",
      "ja": "shiroi-gamen-ringu-raito-daiyou",
      "ko": "hayan-hwamyeon-ring-laiteu-daeche",
      "ru": "mozhet-li-belyj-ekran-zamenit-kolcevuyu-lampu",
      "ar": "hal-yumkin-li-al-shasha-al-bayda-an-takoon-idaat-zoom"
    }
  },
  {
    "id": "oled-burn-in-causes-fixes-test",
    "type": "guide",
    "slugs": {
      "en": "oled-burn-in-causes-fixes-test",
      "es": "causas-y-soluciones-burn-in-oled",
      "fr": "marquage-ecran-oled-causes-et-solutions",
      "de": "oled-burn-in-ursachen-und-test",
      "pt": "burn-in-oled-causas-e-como-testar",
      "id": "penyebab-burn-in-oled-dan-cara-tes",
      "it": "burn-in-oled-cause-soluzioni-test",
      "nl": "oled-inbranden-oorzaken-en-oplossingen",
      "pl": "wypalenie-oled-przyczyny-naprawa-test",
      "tr": "oled-ekran-yanmasi-nedenleri-cozumleri-ve-testi",
      "ja": "oled-yaki-tsuki-genin-taisaku-test",
      "ko": "oled-beonin-won-in-haegyeol-teseuteu",
      "ru": "vygoranie-oled-prichiny-profilaktika-i-test",
      "ar": "asbab-ihtiraq-oled-wa-kayfiyyat-al-fahs"
    }
  },
  {
    "id": "backlight-bleed-vs-ips-glow",
    "type": "guide",
    "slugs": {
      "en": "backlight-bleed-vs-ips-glow",
      "es": "fuga-de-luz-vs-ips-glow-diferencias",
      "fr": "fuite-de-lumiere-vs-ips-glow",
      "de": "backlight-bleed-vs-ips-glow-vergleich",
      "pt": "vazamento-de-luz-vs-ips-glow",
      "id": "perbedaan-backlight-bleed-dan-ips-glow",
      "it": "differenza-fuga-di-luce-e-ips-glow",
      "nl": "verschil-backlight-bleed-en-ips-glow",
      "pl": "ulot-podswietlenia-a-ips-glow-roznice",
      "tr": "isik-sizmasi-ve-ips-glow-farki",
      "ja": "bakku-raito-more-ips-guro-chigai",
      "ko": "bissaem-ips-geullou-chaijeom",
      "ru": "zasvety-matricy-i-ips-glow-v-chem-raznica",
      "ar": "al-farq-bayna-tasarrub-al-idaa-wa-ips-glow"
    }
  },
  {
    "id": "turn-laptop-tablet-into-tracing-lightbox",
    "type": "guide",
    "slugs": {
      "en": "turn-laptop-tablet-into-tracing-lightbox",
      "es": "convertir-pantalla-en-mesa-de-luz",
      "fr": "transformer-ecran-en-table-lumineuse",
      "de": "bildschirm-in-leuchttisch-verwandeln",
      "pt": "transformar-tela-em-mesa-de-luz",
      "id": "mengubah-layar-menjadi-meja-gambar-bercahaya",
      "it": "trasformare-schermo-in-tavolo-luminoso-disegno",
      "nl": "scherm-gebruiken-als-lichtbak-tekenen",
      "pl": "jak-zmienic-ekran-w-deske-do-kalkowania",
      "tr": "ekrani-cizim-isikli-kutusuna-donusturme",
      "ja": "pasokon-taburetto-toresu-dai-henkan",
      "ko": "noteubuk-taebeullit-laiteubakseu-byeonhwan",
      "ru": "kak-prevratit-ekran-v-kopirovalnyj-lajtboks",
      "ar": "tahweel-al-hasoub-ila-sandouq-idaa-li-al-shaff"
    }
  },
  {
    "id": "monitor-color-luminance-uniformity-test",
    "type": "guide",
    "slugs": {
      "en": "monitor-color-luminance-uniformity-test",
      "es": "guia-uniformidad-de-color-y-brillo",
      "fr": "guide-uniformite-couleur-luminance-moniteur",
      "de": "monitor-homogenitaet-und-farbtreue-anleitung",
      "pt": "guia-uniformidade-de-cor-do-monitor",
      "id": "panduan-keseragaman-warna-dan-kecerahan-layar",
      "it": "guida-uniformita-colore-e-luminanza-monitor",
      "nl": "gids-kleur-en-helderheidsuniformiteit-scherm",
      "pl": "test-jednolitosci-kolorow-i-jasnosci-monitora",
      "tr": "monitor-renk-ve-parlaklik-homojenlik-testi",
      "ja": "monita-shikido-kido-kintousei-test",
      "ko": "moniteo-saek-sang-hwi-do-gyun-il-do-teseuteu",
      "ru": "test-ravnomernosti-podsvetki-i-cveta-monitora",
      "ar": "fahs-tajanus-al-alwan-wa-al-idaa-li-al-shasha"
    }
  },
  {
    "id": "screen-flicker-pwm-eye-strain-test",
    "type": "guide",
    "slugs": {
      "en": "screen-flicker-pwm-eye-strain-test",
      "es": "parpadeo-pwm-fatiga-visual-guia",
      "fr": "scintillement-pwm-fatigue-oculaire",
      "de": "pwm-bildschirmflimmern-und-augenmuedigkeit",
      "pt": "cintilacao-pwm-e-fadiga-ocular",
      "id": "kedipan-layar-pwm-dan-kelelahan-mata",
      "it": "sfarfallio-schermo-pwm-affaticamento-visivo",
      "nl": "schermflikkering-pwm-en-oogvermoeidheid",
      "pl": "migotanie-ekranu-pwm-i-zmeczenie-oczu-test",
      "tr": "ekran-titremesi-pwm-ve-goz-yorgunlugu-testi",
      "ja": "gamen-chiratsuki-pwm-me-no-tsukare-test",
      "ko": "hwamyeon-kkambag-im-pwm-nun-pi-lo-teseuteu",
      "ru": "mercanie-ekrana-shim-i-ustalost-glaz-test",
      "ar": "wamiyad-al-shasha-pwm-wa-ijhad-al-ayn-fahs"
    }
  },
  {
    "id": "red-screen-night-vision-astronomy-guide",
    "type": "guide",
    "slugs": {
      "en": "red-screen-night-vision-astronomy-guide",
      "es": "pantalla-roja-vision-nocturna-astronomia",
      "fr": "lumiere-rouge-vision-nocturne-astronomie",
      "de": "rotes-licht-fuer-nachtsicht-und-astronomie",
      "pt": "luz-vermelha-para-visao-noturna-e-astronomia",
      "id": "cahaya-layar-merah-untuk-astronomi-dan-penglihatan-malam",
      "it": "luce-schermo-rosso-astronomia-visione-notturna",
      "nl": "rood-scherm-astronomie-nachtzicht",
      "pl": "czerwony-ekran-astronomia-widzenie-nocne",
      "tr": "kirmizi-ekran-gece-gorusu-ve-astronomi-rehberi",
      "ja": "akai-gamen-anji-junou-tenmon-gaido",
      "ko": "ppalgan-hwamyeon-yagan-si-ryeok-cheonmun-gaideu",
      "ru": "krasnyj-ekran-dlya-nochnogo-zreniya-i-astronomii",
      "ar": "al-shasha-al-hamra-li-al-ruya-al-layliyya-wa-ilm-al-falak"
    }
  },
  {
    "id": "green-screen-lighting-zoom-streaming",
    "type": "guide",
    "slugs": {
      "en": "green-screen-lighting-zoom-streaming",
      "es": "como-iluminar-pantalla-verde-croma",
      "fr": "eclairage-fond-vert-pour-streaming",
      "de": "greenscreen-beleuchtung-fuer-streaming-anleitung",
      "pt": "como-iluminar-tela-verde-para-streaming",
      "id": "cara-pencahayaan-green-screen-untuk-streaming",
      "it": "illuminazione-green-screen-streaming-zoom",
      "nl": "green-screen-verlichting-streaming-zoom",
      "pl": "oswietlenie-zielonego-ekranu-streaming-zoom",
      "tr": "green-screen-aydinlatmasi-yayin-ve-zoom",
      "ja": "gurin-sukurin-haikei-shoumei-zoom-haishin",
      "ko": "geurin-seukeurin-jomyeong-zoom-bangsong",
      "ru": "osveshchenie-hromakeya-dlya-strimov-i-zoom",
      "ar": "idaat-al-kroma-al-khadra-li-al-bith-wa-zoom"
    }
  },
  {
    "id": "black-screen-battery-savings-oled-amoled",
    "type": "guide",
    "slugs": {
      "en": "black-screen-battery-savings-oled-amoled",
      "es": "ahorro-bateria-pantalla-negra-oled",
      "fr": "economie-batterie-ecran-noir-oled",
      "de": "schwarzer-bildschirm-akku-sparen-oled",
      "pt": "economia-de-bateria-tela-preta-oled",
      "id": "hemat-baterai-layar-hitam-oled",
      "it": "risparmio-batteria-schermo-nero-oled",
      "nl": "batterij-besparen-zwart-scherm-oled",
      "pl": "oszczedzanie-baterii-czarny-ekran-oled",
      "tr": "siyah-ekran-ile-oled-pil-tasarrufu",
      "ja": "kuroi-gamen-oled-setsuden-batteri-setsuyaku",
      "ko": "geom-eun-hwamyeon-oled-baeteori-jeol-yak",
      "ru": "ekonomiya-batarei-s-chernym-ekranom-na-oled",
      "ar": "tawfeer-al-battariyya-ma-al-shasha-al-sawda-oled"
    }
  },
  {
    "id": "macro-product-photography-screen-lighting",
    "type": "guide",
    "slugs": {
      "en": "macro-product-photography-screen-lighting",
      "es": "fotografia-de-producto-con-luz-de-pantalla",
      "fr": "photographie-macro-eclairage-par-ecran",
      "de": "makrofotografie-mit-bildschirmbeleuchtung",
      "pt": "fotografia-de-produtos-com-luz-de-tela",
      "id": "fotografi-produk-dengan-pencahayaan-layar",
      "it": "fotografia-macro-prodotti-illuminazione-schermo",
      "nl": "productfotografie-met-schermverlichting",
      "pl": "fotografia-produktowa-makro-oswietlenie-z-ekranu",
      "tr": "ekran-isigiyla-makro-urun-fotografciligi",
      "ja": "makuro-shouhin-satsuei-gamen-shoumei",
      "ko": "maekeuro-sa-ang-pum-chwal-yeong-hwamyeon-jomyeong",
      "ru": "svet-ot-ekrana-dlya-makro-i-predmetnoj-semki",
      "ar": "idaat-al-shasha-li-tasweer-al-makro-wa-al-muntajat"
    }
  },
  {
    "id": "camera-white-balance-calibration-gray-screen",
    "type": "guide",
    "slugs": {
      "en": "camera-white-balance-calibration-gray-screen",
      "es": "calibrar-balance-de-blancos-pantalla-gris",
      "fr": "calibrer-balance-des-blancs-carte-grise",
      "de": "weissabgleich-kalibrieren-mit-grauem-bildschirm",
      "pt": "calibrar-balanco-de-branco-tela-cinza",
      "id": "kalibrasi-white-balance-kamera-layar-abu-abu",
      "it": "calibrazione-bilanciamento-bianco-fotocamera-schermo-grigio",
      "nl": "witbalans-kalibratie-camera-grijs-scherm",
      "pl": "kalibracja-balansu-bieli-aparatu-szary-ekran",
      "tr": "gri-ekran-ile-kamera-beyaz-ayari-kalibrasyonu",
      "ja": "gure-gamen-kamera-howaito-baransu-hosei",
      "ko": "hoesack-hwamyeon-kaemera-hwa-iteu-baelleonseu-bojeong",
      "ru": "kalibrovka-balansa-belogo-kamery-po-seromu-ekranu",
      "ar": "dabut-tawazun-al-abyad-li-al-kamira-bi-al-shasha-al-ramadiyya"
    }
  },
  {
    "id": "dual-monitor-ergonomics-secondary-screen-light",
    "type": "guide",
    "slugs": {
      "en": "dual-monitor-ergonomics-secondary-screen-light",
      "es": "ergonomia-segunda-pantalla-fuente-de-luz",
      "fr": "ergonomie-double-ecran-source-lumiere",
      "de": "dual-monitor-ergonomie-als-lichtquelle",
      "pt": "ergonomia-segundo-monitor-como-luz",
      "id": "ergonomi-monitor-ganda-sebagai-sumber-cahaya",
      "it": "ergonomia-doppio-monitor-luce-secondaria",
      "nl": "dual-monitor-ergonomie-tweede-scherm-als-lichtbron",
      "pl": "ergonomia-dwoch-monitorow-dodatkowy-ekran-jako-swiatlo",
      "tr": "cift-monitor-ergonomisi-ikinci-ekrani-isik-yapma",
      "ja": "deuaru-monita-sub-gamen-shoumei-katsuyou",
      "ko": "dyueol-moniteo-bojo-hwamyeon-jomyeong-hwalyong",
      "ru": "ergonomika-dvuh-monitorov-i-vtoroj-ekran-kak-svet",
      "ar": "ergonomia-al-shashatayn-wa-istikhdam-al-shasha-al-thanawiyya-ka-daw"
    }
  },
  {
    "id": "fix-stuck-pixels-rgb-screen-cycling",
    "type": "guide",
    "slugs": {
      "en": "fix-stuck-pixels-rgb-screen-cycling",
      "es": "reparar-pixeles-atascados-ciclo-rgb",
      "fr": "reparer-pixels-bloques-cyclage-rgb",
      "de": "haengende-pixel-reparieren-mit-rgb-zyklus",
      "pt": "como-desbloquear-pixels-presos-com-rgb",
      "id": "memperbaiki-piksel-macet-dengan-siklus-rgb",
      "it": "riparare-pixel-bloccati-ciclo-colori-rgb",
      "nl": "vastzittende-pixels-repareren-rgb-cyclus",
      "pl": "naprawa-zacietych-pikseli-cykl-kolorow-rgb",
      "tr": "rgb-renk-dongusu-ile-takilmis-piksel-onarimi",
      "ja": "rgb-saikuru-dot-ochi-shufuku-houhou",
      "ko": "rgb-saeksang-sunhwan-hwaso-boggui",
      "ru": "kak-vosstanovit-zastryavshie-pikseli-cherez-rgb",
      "ar": "kayfiyyat-islaah-al-biksilat-al-aliqa-bi-dawrat-rgb"
    }
  },
  {
    "id": "screen-brightness-eye-comfort-day-night",
    "type": "guide",
    "slugs": {
      "en": "screen-brightness-eye-comfort-day-night",
      "es": "brillo-de-pantalla-y-confort-visual",
      "fr": "luminosite-ecran-et-confort-des-yeux",
      "de": "bildschirmhelligkeit-und-augenschonung",
      "pt": "brilho-de-tela-e-conforto-visual",
      "id": "kecerahan-layar-dan-kenyamanan-mata",
      "it": "luminosita-schermo-e-comfort-visivo",
      "nl": "schermhelderheid-en-oogcomfort",
      "pl": "jasnosc-ekranu-a-komfort-oczu-dzien-i-noc",
      "tr": "ekran-parlakligi-ve-goz-konforu-gece-ve-gunduz",
      "ja": "gamen-akarusa-hiru-yoru-me-no-futan-keigen",
      "ko": "hwamyeon-balkgi-nun-pyeon-an-ham-juyaga",
      "ru": "yarkost-ekrana-i-komfort-dlya-glaz-dnem-i-nochyu",
      "ar": "sutoo-al-shasha-wa-rahat-al-ayn-laylan-wa-naharan"
    }
  },
  {
    "id": "fullscreen-color-screens-deep-focus-pomodoro",
    "type": "guide",
    "slugs": {
      "en": "fullscreen-color-screens-deep-focus-pomodoro",
      "es": "pantalla-completa-para-concentracion-pomodoro",
      "fr": "ecrans-colores-pour-concentration-profonde",
      "de": "vollbildfarben-fuer-fokus-und-pomodoro",
      "pt": "telas-coloridas-para-foco-e-pomodoro",
      "id": "layar-warna-untuk-fokus-dan-produktivitas",
      "it": "schermi-colorati-concentrazione-produttivita",
      "nl": "kleurenschermen-focus-productiviteit",
      "pl": "pelnoekranowe-kolory-do-skupienia-i-pomodoro",
      "tr": "derin-odaklanma-ve-pomodoro-icin-tam-ekran-renkler",
      "ja": "zen-gamen-kara-shuuchuu-pomodoro-katsuyou",
      "ko": "jeonche-hwamyeon-saeksang-mollip-pomodoro",
      "ru": "polnoekrannye-cveta-dlya-koncentracii-i-pomodoro",
      "ar": "al-shashat-al-mulawwana-li-al-tarkeez-wa-pomodoro"
    }
  },
  {
    "id": "monitor-pixel-density-ppi-4k-8k-wallpapers",
    "type": "guide",
    "slugs": {
      "en": "monitor-pixel-density-ppi-4k-8k-wallpapers",
      "es": "densidad-de-pixeles-ppi-fondos-4k-8k",
      "fr": "densite-pixels-ppi-fonds-ecran-4k-8k",
      "de": "pixeldichte-ppi-und-4k-8k-hintergruende",
      "pt": "densidade-de-pixels-ppi-papeis-4k-8k",
      "id": "kerapatan-piksel-ppi-dan-wallpaper-4k-8k",
      "it": "densita-pixel-ppi-sfondi-4k-8k",
      "nl": "pixeldichtheid-ppi-en-4k-8k-achtergronden",
      "pl": "gestosc-pikseli-monitora-ppi-i-tapety-4k-8k",
      "tr": "monitor-piksel-yogunlugu-ppi-ve-4k-8k-duvar-kagitlari",
      "ja": "monita-gaso-mitsudo-ppi-4k-8k-kabegami",
      "ko": "moniteo-hwaso-mild-o-ppi-4k-8k-bae-gyeong-hwamyeon",
      "ru": "plotnost-pikselej-ppi-i-oboi-4k-8k-dlya-monitora",
      "ar": "katheefat-al-biksilat-ppi-wa-khalfiyyat-4k-8k"
    }
  },
  {
    "id": "how-to-test-laptop-displays-before-buying",
    "type": "guide",
    "slugs": {
      "en": "how-to-test-laptop-displays-before-buying",
      "es": "como-probar-pantalla-laptop-antes-de-comprar",
      "fr": "comment-tester-ecran-pc-portable-avant-achat",
      "de": "laptop-bildschirm-vor-kauf-testen-leitfaden",
      "pt": "como-testar-tela-de-notebook-antes-de-comprar",
      "id": "cara-tes-layar-laptop-sebelum-membeli",
      "it": "come-testare-schermo-laptop-prima-di-acquistare",
      "nl": "laptop-scherm-testen-voor-aankoop",
      "pl": "jak-przetestowac-matryce-laptopa-przed-zakupem",
      "tr": "satin-almadan-once-laptop-ekrani-nasil-test-edilir",
      "ja": "kounyuu-mae-noto-pasokon-disupurei-kensa",
      "ko": "gumae-jeon-noteubuk-diseupeullei-geomsa",
      "ru": "kak-proverit-ekran-noutbuka-pered-pokupkoj",
      "ar": "kayfiyyat-fahs-shashat-al-laptop-qabla-al-shira"
    }
  },
  {
    "id": "display-panel-types-oled-ips-va-tn-comparison",
    "type": "guide",
    "slugs": {
      "en": "display-panel-types-oled-ips-va-tn-comparison",
      "es": "tipos-de-panel-oled-ips-va-tn-comparativa",
      "fr": "comparatif-dalles-oled-ips-va-tn",
      "de": "paneltypen-oled-ips-va-tn-im-vergleich",
      "pt": "tipos-de-paineis-oled-ips-va-tn-comparativo",
      "id": "perbandingan-panel-layar-oled-ips-va-dan-tn",
      "it": "confronto-pannelli-display-oled-ips-va-tn",
      "nl": "vergelijking-schermpanelen-oled-ips-va-en-tn",
      "pl": "rodzaje-matryc-oled-ips-va-tn-porownanie",
      "tr": "ekran-panelleri-karsilastirmasi-oled-ips-va-tn",
      "ja": "paneru-shurui-hikaku-oled-ips-va-tn",
      "ko": "diseupeullei-paeneol-bigyo-oled-ips-va-tn",
      "ru": "sravnenie-tipov-matric-oled-ips-va-tn",
      "ar": "muqarana-anwa-al-lawhat-oled-ips-va-tn"
    }
  },
  {
    "id": "about",
    "type": "legal",
    "slugs": {
      "en": "about",
      "es": "acerca-de",
      "fr": "a-propos",
      "de": "ueber-uns",
      "pt": "sobre",
      "id": "tentang-kami",
      "it": "chi-siamo",
      "nl": "over-ons",
      "pl": "o-nas",
      "tr": "hakkimizda",
      "ja": "site-ni-tsuite",
      "ko": "sogae",
      "ru": "o-nas",
      "ar": "man-nahnu"
    }
  },
  {
    "id": "contact",
    "type": "legal",
    "slugs": {
      "en": "contact",
      "es": "contacto",
      "fr": "contact",
      "de": "kontakt",
      "pt": "contato",
      "id": "kontak",
      "it": "contatti",
      "nl": "contact",
      "pl": "kontakt",
      "tr": "iletisim",
      "ja": "otoiawase",
      "ko": "mun-ui",
      "ru": "kontakty",
      "ar": "ittasil-bina"
    }
  },
  {
    "id": "privacy-policy",
    "type": "legal",
    "slugs": {
      "en": "privacy-policy",
      "es": "politica-de-privacidad",
      "fr": "politique-de-confidentialite",
      "de": "datenschutz",
      "pt": "politica-de-privacidade",
      "id": "kebijakan-privasi",
      "it": "informativa-sulla-privacy",
      "nl": "privacybeleid",
      "pl": "polityka-prywatnosci",
      "tr": "gizlilik-politikasi",
      "ja": "puraibashi-porishi",
      "ko": "gaein-jeongbo-cheoribangchim",
      "ru": "politika-konfidencialnosti",
      "ar": "siyasat-al-khususiyya"
    }
  },
  {
    "id": "terms-and-conditions",
    "type": "legal",
    "slugs": {
      "en": "terms-and-conditions",
      "es": "terminos-y-condiciones",
      "fr": "conditions-generales",
      "de": "agb",
      "pt": "termos-e-condicoes",
      "id": "syarat-dan-ketentuan",
      "it": "termini-e-condizioni",
      "nl": "algemene-voorwaarden",
      "pl": "regulamin",
      "tr": "kullanim-kosullari",
      "ja": "riyou-kiyaku",
      "ko": "iyong-yag-gwan",
      "ru": "usloviya-ispolzovaniya",
      "ar": "shuroot-al-istikhdam"
    }
  },
  {
    "id": "cookie-policy",
    "type": "legal",
    "slugs": {
      "en": "cookie-policy",
      "es": "politica-de-cookies",
      "fr": "politique-de-cookies",
      "de": "cookie-richtlinie",
      "pt": "politica-de-cookies",
      "id": "kebijakan-cookie",
      "it": "politica-sui-cookie",
      "nl": "cookiebeleid",
      "pl": "polityka-cookies",
      "tr": "cerez-politikasi",
      "ja": "kukkii-porishi",
      "ko": "kuki-jeongchaek",
      "ru": "politika-fajlov-cookie",
      "ar": "siyasat-malaffat-tarreef-al-irtibat"
    }
  },
  {
    "id": "license",
    "type": "legal",
    "slugs": {
      "en": "license",
      "es": "licencia",
      "fr": "licence",
      "de": "lizenz",
      "pt": "licenca",
      "id": "lisensi",
      "it": "licenza",
      "nl": "licentie",
      "pl": "licencja",
      "tr": "lisans",
      "ja": "raisensu",
      "ko": "laiseonseu",
      "ru": "licenziya",
      "ar": "al-tarkhees"
    }
  }
];

export const SITE_ORIGIN = 'https://www.thewhitescreen.org';

/**
 * Returns canonical URL with strict trailing slash
 */
export function getCanonicalUrl(pageId: string, lang: LanguageCode): string {
  const item = SLUG_REGISTRY.find(p => p.id === pageId);
  if (!item) {
    throw new Error(`Page ID not found in SLUG_REGISTRY: ${pageId}`);
  }

  const slug = item.slugs[lang];
  if (lang === 'en') {
    return slug ? `${SITE_ORIGIN}/${slug}/` : `${SITE_ORIGIN}/`;
  }
  return slug ? `${SITE_ORIGIN}/${lang}/${slug}/` : `${SITE_ORIGIN}/${lang}/`;
}

/**
 * Returns relative path with strict trailing slash
 */
export function getRelativePath(pageId: string, lang: LanguageCode): string {
  const item = SLUG_REGISTRY.find(p => p.id === pageId);
  if (!item) {
    throw new Error(`Page ID not found in SLUG_REGISTRY: ${pageId}`);
  }

  const slug = item.slugs[lang];
  if (lang === 'en') {
    return slug ? `/${slug}/` : `/`;
  }
  return slug ? `/${lang}/${slug}/` : `/${lang}/`;
}

/**
 * Returns reciprocal hreflang links for a given page ID
 */
export function getHreflangs(pageId: string): Array<{ lang: string; href: string }> {
  const item = SLUG_REGISTRY.find(p => p.id === pageId);
  if (!item) return [];

  const hreflangs: Array<{ lang: string; href: string }> = [];

  for (const [langCode, slug] of Object.entries(item.slugs)) {
    const href = langCode === 'en'
      ? (slug ? `${SITE_ORIGIN}/${slug}/` : `${SITE_ORIGIN}/`)
      : (slug ? `${SITE_ORIGIN}/${langCode}/${slug}/` : `${SITE_ORIGIN}/${langCode}/`);

    hreflangs.push({ lang: langCode, href });
  }

  // x-default points to English
  const enSlug = item.slugs.en;
  const xDefault = enSlug ? `${SITE_ORIGIN}/${enSlug}/` : `${SITE_ORIGIN}/`;
  hreflangs.push({ lang: 'x-default', href: xDefault });

  return hreflangs;
}
