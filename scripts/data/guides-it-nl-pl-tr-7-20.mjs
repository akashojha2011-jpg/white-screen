// scripts/data/guides-it-nl-pl-tr-7-20.mjs
export const guidesIt7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Test Uniformità Colore e Luminosità Monitor (2026)",
    metaDescription: "Verifica aloni ai bordi, cali di luminosità agli angoli e Dirty Screen Effect (DSE) con schermate grigio neutro e bianco puro.",
    h1: "Guida al Test di Uniformità Colore e Luminanza",
    intro: "Anche i pannelli calibrati in fabbrica possono mostrare angoli più scuri, aloni nuvolosi (DSE) o dominanti calde/fredde tra i lati. Il controllo su grigio neutro (#808080) e bianco puro evidenzia ogni difetto prima della scadenza del reso.",
    sections: [
      {
        heading: "Ispezione visiva a griglia 3×3",
        paragraphs: [
          "Riscalda il monitor per 20 minuti al 50% di luminosità, apri lo Schermo Grigio (#808080) e osserva esattamente dal centro confrontando gli angoli con la zona centrale."
        ]
      }
    ],
    faqs: [
      { q: "Perché usare il grigio oltre al bianco?", a: "Il bianco satura i subpixel al 100%, mentre il grigio medio (#808080) rende visibili bande verticali e macchie del diffusore." },
      { q: "Quale calo di luminosità agli angoli è normale?", a: "Fino al 10–15% sui pannelli IPS e VA commerciali rientra nella norma." },
      { q: "Un profilo ICC corregge una scarsa uniformità?", a: "No, i profili software regolano la curva globale ma non le zone locali." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Test Sfarfallio Schermo (PWM Flicker) con Smartphone (2026)",
    metaDescription: "Rileva lo sfarfallio invisibile PWM di notebook e smartphone usando la fotocamera del telefono e uno schermo bianco a bassa luminosità.",
    h1: "Test Sfarfallio PWM e Affaticamento Visivo",
    intro: "Mal di testa e bruciore agli occhi a bassa luminosità derivano spesso dalla modulazione PWM. Controlla qualsiasi display in 30 secondi con la fotocamera del telefono.",
    sections: [
      {
        heading: "Procedura con fotocamera a otturatore rapido",
        paragraphs: [
          "Abbassa la luminosità dello schermo al 30% su Schermo Bianco pieno e inquadra in modalità Pro a 1/2000s: bande scure in movimento confermano PWM attivo."
        ]
      }
    ],
    faqs: [
      { q: "Perché le bande scure compaiono solo a bassa luminosità?", a: "Al 100% i LED restano accesi costantemente; riducendo la luce aumentano gli intervalli spenti." },
      { q: "Come ridurre l’affaticamento da PWM su OLED?", a: "Mantieni la luminosità hardware sopra il 60% o attiva DC Dimming / Anti-Flicker." },
      { q: "Il refresh rate 144Hz elimina il PWM?", a: "No, la frequenza PWM della retroilluminazione è indipendente." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Schermo Rosso per Visione Notturna e Astronomia (2026)",
    metaDescription: "Perché astronomi e fotografi usano una schermata rossa pura (#FF0000) per proteggere la rodopsina e l’adattamento al buio.",
    h1: "Guida Schermo Rosso: Visione Notturna e Astronomia",
    intro: "Guardare uno schermo bianco al buio azzera fino a 30 minuti di adattamento notturno. La luce rossa oltre 630 nm preserva i bastoncelli retinici.",
    sections: [
      {
        heading: "Uso astronomico e in camera oscura",
        paragraphs: [
          "Imposta lo Schermo Rosso al 10–25% di luminosità vicino al telescopio; sugli OLED vengono accesi solo i diodi rossi senza aloni bianchi."
        ]
      }
    ],
    faqs: [
      { q: "Quanto tempo serve per recuperare la visione notturna?", a: "Circa 15–30 minuti al buio per rigenerare la rodopsina." },
      { q: "OLED è meglio di LCD di notte?", a: "Sì, non ha retroilluminazione bianca residua." },
      { q: "Posso regolare qui la luminosità del rosso?", a: "Sì, tramite il cursore dedicato dal 10% al 100%." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Illuminazione Green Screen Chroma Key per Zoom e OBS (2026)",
    metaDescription: "Trasforma un monitor secondario in sfondo verde #00FF00 uniforme per ritagli puliti senza riflessi verdi in Zoom e OBS.",
    h1: "Guida Green Screen & Chroma Key su Monitor",
    intro: "Un secondo monitor o iPad con verde puro #00FF00 crea uno sfondo chroma key uniforme per riprese da tavolo e oggetti.",
    sections: [
      {
        heading: "Evitare riflessi verdi (Color Spill)",
        paragraphs: [
          "Tieni il soggetto ad almeno 40 cm dallo schermo, regola la luminosità verde al 60% e illumina frontalmente con luce bianca neutra separata."
        ]
      }
    ],
    faqs: [
      { q: "Perché il green screen appare bianco in webcam?", a: "Al 100% in stanza buia il sensore va in saturazione: riduci al 60%." },
      { q: "Quando usare lo schermo blu?", a: "Per riprendere piante verdi o abiti verdi usa il nostro Schermo Blu (#0000FF)." },
      { q: "Funziona in Zoom?", a: "Sì, attiva l'opzione schermo verde nelle impostazioni video di Zoom." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Risparmio Batteria con Schermo Nero su OLED e AMOLED (2026)",
    metaDescription: "Come i pixel spenti (#000000) su smartphone e portatili OLED riducono i consumi rispetto ai pannelli LCD IPS.",
    h1: "Risparmio Batteria Schermo Nero su OLED",
    intro: "Su pannelli OLED e AMOLED autoemissivi il nero puro #000000 spegne fisicamente i pixel risparmiando fino al 75% dell’energia dello schermo.",
    sections: [
      {
        heading: "Differenza OLED vs LCD",
        paragraphs: [
          "Gli LCD tengono sempre accesa la retroilluminazione posteriore; solo gli OLED spengono i diodi su #000000."
        ]
      }
    ],
    faqs: [
      { q: "#000000 risparmia più del grigio scuro?", a: "Sì, anche il grigio scuro #121212 alimenta leggermente i subpixel." },
      { q: "Funziona su vecchi laptop LCD?", a: "Quasi zero: su LCD conta solo ridurre la luminosità fisica." },
      { q: "Perché lo schermo non va in standby?", a: "Screen Wake Lock mantiene attivo il test finché non esci dal pieno schermo." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Fotografia Macro e Prodotti con Luce da Schermo (2026)",
    metaDescription: "Trasforma tablet o monitor in un softbox diffuso per fotografare gioielli, orologi e piccoli oggetti senza riflessi duri.",
    h1: "Fotografia Macro con Illuminazione da Display",
    intro: "Un tablet bianco o sfumato offre un pannello LED morbido ideale per riflessi controllati su metalli e vetri.",
    sections: [
      {
        heading: "Evitare effetto moiré e bande",
        paragraphs: [
          "Solleva l’oggetto di 3–5 cm su acrilico trasparente per sfocare i pixel sottostanti e imposta luminosità all’80–100%."
        ]
      }
    ],
    faqs: [
      { q: "Come evitare che si vedano i pixel sotto l’oggetto?", a: "Usa un foglio di carta da lucido o distanzia su acrilico di 3 cm." },
      { q: "Quale temperatura scegliere?", a: "Bianco puro 6500K o +20% calore per gioielli e pelle." },
      { q: "Devo bloccare il bilanciamento del bianco?", a: "Sì, imposta manualmente 5500K–6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Calibrazione Bilanciamento del Bianco con Grigio 18% (2026)",
    metaDescription: "Imposta il bilanciamento del bianco manuale su fotocamere e webcam usando un campo grigio neutro calibrato (#808080).",
    h1: "Bilanciamento del Bianco con Schermo Grigio 18%",
    intro: "Il grigio medio sRGB (#808080) centra tutti e tre i canali RGB nell’istogramma per neutralizzare dominanti giallastre o verdi.",
    sections: [
      {
        heading: "Procedura rapida",
        paragraphs: [
          "Disattiva True Tone e Luce Notturna, apri Schermo Grigio (#808080) e scatta il riferimento per il bilanciamento manuale."
        ]
      }
    ],
    faqs: [
      { q: "Perché disattivare True Tone prima del test?", a: "Altera il punto di bianco rispetto allo standard neutro 6500K." },
      { q: "Rivela anche difetti del monitor?", a: "Sì, eventuali tinte verdi o rosa risaltano subito su #808080." },
      { q: "Qual è il codice esadecimale?", a: "#808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Ergonomia Doppio Monitor e Luce Ambientale Secondaria (2026)",
    metaDescription: "Riduci l’affaticamento serale usando il secondo schermo come luce bias soffusa o schermo nero senza distrazioni.",
    h1: "Ergonomia Doppio Monitor & Luce Bias",
    intro: "Usare il monitor secondario con arancione tenue o nero puro (#000000) stabilizza il comfort visivo in stanze buie.",
    sections: [
      {
        heading: "Modalità consigliate la sera",
        paragraphs: [
          "Imposta Arancione al 25% come luce indiretta oppure Nero assoluto (#000000) senza spegnere il monitor ed evitare che le finestre si spostino."
        ]
      }
    ],
    faqs: [
      { q: "Perché schermo nero invece di spegnere il monitor?", a: "Spegnendo il cavo Windows e macOS spesso riorganizzano le finestre." },
      { q: "Quale colore rilassa di più la sera?", a: "Arancione tenue o tema Carta calda." },
      { q: "Quale luminosità usare?", a: "Uguale o inferiore al monitor principale." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Riparare Pixel Bloccati con Ciclo RGB (2026)",
    metaDescription: "Metodo software sicuro per sbloccare subpixel LCD fissi su rosso, verde o blu tramite alternanza rapida RGB.",
    h1: "Come Sbloccare Pixel Fissi con Ciclo RGB",
    intro: "I subpixel bloccati ricevono ancora corrente e spesso riprendono a commutare dopo un ciclo rapido di colori primari.",
    sections: [
      {
        heading: "Procedura sicura senza pressione",
        paragraphs: [
          "Avvia Ciclo RGB a Schermo Intero per 20–60 minuti evitando di premere il vetro con le dita."
        ]
      }
    ],
    faqs: [
      { q: "Per quanto tempo eseguire il ciclo RGB?", a: "Inizia con 20–30 minuti; casi ostinati richiedono 2–4 ore." },
      { q: "Funziona sui pixel neri morti?", a: "No, i pixel sempre neri hanno perso alimentazione." },
      { q: "Ci sono precauzioni visive?", a: "In caso di fotosensibilità avvia il ciclo e allontanati dallo schermo." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Luminosità Schermo & Comfort Visivo Giorno/Notte (2026)",
    metaDescription: "Livelli di nits ideali di giorno e di notte con il test del foglio di carta bianca contro l’abbagliamento.",
    h1: "Luminosità Schermo: Calibrazione Giorno e Notte",
    intro: "Confronta lo Schermo Bianco con un vero foglio di carta sulla scrivania per evitare affaticamento da contrasto.",
    sections: [
      {
        heading: "Valori ideali e regola 20-20-20",
        paragraphs: [
          "Circa 120–160 nits di giorno e 60–90 nits la sera, abbinati a pause ogni 20 minuti."
        ]
      }
    ],
    faqs: [
      { q: "Il cursore di luminosità web crea PWM?", a: "No, agisce sui valori RGB lasciando invariata la retroilluminazione." },
      { q: "La modalità scura è sempre migliore?", a: "Alla luce del giorno un tema carta chiaro offre maggiore leggibilità." },
      { q: "Come orientare il monitor rispetto alle finestre?", a: "Perpendicolarmente (90°) per evitare riflessi diretti." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Schermi Colorati e Timer per Focus Profondo Pomodoro (2026)",
    metaDescription: "Elimina le distrazioni visive sullo schermo secondario con temi calmi e il nostro Timer Schermo intero.",
    h1: "Schermi Pieni per Concentrazione & Pomodoro",
    intro: "Nascondi schede e notifiche dal monitor secondario usando temi rilassanti e blocchi cronometrati da 25–50 minuti.",
    sections: [
      {
        heading: "Routine priva di distrazioni",
        paragraphs: [
          "Abbina il tema Spazio o Carta al nostro Timer Schermo per scandire sessioni di studio senza app invasive."
        ]
      }
    ],
    faqs: [
      { q: "Quale tema è ideale per leggere?", a: "Il tema Carta Naturale riduce l’abbagliamento." },
      { q: "Lo schermo va in standby durante il timer?", a: "No finché Screen Wake Lock è attivo." },
      { q: "Posso ascoltare musica in un’altra scheda?", a: "Sì, senza interruzioni audio." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Densità Pixel (PPI) & Sfondi Lossless 4K/8K (2026)",
    metaDescription: "Calcola i PPI di schermi 1080p, 1440p e 4K e scopri perché il formato PNG senza perdita previene il color banding.",
    h1: "Densità Pixel (PPI) e Sfondi 4K/8K",
    intro: "La compressione JPG genera anelli visibili su monitor 4K/5K: l’esportazione locale in PNG sRGB mantiene tinte perfettamente uniformi.",
    sections: [
      {
        heading: "Valori PPI ed esportazione PNG",
        paragraphs: [
          "Un 27\" 4K raggiunge ~163 PPI (5K Retina 218 PPI). Usa PNG dal nostro generatore Canvas fino a 8K o 1080×1920."
        ]
      }
    ],
    faqs: [
      { q: "Quale formato evita il banding sul nero?", a: "Sempre PNG senza compressione." },
      { q: "Quale risoluzione scegliere per iPhone?", a: "Mobile Verticale (1080 × 1920)." },
      { q: "Le immagini passano da server esterni?", a: "No, vengono generate localmente nel browser." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "Checklist 5 Minuti: Testare un Laptop Prima dell’Acquisto (2026)",
    metaDescription: "Controlla in negozio o all’unboxing pixel bruciati, backlight bleed, sfarfallio PWM e uniformità senza installare app.",
    h1: "Come Testare Display di Laptop e Monitor Prima dell’Acquisto",
    intro: "Esegui questi 5 controlli rapidi via browser prima che scada il periodo di reso gratuito.",
    sections: [
      {
        heading: "I 5 controlli essenziali",
        paragraphs: [
          "1. Test Pixel Bruciati al 100%. 2. Uniformità su Grigio (#808080). 3. Backlight Bleed su Nero al buio. 4. Test fotocamera PWM al 30%. 5. Angoli di visione."
        ]
      }
    ],
    faqs: [
      { q: "Posso testare un portatile esposto in negozio?", a: "Sì, funziona interamente dal browser senza download." },
      { q: "Quanti pixel copre la garanzia?", a: "Spesso 3–5 pixel secondo ISO 9241-307: il reso entro 14 giorni tutela di più." },
      { q: "Conviene testare il grigio su OLED?", a: "Sì, evidenzia eventuale burn-in su unità esposte." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Confronto Pannelli Display: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Differenze ottiche tra OLED, IPS, VA e TN: contrasto, angoli di visione, IPS glow, rischi burn-in e test consigliati.",
    h1: "Tipi di Pannelli a Confronto: OLED, IPS, VA & TN",
    intro: "Conoscere le differenze tra IPS, VA, TN e OLED chiarisce quali controlli diagnostici contano di più per il tuo schermo.",
    sections: [
      {
        heading: "Caratteristiche principali",
        paragraphs: [
          "IPS offre fedeltà cromatica e 178° con leggero IPS glow; VA raggiunge contrasti 3000:1+; TN privilegia la velocità; OLED garantisce neri #000000 assoluti."
        ]
      }
    ],
    faqs: [
      { q: "Quale pannello ha zero backlight bleed?", a: "Solo pannelli autoemissivi OLED / MicroLED." },
      { q: "Come distinguere IPS e TN?", a: "Osserva una schermata blu dal basso: un TN inverte subito i colori." },
      { q: "Il burn-in OLED è ancora un problema?", a: "Le protezioni moderne lo riducono molto con un uso normale vario." }
    ]
  }
};

export const guidesNl7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Monitor Kleur- & Helderheidsuniformiteit Testen (2026)",
    metaDescription: "Controleer je scherm op donkere hoeken, kleurzwemen en Dirty Screen Effect (DSE) met neutraal grijs (#808080) en puur wit.",
    h1: "Monitor Uniformiteit & Helderheid Testgids",
    intro: "Zelfs dure monitoren kunnen ongelijke helderheid of wolkige vlekken (DSE) vertonen. Met een volledig grijs (#808080) en wit scherm spoor je afwijkingen meteen op.",
    sections: [
      {
        heading: "9-Zone Schermcontrole",
        paragraphs: [
          "Laat de monitor 20 minuten opwarmen op 50% helderheid, open ons Grijze Scherm (#808080) en vergelijk alle hoeken recht vanuit het midden."
        ]
      }
    ],
    faqs: [
      { q: "Waarom testen met grijs naast wit?", a: "Middelgrijs onthult verticale OLED-banding en LCD-diffusievlekken veel beter dan vol wit." },
      { q: "Hoeveel hoekverlies is normaal bij IPS?", a: "10% tot 15% dimmen in de hoeken valt binnen normale marges." },
      { q: "Lost een ICC-profiel slechte uniformiteit op?", a: "Nee, alleen hardwarematige uniformiteitscompensatie corrigeert zones." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Schermflikkering & PWM Oogvermoeidheid Testen (2026)",
    metaDescription: "Ontdek onzichtbare PWM-schermflikkering op laptops en telefoons met een smartphonecamera en een wit scherm.",
    h1: "Schermflikkering & PWM Test zonder Apparatuur",
    intro: "Hoofdpijn bij lage schermhelderheid wordt vaak veroorzaakt door PWM-dimming. Test het binnen 30 seconden met je telefooncamera.",
    sections: [
      {
        heading: "Cameratest uitvoeren",
        paragraphs: [
          "Zet het scherm op 30% helderheid met ons Witte Scherm en richt je smartphonecamera in Pro-modus op 1/2000s sluitertijd op het witte vlak."
        ]
      }
    ],
    faqs: [
      { q: "Waarom verschijnen donkere strepen alleen bij lage helderheid?", a: "Op 100% blijven LED's continu aan; bij dimmen worden de uit-pauzes langer." },
      { q: "Hoe verminder ik PWM-vermoeidheid op OLED?", a: "Houd helderheid boven 60% of schakel DC Dimming / Anti-Flicker in." },
      { q: "Verhelpt 144Hz PWM-flikkering?", a: "Nee, de PWM-frequentie werkt los van de verversingssnelheid." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Rood Scherm voor Nachtzicht & Astronomie (2026)",
    metaDescription: "Waarom astronomen en fotografen puur rood (#FF0000) gebruiken om nachtzicht en rodopsine in het donker te sparen.",
    h1: "Rood Scherm Gids: Nachtzicht & Astronomie",
    intro: "Wit licht in het donker vernietigt binnen twee seconden tot 30 minuten nachtadaptatie. Diep rood licht boven 630 nm spaart de staafjes in het oog.",
    sections: [
      {
        heading: "Praktisch gebruik naast de telescoop",
        paragraphs: [
          "Stel ons Rode Scherm in op 10%–25% helderheid om sterrenkaarten te lezen zonder verblinding."
        ]
      }
    ],
    faqs: [
      { q: "Hoe lang duurt herstel na wit licht?", a: "15 tot 30 minuten in volledige duisternis." },
      { q: "Is OLED beter dan LCD in het donker?", a: "Ja, OLED verlicht alleen rode diodes zonder witte achtergrondgloed." },
      { q: "Kan ik rood hier extra dimmen?", a: "Ja, met de ingebouwde helderheidsschuif (10%–100%)." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Green Screen Verlichting voor Zoom & OBS (2026)",
    metaDescription: "Gebruik een tweede monitor als effen #00FF00 chroma key-achtergrond voor strakke uitsnijdingen zonder groene reflecties.",
    h1: "Green Screen & Chroma Key Gids voor Monitoren",
    intro: "Een tweede monitor of tablet op #00FF00 levert direct een egale chroma key-achtergrond voor tafelopnames en Zoom-calls.",
    sections: [
      {
        heading: "Groene kleurzweem voorkomen",
        paragraphs: [
          "Houd minstens 40 cm afstand, stel de schermhelderheid in op 60% en belicht het onderwerp los met wit licht."
        ]
      }
    ],
    faqs: [
      { q: "Waarom ziet groen er wit uit op mijn webcam?", a: "100% helderheid in een donkere kamer overstuurt de sensor; verlaag naar ~60%." },
      { q: "Wanneer kies ik blauw in plaats van groen?", a: "Gebruik het Blauwe Scherm (#0000FF) bij groene planten of kleding." },
      { q: "Werkt een monitor met Zoom?", a: "Ja, vink 'Ik heb een groen scherm' aan bij Zoom video-instellingen." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Batterij Besparen met Zwart Scherm op OLED (2026)",
    metaDescription: "Technische uitleg hoeveel energie puur zwart (#000000) bespaart op OLED- en AMOLED-schermen versus LCD.",
    h1: "Batterijbesparing met Zwart Scherm op OLED",
    intro: "Op OLED en AMOLED schakelt puur zwart (#000000) pixels volledig uit, wat tot 75% schermverbruik bespaart.",
    sections: [
      {
        heading: "OLED versus LCD energieverbruik",
        paragraphs: [
          "Bij LCD blijft de witte achtergrondverlichting aan; alleen zelf-oplichtende OLED-pixels gaan bij #000000 echt uit."
        ]
      }
    ],
    faqs: [
      { q: "Bespaart #000000 meer dan donkergrijs?", a: "Ja, donkergrijs (#121212) stuurt subpixels nog licht aan." },
      { q: "Bespaart zwart stroom op een oude LCD-laptop?", a: "Nauwelijks; verlaag daar de fysieke schermhelderheid." },
      { q: "Waarom gaat het scherm niet in slaapstand?", a: "Screen Wake Lock houdt tests actief zolang volledig scherm aanstaat." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Macro- & Productfotografie met Schermverlichting (2026)",
    metaDescription: "Maak van je iPad of monitor een diffuse softbox zonder hotspots voor scherpe horloge-, sieraden- en productfoto’s.",
    h1: "Macro- & Productfotografie met Beeldschermlicht",
    intro: "Een wit of verlopend beeldscherm werkt als egale studio-softbox op je bureau.",
    sections: [
      {
        heading: "Moiré en pixelraster voorkomen",
        paragraphs: [
          "Plaats het product 3–5 cm hoger op helder acrylglas en stel de schermhelderheid in op 80%–100%."
        ]
      }
    ],
    faqs: [
      { q: "Hoe vermijd ik zichtbare pixels onder het product?", a: "Gebruik mat overtrekpapier of verhoog het object enkele centimeters." },
      { q: "Welke kleurtemperatuur past het best?", a: "Neutraal wit 6500K of 20% warmte voor sieraden." },
      { q: "Moet ik witbalans handmatig vastzetten?", a: "Ja, vergrendel handmatig op 5500K–6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Camera Witbalans Kalibreren met 18% Grijs Scherm (2026)",
    metaDescription: "Kalibreer handmatige witbalans op DSLR’s en webcams nauwkeurig met een neutraal grijs vlak (#808080).",
    h1: "Witbalans Kalibratie met 18% Grijs Scherm",
    intro: "Neutraal sRGB-grijs (#808080) plaatst RGB-kanalen in het midden van het histogram voor natuurgetrouwe kleuren.",
    sections: [
      {
        heading: "Stappenplan",
        paragraphs: [
          "Schakel True Tone en Nachtlamp uit, open het Grijze Scherm (#808080) en maak een handmatige witbalans-referentiefoto."
        ]
      }
    ],
    faqs: [
      { q: "Waarom eerst True Tone uitzetten?", a: "True Tone verschuift de kleurtemperatuur afhankelijk van omgevingslicht." },
      { q: "Zie je hiermee ook monitor-kleurzweem?", a: "Ja, groene of roze afwijkingen vallen direct op bij #808080." },
      { q: "Wat is de exacte HEX-code?", a: "#808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Dual-Monitor Ergonomie & Tweede Scherm als Bias-Licht (2026)",
    metaDescription: "Verminder oogbelasting ’s avonds door je tweede monitor als zachte omgevingsverlichting of zwart scherm te gebruiken.",
    h1: "Dual-Monitor Ergonomie & Achtergrondverlichting",
    intro: "Een zacht oranje of pikzwart tweede scherm ontlast je ogen in donkere kamers zonder vensters te verplaatsen.",
    sections: [
      {
        heading: "Avondinstellingen",
        paragraphs: [
          "Gebruik het Oranje Scherm op 25% als zacht bias-licht of Zwart (#000000) tijdens films."
        ]
      }
    ],
    faqs: [
      { q: "Waarom zwart scherm in plaats van monitor uitzetten?", a: "Uitschakelen schuift vaak alle open vensters naar je hoofdscherm." },
      { q: "Welke kleur is ’s avonds het rustigst?", a: "Gedimd oranje of het warme Papier-thema." },
      { q: "Hoe fel moet het tweede scherm staan?", a: "Gelijk of zachter dan het hoofdscherm." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Vastzittende Pixels Herstellen met RGB-Cyclus (2026)",
    metaDescription: "Veilige softwaremethode om rood, groen of blauw vastgelopen LCD-subpixels los te maken met snelle RGB-wisselingen.",
    h1: "Vastzittende Pixels Oplossen met RGB-Cyclus",
    intro: "Een vastzittende gekleurde pixel kan vaak weer schakelen na een snelle RGB-cyclus zonder fysiek op het scherm te drukken.",
    sections: [
      {
        heading: "Veilige aanpak",
        paragraphs: [
          "Laat de Volledig Scherm RGB-Cyclus 20–60 minuten draaien en controleer daarna opnieuw."
        ]
      }
    ],
    faqs: [
      { q: "Hoe lang laat ik de RGB-cyclus lopen?", a: "Probeer 20–30 minuten, bij hardnekkige pixels 2–4 uur." },
      { q: "Werkt dit op dode zwarte pixels?", a: "Nee, pikzwarte pixels hebben geen werkende voeding." },
      { q: "Is kijken naar de flitsen veilig?", a: "Bij lichtgevoeligheid het beste starten en even wegkijken." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Schermhelderheid & Oogcomfort: Dag vs Nacht (2026)",
    metaDescription: "Ideale nits-instellingen voor dag en nacht met de witte-vel-papier-test tegen vermoeide ogen.",
    h1: "Schermhelderheid Afstemmen voor Dag en Nacht",
    intro: "Stem de helderheid van het Witte Scherm af op een echt vel wit papier op je bureau (120–160 nits overdag, 60–90 nits ’s avonds).",
    sections: [
      {
        heading: "Papiertest & 20-20-20 regel",
        paragraphs: [
          "Voorkom verblinding door het scherm haaks op ramen te plaatsen en elke 20 minuten even in de verte te kijken."
        ]
      }
    ],
    faqs: [
      { q: "Veroorzaakt de browserschuif PWM?", a: "Nee, softwaredimmen verandert de achtergrond-PWM niet." },
      { q: "Is donkere modus altijd beter?", a: "Bij veel daglicht leest donkere tekst op warm papierwit scherper." },
      { q: "Hoe plaats ik mijn scherm bij een raam?", a: "Haaks (90 graden) op het raam om spiegeling te voorkomen." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Kleurschermen & Timer voor Diepe Focus & Pomodoro (2026)",
    metaDescription: "Verwijder afleiding op nevenschermen met rustige thema’s en onze volledige Schermtimer.",
    h1: "Volledig Scherm Kleuren voor Diepe Focus",
    intro: "Zet een tweede monitor op een rustig thema en werk in afgebakende blokken van 25 of 50 minuten met de Schermtimer.",
    sections: [
      {
        heading: "Afleidingsvrije werkplek",
        paragraphs: [
          "Combineer Ruimte of Papier met getimede focusblokken zonder storende meldingen."
        ]
      }
    ],
    faqs: [
      { q: "Welk thema leest het prettigst?", a: "Het warme Papier-thema voorkomt fel wit licht." },
      { q: "Gaat de slaapstand aan tijdens de timer?", a: "Nee, Screen Wake Lock houdt het scherm actief." },
      { q: "Blijft audio op andere tabbladen spelen?", a: "Ja, zonder onderbreking." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Pixeldichtheid (PPI) & Lossless 4K/8K Achtergronden (2026)",
    metaDescription: "Bereken PPI voor 1080p, 1440p en 4K-schermen en waarom ongecomprimeerd PNG kleurbanding voorkomt.",
    h1: "Pixeldichtheid (PPI) & 4K/8K Achtergronden",
    intro: "JPG-compressie veroorzaakt zichtbare ringen op 4K- en Retina-monitoren; onze Canvas-tool exporteert verliesvrije PNG’s.",
    sections: [
      {
        heading: "PPI en verliesvrij PNG-formaat",
        paragraphs: [
          "27\" 4K heeft ~163 PPI (5K Retina 218 PPI). Kies altijd PNG tot 8K of Mobiel 1080×1920 voor strakke achtergronden."
        ]
      }
    ],
    faqs: [
      { q: "Welk formaat voorkomt banding bij zwart?", a: "Altijd ongecomprimeerd PNG." },
      { q: "Welke maat past bij iPhone en Android?", a: "Mobiele Smartphone (1080 × 1920)." },
      { q: "Worden bestanden lokaal gemaakt?", a: "Ja, volledig in het geheugen van je browser." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "5-Minuten Checklist: Laptopscherm Testen voor Aankoop (2026)",
    metaDescription: "Test dode pixels, backlight bleed, PWM-flikkering en uniformiteit direct in de winkel zonder apps te installeren.",
    h1: "Laptop- & Monitorscherm Testen vóór Aankoop",
    intro: "Loop deze 5 browsercontroles binnen enkele minuten door voordat je retourtermijn verloopt.",
    sections: [
      {
        heading: "De 5 snelle controles",
        paragraphs: [
          "1. Dode Pixel Test op 100%. 2. Grijs Scherm (#808080) op 50%. 3. Zwart Scherm in donker voor bleed. 4. Smartphonecamera PWM op 30%. 5. Kijkhoeken."
        ]
      }
    ],
    faqs: [
      { q: "Kan dit op winkelmodellen zonder installatie?", a: "Ja, direct via de browser." },
      { q: "Hoeveel dode pixels dekt fabrieksgarantie?", a: "Vaak pas 3–5 defecte pixels volgens ISO 9241-307." },
      { q: "Moet je ook OLED op grijs testen?", a: "Ja, om banding of showroom-inbranding op te sporen." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Paneeltypes Vergeleken: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Vergelijk contrast, kijkhoeken, IPS-glow en inbrandrisico tussen OLED, IPS, VA en TN-schermen.",
    h1: "Paneeltypes: OLED, IPS, VA & TN Vergeleken",
    intro: "Elk paneeltype heeft typische eigenschappen die bepalen op welke beeldpunten je moet testen.",
    sections: [
      {
        heading: "Sterke en zwakke punten",
        paragraphs: [
          "IPS biedt 178° kleurvastheid met lichte IPS-glow; VA haalt 3000:1+ contrast; TN reageert snel maar verkleurt verticaal; OLED schakelt zwart compleet uit."
        ]
      }
    ],
    faqs: [
      { q: "Welk paneel heeft nul backlight bleed?", a: "Alleen zelf-oplichtende OLED- en MicroLED-panelen." },
      { q: "Hoe herken ik IPS vs TN?", a: "Bekijk een blauw scherm schuin van onderaf: TN keert kleuren om." },
      { q: "Is OLED-burn-in nog een risico?", a: "Moderne pixelbescherming beperkt dit sterk bij normaal gebruik." }
    ]
  }
};

export const guidesPl7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Test Równomierności Koloru i Jasności Monitora (2026)",
    metaDescription: "Sprawdź spadki jasności w narożnikach, zafarby oraz efekt brudnego ekranu (DSE) za pomocą planszy szarej (#808080) i białej.",
    h1: "Test Równomierności Koloru i Jasności Matrycy",
    intro: "Nawet fabrycznie kalibrowane monitory mogą wykazywać nierównomierne podświetlenie lub chmurzenie (DSE). Plansze Szara (#808080) i Biała natychmiast obnażają te wady.",
    sections: [
      {
        heading: "Inspekcja 9 stref ekranu",
        paragraphs: [
          "Rozgrzej monitor przez 20 minut przy 50% jasności, otwórz Szary Ekran (#808080) na pełnym ekranie i porównaj narożniki ze środkiem z pozycji na wprost."
        ]
      }
    ],
    faqs: [
      { q: "Dlaczego warto testować na szarości, a nie tylko bieli?", a: "Szarość średnia znacznie wyraźniej ujawnia pionowe pasy OLED i plamy dyfuzora LCD." },
      { q: "Jaki spadek jasności w rogach jest w normie?", a: "Do 10–15% w monitorach IPS i VA mieści się w tolerancji." },
      { q: "Czy profil ICC naprawi nierówne podświetlenie?", a: "Nie, koryguje on tylko ogólną krzywą barw." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Test Migotania PWM i Zmęczenia Oczu Bez Miernika (2026)",
    metaDescription: "Wykryj niewidoczne migotanie PWM w laptopie lub smartfonie przy użyciu aparatu telefonu i czystego białego ekranu.",
    h1: "Test Migotania Ekranu i Modulacji PWM",
    intro: "Bóle głowy przy obniżonej jasności często wywołuje migotanie PWM. Zweryfikuj swój ekran w 30 sekund aparatem w telefonie.",
    sections: [
      {
        heading: "Test kamerą z krótką migawką",
        paragraphs: [
          "Zmniejsz jasność badanego ekranu do 30% na Białym Ekranie i skieruj na niego aparat smartfona w trybie Pro (1/2000s): przesuwające się ciemne pasy oznaczają PWM."
        ]
      }
    ],
    faqs: [
      { q: "Dlaczego pasy pojawiają się tylko przy niskiej jasności?", a: "Przy 100% diody świecą ciągle, a przy przyciemnianiu wydłużają się przerwy." },
      { q: "Jak ograniczyć zmęczenie PWM na OLED?", a: "Utrzymuj jasność powyżej 60% lub włącz opcję DC Dimming / Anti-Flicker." },
      { q: "Czy 144Hz usuwa migotanie PWM?", a: "Nie, częstotliwość PWM działa niezależnie od odświeżania matrycy." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Czerwony Ekran do Widzenia Nocnego i Astronomii (2026)",
    metaDescription: "Dlaczego astronomowie i fotografowie używają czystej czerwieni (#FF0000), aby chronić adaptację wzroku do ciemności.",
    h1: "Czerwony Ekran: Widzenie Nocne i Astronomia",
    intro: "Biały ekran w ciemności niszczy nawet 30 minut adaptacji nocnej. Czyste światło czerwone powyżej 630 nm chroni rodopsynę w pręcikach oka.",
    sections: [
      {
        heading: "Zastosowanie przy teleskopie",
        paragraphs: [
          "Ustaw Czerwony Ekran na 10–25% jasności na tablecie; na OLED świecą wyłącznie czerwone subpiksele bez białej poświaty."
        ]
      }
    ],
    faqs: [
      { q: "Ile trwa powrót wzroku do widzenia w ciemności?", a: "Około 15–30 minut po kontakcie z białym światłem." },
      { q: "Czy OLED jest lepszy od LCD w nocy?", a: "Tak, nie ma tylnego białego podświetlenia." },
      { q: "Czy mogę tu przyciemnić czerwień?", a: "Tak, suwak jasności działa w zakresie 10%–100%." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Oświetlenie Green Screen Chroma Key dla Zoom i OBS (2026)",
    metaDescription: "Zmień drugi monitor w równomierny green screen (#00FF00) do wycinania tła bez zielonej poświaty w Zoom i OBS.",
    h1: "Poradnik Green Screen i Chroma Key na Monitorze",
    intro: "Drugi monitor lub tablet z czystą zielenią #00FF00 zapewnia równe tło kluczowania dla małych przedmiotów i transmisji.",
    sections: [
      {
        heading: "Unikanie zielonej poświaty",
        paragraphs: [
          "Odsuń obiekt min. 40 cm od ekranu, obniż jasność monitora do 60% i oświetl przód osobnym białym światłem."
        ]
      }
    ],
    faqs: [
      { q: "Dlaczego zielony ekran wygląda na biały w kamerze?", a: "100% jasności w ciemnym pokoju prześwietla czujnik; obniż do ~60%." },
      { q: "Kiedy użyć niebieskiego ekranu?", a: "Przy filmowaniu zielonych roślin lub ubrań wybierz Niebieski Ekran (#0000FF)." },
      { q: "Czy Zoom obsługuje monitor jako green screen?", a: "Tak, zaznacz opcję zielonego ekranu w ustawieniach wideo Zoom." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Oszczędzanie Baterii Czarnym Ekranem na OLED (2026)",
    metaDescription: "Ile energii oszczędza czysta czerń (#000000) na smartfonach i laptopach OLED w porównaniu do ekranów LCD IPS.",
    h1: "Oszczędzanie Baterii z Czarnym Ekranem na OLED",
    intro: "Na matrycach OLED i AMOLED czerń #000000 fizycznie wygasza diody pikseli, zmniejszając zużycie energii wyświetlacza nawet o 75%.",
    sections: [
      {
        heading: "OLED kontra LCD",
        paragraphs: [
          "W LCD podświetlenie LED działa stale za zamkniętymi kryształami; wyłącznie OLED wyłącza zasilanie dla #000000."
        ]
      }
    ],
    faqs: [
      { q: "Czy #000000 oszczędza więcej niż ciemna szarość?", a: "Tak, ciemna szarość (#121212) nadal zasila subpiksele." },
      { q: "Czy to działa na starszym laptopie LCD?", a: "W minimalnym stopniu; w LCD liczy się poziom podświetlenia." },
      { q: "Dlaczego ekran nie gaśnie automatycznie?", a: "Screen Wake Lock utrzymuje tryb testowy do wyjścia z pełnego ekranu." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Fotografia Makro i Produktowa ze Światłem Ekranu (2026)",
    metaDescription: "Wykorzystaj tablet lub monitor jako miękki softbox do ostrych zdjęć zegarków, biżuterii i drobnych produktów.",
    h1: "Fotografia Makro i Produktowa przy Świetle Ekranu",
    intro: "Biały lub gradientowy ekran tabletu tworzy idealnie rozproszoną powierzchnię świetlną bez ostrych cieni.",
    sections: [
      {
        heading: "Unikanie efektu mory i pasków",
        paragraphs: [
          "Unieś produkt o 3–5 cm na przezroczystym akrylu i ustaw jasność na 80%–100%."
        ]
      }
    ],
    faqs: [
      { q: "Jak uniknąć widocznej siatki pikseli pod obiektem?", a: "Użyj kalki kreślarskiej lub dystansu kilku centymetrów na szkle." },
      { q: "Jaka temperatura barwowa jest najlepsza?", a: "Neutralne 6500K lub +20% ciepła dla biżuterii i złota." },
      { q: "Czy zablokować balans bieli w aparacie?", a: "Tak, ustaw ręcznie na 5500K–6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Kalibracja Balansu Bieli z Szarym Ekranem 18% (2026)",
    metaDescription: "Ustaw precyzyjny ręczny balans bieli w aparacie i kamerze internetowej za pomocą neutralnej szarości (#808080).",
    h1: "Kalibracja Balansu Bieli Szarym Ekranem 18%",
    intro: "Neutralna szarość sRGB (#808080) utrzymuje wszystkie trzy kanały RGB w centrum histogramu, ułatwiając eliminację zafarbów.",
    sections: [
      {
        heading: "Szybka kalibracja",
        paragraphs: [
          "Wyłącz True Tone i tryb nocny, otwórz Szary Ekran (#808080) i wykonaj zdjęcie wzorcowe do własnego balansu bieli."
        ]
      }
    ],
    faqs: [
      { q: "Dlaczego trzeba wyłączyć True Tone?", a: "Ponieważ zmienia punkt bieli zależnie od oświetlenia pokoju." },
      { q: "Czy szary ekran pokaże wady samego monitora?", a: "Tak, zielone lub różowe zafarby są od razu widoczne na #808080." },
      { q: "Jaki kod HEX jest wyświetlany?", a: "#808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Ergonomia Dwóch Monitorów i Drugie Światło Tła (2026)",
    metaDescription: "Zmniejsz zmęczenie oczu w nocy, zmieniając drugi monitor w łagodne oświetlenie bias lub całkowicie czarny ekran.",
    h1: "Ergonomia Dwóch Ekranów i Światło Pomocnicze",
    intro: "Ciepły pomarańcz lub czysta czerń (#000000) na drugim monitorze poprawiają komfort wzroku podczas nocnej pracy.",
    sections: [
      {
        heading: "Ustawienia na wieczór",
        paragraphs: [
          "Włącz Pomarańczowy Ekran na 25% jasności lub Czarny Ekran bez odłączania monitora i przestawiania okien."
        ]
      }
    ],
    faqs: [
      { q: "Dlaczego czarny ekran zamiast wyłączania monitora?", a: "Wyłączenie monitora często rozrzuca otwarte okna w Windows i macOS." },
      { q: "Jaki kolor najmniej męczy oczy w nocy?", a: "Przyciemniony pomarańczowy lub motyw Papierowy." },
      { q: "Jak ustawić jasność drugiego ekranu?", a: "Tak samo lub nieco ciemniej niż ekran główny." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Naprawa Zablokowanych Pikseli Cyklem RGB (2026)",
    metaDescription: "Bezpieczna metoda odblokowania świecących na czerwono, zielono lub niebiesko subpikseli LCD za pomocą szybkiego cyklu RGB.",
    h1: "Jak Odblokować Zablokowany Piksel Cyklem RGB",
    intro: "Zablokowany kolorowy subpiksel często odzyskuje sprawność po szybkiej stymulacji kolorami podstawowymi RGB bez naciskania matrycy.",
    sections: [
      {
        heading: "Bezpieczna procedura",
        paragraphs: [
          "Uruchom Pełnoekranowy Cykl RGB na 20–60 minut i unikaj mocnego dociskania palcem."
        ]
      }
    ],
    faqs: [
      { q: "Jak długo powinien trwać cykl RGB?", a: "Zacznij od 20–30 minut; oporne piksele wymagają 2–4 godzin." },
      { q: "Czy działa na całkowicie czarne martwe piksele?", a: "Nie, martwe piksele nie otrzymują zasilania." },
      { q: "Czy patrzenie na miganie jest bezpieczne?", a: "Przy nadwrażliwości na światło włącz cykl i odejdź od monitora." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Jasność Ekranu i Komfort Oczu: Dzień vs Noc (2026)",
    metaDescription: "Optymalne poziomy nitów w dzień i w nocy przy użyciu testu białej kartki papieru bez migotania PWM.",
    h1: "Jasność Ekranu a Komfort Oczu: Dzień i Noc",
    intro: "Dopasuj jasność Białego Ekranu do kartki papieru leżącej na biurku (ok. 120–160 nitów w dzień, 60–90 nitów w nocy).",
    sections: [
      {
        heading: "Zasada 20-20-20 i ciepło wieczorne",
        paragraphs: [
          "Co 20 minut spójrz na obiekt oddalony o 6 metrów przez 20 sekund, a wieczorem włącz motyw Papierowy."
        ]
      }
    ],
    faqs: [
      { q: "Czy suwak jasności w przeglądarce dodaje PWM?", a: "Nie, ściemnianie programowe nie zmienia cyklu pracy diod podświetlenia." },
      { q: "Czy tryb ciemny zawsze wygrywa?", a: "W jasnym pokoju ciemny tekst na ciepłym papierowym tle daje wyższą ostrość." },
      { q: "Jak ustawić monitor względem okna?", a: "Prostopadle (90°), by uniknąć odbić." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Ekrany Kolorowe i Minutnik do Głębokiej Pracy Pomodoro (2026)",
    metaDescription: "Usuń rozpraszacze z drugiego monitora dzięki spokojnym motywom i pełnoekranowemu Minutnikowi Ekranu.",
    h1: "Pełny Ekran dla Skupienia i Techniki Pomodoro",
    intro: "Wyłącz rozpraszające karty na bocznym ekranie za pomocą motywu Kosmos lub Papier i odmierzaj bloki 25–50 minut.",
    sections: [
      {
        heading: "Higiena uwagi",
        paragraphs: [
          "Skorzystaj z Minutnika Ekranu, aby oddzielić intensywną pracę od krótkich przerw."
        ]
      }
    ],
    faqs: [
      { q: "Który motyw najlepiej sprawdza się przy czytaniu?", a: "Naturalny Papier ogranicza ostre kontrasty." },
      { q: "Czy ekran zaśnie podczas odliczania?", a: "Nie, dopóki działa Screen Wake Lock." },
      { q: "Czy muzyka z innej karty gra nadal?", a: "Tak, bez żadnych przerw." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Gęstość Pikseli (PPI) i Bezstratne Tapety 4K/8K (2026)",
    metaDescription: "Oblicz PPI dla ekranów 1080p, 1440p i 4K oraz sprawdź, dlaczego bezstratny PNG eliminuje pasmowanie barw.",
    h1: "Gęstość Pikseli (PPI) i Tapety 4K/8K",
    intro: "Kompresja JPG tworzy widoczne pierścienie na ekranach 4K/5K. Nasz generator Canvas zapisuje czyste 24-bitowe PNG.",
    sections: [
      {
        heading: "Wartości PPI i format PNG",
        paragraphs: [
          "27\" 4K osiąga ~163 PPI (5K Retina 218 PPI). Do jednolitych teł zawsze wybieraj bezstratne PNG do 8K lub 1080×1920 na telefon."
        ]
      }
    ],
    faqs: [
      { q: "Jaki format zapobiega pasmom na czerni?", a: "Zawsze bezstratny PNG." },
      { q: "Jaki rozmiar wybrać na smartfon?", a: "Pionowy Telefon (1080 × 1920)." },
      { q: "Czy obrazy powstają lokalnie?", a: "Tak, bezpośrednio w pamięci przeglądarki." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "5-Minutowa Checklista: Test Ekranu Laptopa Przed Zakupem (2026)",
    metaDescription: "Sprawdź w sklepie martwe piksele, wyciek podświetlenia, migotanie PWM i równomierność bez instalowania aplikacji.",
    h1: "Jak Przetestować Ekran Laptopa Przed Zakupem",
    intro: "Wykonaj 5 szybkich testów w przeglądarce przed upływem 14 dni na zwrot sprzętu.",
    sections: [
      {
        heading: "5 szybkich kroków",
        paragraphs: [
          "1. Test Martwych Pikseli przy 100%. 2. Szarość (#808080) przy 50%. 3. Czerń w ciemności pod kątem wycieków światła. 4. Kamera PWM przy 30%. 5. Kąty widzenia."
        ]
      }
    ],
    faqs: [
      { q: "Czy mogę przetestować laptopa na wystawie w sklepie?", a: "Tak, wystarczy otworzyć stronę w przeglądarce." },
      { q: "Ile pikseli obejmuje gwarancja?", a: "Często od 3 do 5 pikseli według ISO 9241-307." },
      { q: "Czy test szarości ma sens na OLED?", a: "Tak, ujawnia wypalenia w egzemplarzach powystawowych." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Porównanie Matryc: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Różnice między panelami OLED, IPS, VA i TN: kontrast, kąty widzenia, IPS glow, ryzyko wypalenia oraz zalecane testy.",
    h1: "Typy Matryc Ekranowych: OLED, IPS, VA i TN",
    intro: "Poznaj mocne i słabe strony swojej matrycy, aby dobrać właściwą procedurę testową.",
    sections: [
      {
        heading: "Porównanie technologii",
        paragraphs: [
          "IPS daje świetne kolory i 178° kosztem IPS glow; VA oferuje kontrast 3000:1+; TN jest szybki, ale słaby pod kątem; OLED daje perfekcyjną czerń #000000."
        ]
      }
    ],
    faqs: [
      { q: "Jaka matryca nie ma wycieków podświetlenia?", a: "Wyłącznie samoemisyjne OLED i MicroLED." },
      { q: "Jak odróżnić IPS od TN?", a: "Spójrz na niebieski pełny ekran ostro od dołu — TN natychmiast odwraca barwy." },
      { q: "Czy wypalanie OLED nadal występuje?", a: "Nowoczesne zabezpieczenia mocno ograniczają ryzyko w codziennej pracy." }
    ]
  }
};

export const guidesTr7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Monitör Renk ve Parlaklık Homojenlik Testi (2026)",
    metaDescription: "Tam ekran gri (#808080) ve beyaz alanlarla köşe kararmalarını, renk kaymalarını ve kirli ekran efektini (DSE) tespit edin.",
    h1: "Monitör Renk ve Parlaklık Homojenlik Rehberi",
    intro: "Fabrika çıkışı kalibreli monitörlerde bile köşe kararması, renk sapması veya bulutlanma (DSE) görülebilir. Gri (#808080) ve beyaz tam ekran testleri bunu anında ortaya çıkarır.",
    sections: [
      {
        heading: "9 Bölgeli Panel Kontrolü",
        paragraphs: [
          "Monitörü %50 parlaklıkta 20 dakika ısıtın, Gri Ekranı (#808080) tam ekranda açın ve tam merkezden köşeleri orta alanla karşılaştırın."
        ]
      }
    ],
    faqs: [
      { q: "Neden yalnızca beyaz yerine gri ile de test etmeliyim?", a: "Orta gri (#808080) OLED dikey şeritlerini ve LCD arka ışık lekelerini beyazdan çok daha net gösterir." },
      { q: "Köşelerde ne kadar kararma normaldir?", a: "Standart IPS ve VA panellerde %10–15 köşe düşüşü normal kabul edilir." },
      { q: "ICC profili homojenlik sorununu çözer mi?", a: "Hayır, yazılım profilleri bölgesel donanım farklarını düzeltemez." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Cihazsız Ekran Titreşimi (PWM Flicker) Testi (2026)",
    metaDescription: "Akıllı telefon kamerası ve tam beyaz ekran kullanarak dizüstü bilgisayar ve telefonlardaki görünmez PWM titreşimini yakalayın.",
    h1: "Ekran Titreşimi ve PWM Göz Yorgunluğu Testi",
    intro: "Düşük parlaklıkta baş ağrısı genellikle Pulse Width Modulation (PWM) titreşiminden kaynaklanır. Telefon kameranızla 30 saniyede test edin.",
    sections: [
      {
        heading: "Telefon Kamerasıyla PWM Kontrolü",
        paragraphs: [
          "Test edilecek ekranı Beyaz Ekran üzerinde %30 parlaklığa indirin ve telefon kameranızı Pro modda 1/2000 sn hıza alıp ekrana tutun; kayan siyah şeritler PWM gösterir."
        ]
      }
    ],
    faqs: [
      { q: "Koyu şeritler neden sadece düşük parlaklıkta çıkar?", a: "%100 parlaklıkta LED'ler kesintisiz yanar; parlaklık düştükçe kapanma aralıkları uzar." },
      { q: "OLED cihazda PWM yorgunluğu nasıl azaltılır?", a: "Donanım parlaklığını %60 üzerinde tutun veya DC Dimming / Anti-Flicker ayarını açın." },
      { q: "144Hz yenileme hızı PWM'i önler mi?", a: "Hayır, arka ışık PWM frekansı yenileme hızından bağımsızdır." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Gece Görüşü ve Astronomi İçin Kırmızı Ekran Rehberi (2026)",
    metaDescription: "Astronomlar ve fotoğrafçılar karanlık uyumunu ve rodopsin pigmentini korumak için neden saf kırmızı (#FF0000) kullanır?",
    h1: "Kırmızı Ekran: Gece Görüşü ve Astronomi",
    intro: "Karanlıkta beyaz ekrana bakmak 30 dakikalık gece görüşü uyumunu anında sıfırlar. 630 nm üzeri saf kırmızı ışık retina çubuklarını korur.",
    sections: [
      {
        heading: "Teleskop Başında Kullanım",
        paragraphs: [
          "Kırmızı Ekranı %10–25 parlaklığa kısarak yıldız haritalarını gözünüzü kamaştırmadan okuyun; OLED ekranlarda yalnızca kırmızı diyotlar yanar."
        ]
      }
    ],
    faqs: [
      { q: "Beyaz ışıktan sonra gece görüşü ne kadar sürede döner?", a: "Tam karanlıkta 15 ila 30 dakika sürer." },
      { q: "Gece OLED mi LCD mi daha iyidir?", a: "OLED arka beyaz ışık sızıntısı yapmadığı için çok daha iyidir." },
      { q: "Kırmızı parlaklığını buradan kısabilir miyim?", a: "Evet, %10–%100 parlaklık kaydırıcısını kullanabilirsiniz." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Zoom ve OBS İçin Yeşil Ekran Chroma Key Aydınlatma (2026)",
    metaDescription: "İkinci monitörünüzü veya iPad'inizi Zoom ve OBS Studio için taşma yapmayan net #00FF00 yeşil perdeye dönüştürün.",
    h1: "Monitör İle Yeşil Ekran & Chroma Key Rehberi",
    intro: "Saf #00FF00 yeşil ekran gösteren ikinci bir monitör, masaüstü ürün çekimlerinde ve Zoom yayınlarında pürüzsüz arka plan temizliği sunar.",
    sections: [
      {
        heading: "Yeşil Yansıma (Color Spill) Önleme",
        paragraphs: [
          "Nesneyi ekrandan en az 40 cm uzakta tutun, yeşil ekran parlaklığını %60'a düşürün ve ön nesneyi ayrı beyaz ışıkla aydınlatın."
        ]
      }
    ],
    faqs: [
      { q: "Yeşil ekran kamerada neden beyazımsı çıkıyor?", a: "Karanlık odada %100 parlaklık kamera sensörünü patlatır; ~%60'a düşürün." },
      { q: "Ne zaman Mavi Ekran kullanmalıyım?", a: "Yeşil bitkiler veya yeşil kıyafetler çekerken Mavi Ekran (#0000FF) seçin." },
      { q: "Zoom monitör yeşil ekranını algılar mı?", a: "Evet, Zoom video ayarlarında 'Yeşil ekranım var' kutusunu işaretleyin." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "OLED ve AMOLED Ekranlarda Siyah Ekranla Pil Tasarrufu (2026)",
    metaDescription: "Saf siyah (#000000) piksellerin IPS LCD'ye kıyasla OLED telefon ve dizüstü bilgisayarlarda ne kadar pil kurtardığını öğrenin.",
    h1: "OLED Ekranlarda Siyah Ekran Pil Tasarrufu",
    intro: "Kendinden aydınlatmalı OLED ve AMOLED panellerde saf siyah (#000000) pikselleri tamamen kapatarak ekran güç tüketimini %75'e kadar düşürür.",
    sections: [
      {
        heading: "OLED ve LCD Güç Farkı",
        paragraphs: [
          "LCD'de arka beyaz LED sürekli yanar; yalnızca OLED ekranlar #000000 piksel akımını tamamen keser."
        ]
      }
    ],
    faqs: [
      { q: "#000000 koyu griden daha fazla tasarruf sağlar mı?", a: "Evet, koyu gri (#121212) hâlâ düşük voltaj harcar." },
      { q: "Eski LCD laptopta pil tasarrufu sağlar mı?", a: "Çok az; LCD'de donanım parlaklığını kısmak gerekir." },
      { q: "Ekran neden otomatik kapanmıyor?", a: "Tam ekran testleri boyunca Screen Wake Lock ekranı uyanık tutar." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Ekran Işığıyla Makro ve Ürün Fotoğrafçılığı (2026)",
    metaDescription: "Saat, mücevher ve küçük ürün çekimlerinde tablet veya monitörünüzü titreşimsiz bir softbox'a dönüştürün.",
    h1: "Ekran Işığıyla Makro ve Ürün Çekimi",
    intro: "Beyaz veya degrade ekranlı bir tablet, parlayan yüzeylerde yumuşak geçişli stüdyo ışığı sağlar.",
    sections: [
      {
        heading: "Moiré ve Piksel Izgarasını Önleme",
        paragraphs: [
          "Ürünü şeffaf akrilik üzerinde 3–5 cm yükseltin ve kamera çizgilenmesini önlemek için parlaklığı %80–100 yapın."
        ]
      }
    ],
    faqs: [
      { q: "Fotoğrafta iPad pikselleri görünürse ne yapmalıyım?", a: "Araya aydınger kağıdı koyun veya objeyi 3 cm yükseltin." },
      { q: "Hangi renk sıcaklığı uygundur?", a: "Doğal 6500K beyaz veya takılar için %20 sıcaklık ekleyin." },
      { q: "Kamera beyaz dengesi sabitlenmeli mi?", a: "Evet, 5500K–6500K arası manuel beyaz dengesi kullanın." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "%18 Gri Ekran ile Kamera Beyaz Dengesi Kalibrasyonu (2026)",
    metaDescription: "Kalibre edilmiş nötr gri (#808080) ekran kullanarak DSLR ve web kamerasında özel beyaz dengesini ayarlayın.",
    h1: "%18 Gri Ekranla Beyaz Dengesi Kalibrasyonu",
    intro: "Nötr sRGB gri (#808080), renk kanallarını histogramın merkezinde tutarak yeşil veya sarı renk sapmalarını giderir.",
    sections: [
      {
        heading: "Hızlı Kalibrasyon Adımları",
        paragraphs: [
          "True Tone ve Gece Işığını kapatın, Gri Ekranı (#808080) tam ekranda açın ve özel beyaz dengesi referans fotoğrafı çekin."
        ]
      }
    ],
    faqs: [
      { q: "True Tone neden kapatılmalı?", a: "Oda ışığına göre beyaz noktasını sarıya kaydırıp kalibrasyonu bozar." },
      { q: "Monitör renk sapmasını da gösterir mi?", a: "Evet, #808080 üzerinde yeşil veya pembe tonlar hemen belli olur." },
      { q: "Tam HEX kodu nedir?", a: "#808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Çift Monitör Ergonomisi ve İkinci Ekran Ortam Işığı (2026)",
    metaDescription: "Gece çalışırken ikinci monitörü yumuşak turuncu ışık veya saf siyah ekran yaparak göz yorgunluğunu azaltın.",
    h1: "Çift Monitör Ergonomisi ve Yan Işık Kullanımı",
    intro: "Karanlık odada ikinci monitörü düşük parlaklıklı turuncu veya saf siyah (#000000) yapmak göz bebeklerini rahatlatır.",
    sections: [
      {
        heading: "Gece Konfor Ayarları",
        paragraphs: [
          "Pencerelerin dağılmaması için monitörü kapatmak yerine Siyah Ekran (#000000) açın ya da %25 Turuncu ile yumuşak arka plan ışığı sağlayın."
        ]
      }
    ],
    faqs: [
      { q: "Monitörü kapatmak yerine neden siyah ekran açmalıyım?", a: "Windows ve macOS monitör kapandığında açık pencereleri tek ekrana taşır." },
      { q: "Gece hangi renk daha rahattır?", a: "Düşük parlaklıklı Turuncu veya Kağıt teması." },
      { q: "Parlaklık ne kadar olmalı?", a: "Ana monitörle eşit veya daha düşük." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "RGB Döngüsü ile Takılı Kalmış Pikselleri Düzeltme (2026)",
    metaDescription: "Kırmızı, yeşil veya mavi donmuş LCD alt piksellerini hızlı RGB renk geçişleriyle güvenli şekilde uyandırma rehberi.",
    h1: "RGB Döngüsü ile Takılı Piksel Düzeltme",
    intro: "Renkli donmuş alt pikseller genellikle hızlı RGB geçişleriyle panele baskı uygulamadan tekrar çalışmaya başlar.",
    sections: [
      {
        heading: "Güvenli Uygulama",
        paragraphs: [
          "Tam Ekran RGB Döngüsü aracını 20–60 dakika çalıştırın ve ekrana parmakla sertçe bastırmayın."
        ]
      }
    ],
    faqs: [
      { q: "RGB döngüsünü ne kadar çalıştırmalıyım?", a: "İlk olarak 20–30 dakika, inatçı piksellerde 2–4 saat deneyin." },
      { q: "Tamamen siyah ölü piksellerde işe yarar mı?", a: "Hayır, siyah ölü pikseller güç almıyordur." },
      { q: "Yanıp sönmeye bakmak güvenli mi?", a: "Işığa duyarlıysanız testi başlatıp ekrandan uzaklaşın." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Ekran Parlaklığı ve Göz Konforu: Gündüz vs Gece (2026)",
    metaDescription: "Beyaz kağıt testiyle gündüz ve gece için ideal nit seviyelerini ayarlayın ve mavi ışık parlamasını azaltın.",
    h1: "Gündüz ve Gece İçin Doğru Ekran Parlaklığı",
    intro: "Beyaz Ekran parlaklığını masanızdaki gerçek bir beyaz kağıtla eşitlemek göz yorgunluğunu hızla önler.",
    sections: [
      {
        heading: "Kağıt Testi ve 20-20-20 Kuralı",
        paragraphs: [
          "Gündüz 120–160 nit, akşam 60–90 nit civarında tutun ve her 20 dakikada 6 metre uzağa 20 saniye bakın."
        ]
      }
    ],
    faqs: [
      { q: "Tarayıcı parlaklık kaydırıcısı PWM yaratır mı?", a: "Hayır, yazılımsal kısma arka ışık döngüsünü değiştirmez." },
      { q: "Karanlık mod her zaman daha mı iyidir?", a: "Aydınlık odada sıcak kağıt zemin üzerindeki koyu yazı daha nettir." },
      { q: "Monitör pencereye göre nasıl konmalı?", a: "Yansımayı önlemek için pencereye 90 derece dik açıyla." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Derin Odaklanma ve Pomodoro İçin Tam Ekran Zamanlayıcı (2026)",
    metaDescription: "Sakin temalar ve tam ekran Zamanlayıcı ile ikinci monitördeki görsel karmaşayı ortadan kaldırın.",
    h1: "Odaklanma ve Pomodoro İçin Tam Ekran Araçları",
    intro: "Yan monitördeki sekmeleri Kağıt veya Uzay temasıyla gizleyin ve Ekran Zamanlayıcısı ile 25–50 dakikalık bloklar kurun.",
    sections: [
      {
        heading: "Dikkat Dağıtmayan Çalışma Düzeni",
        paragraphs: [
          "Pomodoro blokları için sakin tam ekran temaları ve zamanlayıcıyı birlikte kullanın."
        ]
      }
    ],
    faqs: [
      { q: "Okuma için hangi tema uygundur?", a: "Doğal Kağıt teması parlamayı azaltır." },
      { q: "Zamanlayıcı sırasında ekran uyur mu?", a: "Hayır, Screen Wake Lock açık kalır." },
      { q: "Başka sekmede müzik dinleyebilir miyim?", a: "Evet, ses kesilmez." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Piksel Yoğunluğu (PPI) ve Kayıpsız 4K/8K Duvar Kağıtları (2026)",
    metaDescription: "1080p, 1440p ve 4K ekranlarda PPI hesabı ve sıkıştırmasız PNG formatının renk şeritlenmesini nasıl önlediğini öğrenin.",
    h1: "Piksel Yoğunluğu (PPI) ve 4K/8K Duvar Kağıtları",
    intro: "JPG sıkıştırması 4K ekranlarda renk halkaları oluşturur; Canvas aracımız kayıpsız 24-bit sRGB PNG üretir.",
    sections: [
      {
        heading: "PPI Değerleri ve Kayıpsız PNG",
        paragraphs: [
          "27 inç 4K ekran yaklaşık 163 PPI (5K Retina 218 PPI) sunar. Düz renklerde daima PNG dışa aktarımı seçin."
        ]
      }
    ],
    faqs: [
      { q: "Siyahta şeritlenmeyi hangi format önler?", a: "Her zaman kayıpsız PNG." },
      { q: "Telefonlar için hangi boyut seçilmeli?", a: "Mobil Dikey (1080 × 1920)." },
      { q: "Görseller sunucuda mı işleniyor?", a: "Hayır, tamamen tarayıcınızda yerel üretilir." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "Satın Almadan Önce 5 Dakikalık Ekran Kontrol Listesi (2026)",
    metaDescription: "Mağazada veya kutu açılışında ölü piksel, ışık sızması, PWM titreşimi ve homojenliği uygulama kurmadan test edin.",
    h1: "Almadan Önce Laptop ve Monitör Ekranı Nasıl Test Edilir",
    intro: "İade süresi dolmadan bu 5 hızlı tarayıcı kontrolünü uygulayın.",
    sections: [
      {
        heading: "5 Hızlı Test Adımı",
        paragraphs: [
          "1. %100 parlaklıkta Ölü Piksel Testi. 2. %50 Gri Ekranda homojenlik. 3. Karanlıkta Siyah Ekranda ışık sızması. 4. %30 parlaklıkta kamera ile PWM kontrolü. 5. Görüş açısı."
        ]
      }
    ],
    faqs: [
      { q: "Mağazadaki teşhir cihazında program kurmadan test edilir mi?", a: "Evet, doğrudan tarayıcıdan 3 dakikada yapılabilir." },
      { q: "Garanti kaç pikselde değişim yapar?", a: "ISO 9241-307 standardı genellikle 3–5 piksel ister; ilk 14 günlük mağaza iadesi daha avantajlıdır." },
      { q: "OLED cihazlarda da gri testi yapılmalı mı?", a: "Evet, yanma veya dikey şeritleri hemen gösterir." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Ekran Paneli Türleri: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "OLED, IPS, VA ve TN panellerin kontrast, görüş açısı, IPS glow ve yanma riski açısından teknik karşılaştırması.",
    h1: "Panel Türleri Karşılaştırması: OLED, IPS, VA ve TN",
    intro: "Panel teknolojinizi bilmek hangi ekran testlerine öncelik vermeniz gerektiğini belirler.",
    sections: [
      {
        heading: "Teknolojilerin Karşılaştırması",
        paragraphs: [
          "IPS doğru renk ve 178° açı sunar ancak IPS glow gösterebilir; VA 3000:1+ kontrast sağlar; TN hızlıdır; OLED ise sıfır ışık sızması ve gerçek #000000 siyah verir."
        ]
      }
    ],
    faqs: [
      { q: "Hangi panelde ışık sızması sıfırdır?", a: "Yalnızca kendinden aydınlatmalı OLED ve MicroLED panellerde." },
      { q: "IPS ile TN nasıl ayırt edilir?", a: "Mavi tam ekrana alttan dik açıyla bakın; TN panel renkleri hemen ters çevirir." },
      { q: "OLED yanması hâlâ sorun mu?", a: "Modern piksel koruma sistemleri normal kullanımda riski çok azaltmıştır." }
    ]
  }
};
