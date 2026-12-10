// scripts/data/guides-de-pt-id-7-20.mjs
export const guidesDe7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Monitor-Gleichmäßigkeitstest: Helligkeit & Farbstiche (2026)",
    metaDescription: "Prüfen Sie Ihren Monitor auf ungleichmäßige Ausleuchtung, Farbverschiebungen an den Rändern und Dirty Screen Effect (DSE) mit Grau- und Weißbildern.",
    h1: "Monitor Farb- & Helligkeits-Homogenitätstest",
    intro: "Selbst teure Monitore können Helligkeitsabfälle in den Ecken, warme/kühle Farbstiche oder wolkige Schlieren (Dirty Screen Effect) zeigen. Vollflächige Grau- und Weißfelder machen diese Abweichungen sofort sichtbar.",
    sections: [
      {
        heading: "Was ein 9-Zonen-Uniformitätstest prüft",
        paragraphs: [
          "Bewertet werden Leuchtdichte-Verteilung (Nits-Abweichung zwischen Mitte und Ecken) sowie Farbtemperatur-Konstanz (6500K ohne Rosa- oder Grünstich).",
          "Bei Edge-Lit-LCDs sind 10–15 % Randabfall üblich; bei OLED treten vereinzelt feine vertikale Streifen bei 5–20 % Grau auf."
        ]
      },
      {
        heading: "Schritt-für-Schritt-Kontrolle",
        paragraphs: [
          "Stellen Sie den Monitor auf 40–60 % Helligkeit ein, lassen Sie ihn 20 Minuten aufwärmen und betrachten Sie unseren Graubildschirm (#808080) exakt frontal."
        ]
      }
    ],
    faqs: [
      { q: "Warum mit Grau statt nur mit Weiß testen?", a: "Reines Weiß übersteuert Subpixel auf 100 %; Mittelgrau (#808080) zeigt Banding und Wolkigkeit viel deutlicher." },
      { q: "Wie viel Eckenabfall ist bei IPS normal?", a: "Bis zu 10–15 % geringere Eckhelligkeit liegt im üblichen Serienrahmen." },
      { q: "Behebt ein ICC-Profil schlechte Homogenität?", a: "Nein, nur hardwareseitige Uniformity-Kompensation gleicht Flächenunterschiede aus." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Bildschirm-Flimmern & PWM-Augenbelastung ohne Messgerät testen (2026)",
    metaDescription: "Erkennen Sie unsichtbares PWM-Backlight-Flimmern bei Laptop und Smartphone per Smartphone-Kamera und weißem Vollbild.",
    h1: "Bildschirm-Flimmern & PWM-Test per Kamera",
    intro: "Kopfschmerzen und gereizte Augen bei geringer Helligkeit entstehen häufig durch Pulsweitenmodulation (PWM). Testen Sie jedes Display in 30 Sekunden mit unserem weißen Vollbild und Ihrer Handykamera.",
    sections: [
      {
        heading: "Wie PWM-Dimmung funktioniert",
        paragraphs: [
          "Viele OLED-Smartphones und günstige Laptops schalten LEDs unter 50 % Helligkeit hunderte Male pro Sekunde komplett an und aus statt die Spannung stetig zu senken.",
          "Stellen Sie den Testbildschirm auf 25–35 % Helligkeit, öffnen Sie den Pro-Videomodus am Smartphone mit 1/2000 s Verschlusszeit und richten Sie die Linse auf das weiße Feld: Wandernde dunkle Balken belegen PWM-Flimmern."
        ]
      }
    ],
    faqs: [
      { q: "Warum erscheinen dunkle Balken nur bei niedriger Helligkeit?", a: "Bei 100 % Helligkeit bleiben LEDs meist dauerhaft eingeschaltet." },
      { q: "Wie mindert man PWM-Belastung?", a: "Halten Sie die Hardware-Helligkeit über 60 % oder aktivieren Sie DC-Dimming in den Geräteeinstellungen." },
      { q: "Hilft eine 144Hz-Bildwiederholrate gegen PWM?", a: "Nein, die PWM-Taktung arbeitet unabhängig von der Hz-Frequenz." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Roter Bildschirm für Nachtsicht, Astronomie & Dunkelkammer (2026)",
    metaDescription: "Warum Astronomen und Fotografen reines Rot (#FF0000) nutzen, um die Dunkeladaptation und Rhodopsin-Empfindlichkeit zu bewahren.",
    h1: "Roter Bildschirm: Leitfaden für Nachtsicht & Astronomie",
    intro: "Ein kurzer Blick auf ein weißes Display im Dunkeln zerstört bis zu 30 Minuten Nachtsichtadaptation. Ein reiner roter Vollbildschirm schützt das empfindliche Sehpurpur (Rhodopsin) Ihrer Stäbchenzellen.",
    sections: [
      {
        heading: "Warum rotes Licht über 630 nm die Nachtsicht schont",
        paragraphs: [
          "Blaues und weißes Licht bleicht Rhodopsin sofort aus. Tiefrotes Licht oberhalb von 630 nm liegt außerhalb des Absorptionspeaks der Stäbchen und erlaubt das Ablesen von Sternkarten bei 10–25 % Helligkeit."
        ]
      }
    ],
    faqs: [
      { q: "Wie lange dauert die erneute Dunkelanpassung nach weißem Licht?", a: "Etwa 15 bis 30 Minuten bis zur vollen Regeneration." },
      { q: "Ist OLED nachts besser als LCD?", a: "Ja, OLED schaltet nur rote Dioden ein und leuchtet nicht weiß hinter geschlossenen Pixeln." },
      { q: "Kann ich hier die Rot-Helligkeit dimmen?", a: "Ja, mit unserem Helligkeitsregler zwischen 10 % und 100 %." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Greenscreen-Beleuchtung für Zoom, OBS & Produktvideos (2026)",
    metaDescription: "Nutzen Sie einen Zweitmonitor als homogenen #00FF00 Greenscreen für saubere Chroma-Key-Freistellungen ohne Farbsäume.",
    h1: "Greenscreen & Chroma-Key-Leitfaden für Monitore",
    intro: "Ein zweiter Monitor oder ein iPad mit reinem #00FF00-Grün ersetzt bei Tischaufnahmen und Produkt-Clips eine sperrige Stoffleinwand mit perfekter Flächenausleuchtung.",
    sections: [
      {
        heading: "Optimale Einrichtung gegen grüne Farbsäume",
        paragraphs: [
          "Halten Sie 40–60 cm Abstand zum grünen Bildschirm, regeln Sie die Monitorhelligkeit auf ca. 60 % herunter (damit die Kamera Grün nicht überbelichtet) und beleuchten Sie das Motiv separat mit neutralem Weißlicht."
        ]
      }
    ],
    faqs: [
      { q: "Warum wirkt mein Greenscreen auf der Webcam weißlich?", a: "100 % Monitorhelligkeit im dunklen Raum übersteuert den Grünsensor; auf 60 % reduzieren." },
      { q: "Wann sollte ich stattdessen Blau wählen?", a: "Bei grünen Pflanzen oder grüner Kleidung eignet sich unser Blauer Bildschirm (#0000FF)." },
      { q: "Funktioniert ein Monitor mit Zoom-Chroma-Key?", a: "Ja, unter Video-Einstellungen „Ich habe einen Greenscreen“ aktivieren und die Monitorfläche anklicken." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Akku sparen mit schwarzem Bildschirm auf OLED & AMOLED (2026)",
    metaDescription: "Technische Erklärung, wie reines Schwarz (#000000) auf OLED-Smartphones und Laptops Strom spart vs. IPS-LCD-Panels.",
    h1: "Akku sparen mit schwarzem Bildschirm auf OLED",
    intro: "Ob ein schwarzes Display Strom spart, hängt vom Paneltyp ab: Auf selbstleuchtenden OLED- und AMOLED-Bildschirmen schaltet #000000 einzelne Pixel physisch ab.",
    sections: [
      {
        heading: "OLED vs. LCD im Stromvergleich",
        paragraphs: [
          "Während bei IPS-/VA-LCDs die Hintergrundbeleuchtung dauerhaft mitläuft, benötigt #000000 auf OLED 40 % bis 75 % weniger Display-Energie als ein Vollweißbild."
        ]
      }
    ],
    faqs: [
      { q: "Spart #000000 mehr Strom als dunkles Grau?", a: "Ja, bei dunklem Grau (#121212) werden Subpixel weiter mit niedriger Spannung angesteuert." },
      { q: "Spart Schwarz auch beim LCD-Laptop Akku?", a: "Kaum – bei LCD senkt nur geringere Backlight-Helligkeit den Verbrauch." },
      { q: "Warum schaltet der Bildschirm nicht in den Standby?", a: "Unser Tool nutzt Screen Wake Lock für Dauertests; beenden Sie den Vollbildmodus für den System-Ruhemodus." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Makro- & Produktfotografie mit Bildschirm-Licht (2026)",
    metaDescription: "Verwandeln Sie Tablet oder Monitor in eine flimmerfreie Softbox für scharfe Produkt-, Uhren- und Schmuckfotos ohne Blitzanlage.",
    h1: "Makro- & Produktfotografie mit Screen-Softbox",
    intro: "Ein iPad oder Monitor mit reinweißer oder verlaufender Vollbildfläche liefert weiches, großflächiges Licht für glänzende Kleinteile und Schmuck.",
    sections: [
      {
        heading: "Moiré und Pixelmuster vermeiden",
        paragraphs: [
          "Legen Sie Motive 3–5 cm erhöht auf klares Acrylglas über den Bildschirm und stellen Sie die Helligkeit auf 80–100 %, um PWM-Streifen auszuschließen."
        ]
      }
    ],
    faqs: [
      { q: "Wie verhindere ich sichtbare Bildschirm-Pixel auf dem Foto?", a: "Mit etwas Abstand über Acryl oder einer Lage mattem Transparentpapier." },
      { q: "Welche Farbtemperatur eignet sich am besten?", a: "Reines Weiß (#FFFFFF) für neutrales 6500K-Tageslicht oder 20 % Wärme für Schmuck und Leder." },
      { q: "Sollte der Weißabgleich manuell fixiert werden?", a: "Ja, fixieren Sie die Kamera fest auf 5500K–6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Kamera-Weißabgleich mit 18-%-Graubildschirm kalibrieren (2026)",
    metaDescription: "Manueller Weißabgleich und Belichtungskontrolle für DSLRs und Webcams über ein kalibriertes Neutralgrau-Feld (#808080).",
    h1: "Kamera-Weißabgleich mit Neutralgrau (#808080)",
    intro: "Mischlicht verwirrt den automatischen Weißabgleich. Unser neutralgraues Vollbild (#808080) liegt exakt in der Histogramm-Mitte zur präzisen Farbabstimmung.",
    sections: [
      {
        heading: "Durchführung am Monitor",
        paragraphs: [
          "Deaktivieren Sie True Tone und Nachtmodus, stellen Sie 6500K/sRGB ein, maximieren Sie den Graubildschirm und nehmen Sie ein leicht unscharfes Referenzbild für den manuellen Weißabgleich auf."
        ]
      }
    ],
    faqs: [
      { q: "Warum muss True Tone deaktiviert werden?", a: "Weil True Tone den Weißpunkt verfälscht und den neutralen Referenzwert verschiebt." },
      { q: "Erkennt man auf Grau auch Monitor-Farbstiche?", a: "Ja, Grün- oder Magentatendenzen fallen auf #808080 sofort auf." },
      { q: "Welcher HEX-Wert wird genutzt?", a: "Exakt #808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Dual-Monitor-Ergonomie & Sekundärbildschirm als Bias-Licht (2026)",
    metaDescription: "Reduzieren Sie Augenbelastung abends, indem Sie einen zweiten Monitor als weiche Hintergrundbeleuchtung oder tiefschwarzen Fokusbildschirm nutzen.",
    h1: "Dual-Monitor-Ergonomie & Sekundärlicht",
    intro: "Ein heller Hauptmonitor in dunkler Umgebung überfordert die Pupillen. Ein ungenutzter Zweitbildschirm mit sanftem Orange oder reinem Schwarz beruhigt das Sichtfeld.",
    sections: [
      {
        heading: "Optimale Modi für späte Arbeitsstunden",
        paragraphs: [
          "Zeigen Sie abends unseren Orangen Bildschirm oder Sonnenuntergang bei 25 % Helligkeit als indirektes Raumlicht, oder wählen Sie Schwarz (#000000), ohne dass Windows Fenster verschiebt."
        ]
      }
    ],
    faqs: [
      { q: "Warum Schwarzbild statt Zweitmonitor ausschalten?", a: "Beim Ausschalten ordnen Windows und macOS oft Fenster neu an; das Schwarzbild hält das Layout stabil." },
      { q: "Welche Farbe schont abends am meisten?", a: "Gedimmtes Orange oder Warm-Papier-Theme." },
      { q: "Wie hell sollte der zweite Monitor sein?", a: "Immer gleich hell oder dunkler als das Hauptdisplay." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Hängende Pixel per RGB-Farbzyklus beheben (2026)",
    metaDescription: "Sichere Software-Methode, um rot, grün oder blau feststeckende LCD-Subpixel durch schnelles RGB-Wechseln zu reaktivieren.",
    h1: "Hängende Pixel mit RGB-Farbzyklus lösen",
    intro: "Leuchtet ein Punkt dauerhaft rot, grün oder blau, steckt oft ein Flüssigkristall fest. Schnelle RGB-Farbwechsel animieren das Subpixel oft zurück in den Normalbetrieb.",
    sections: [
      {
        heading: "Anwendung ohne Druckschäden",
        paragraphs: [
          "Lassen Sie das Vollbild-RGB-Cycling-Tool 20–60 Minuten laufen statt fest auf das Panel zu drücken."
        ]
      }
    ],
    faqs: [
      { q: "Wie lange sollte der RGB-Zyklus laufen?", a: "Mindestens 20–30 Minuten, bei hartnäckigen Fällen 2 bis 4 Stunden." },
      { q: "Hilft das bei komplett schwarzen toten Pixeln?", a: "Nein, tote Pixel erhalten keinen Strom mehr." },
      { q: "Gibt es Hinweise zur Augensicherheit?", a: "Bei Lichtempfindlichkeit nicht direkt in schnelle Farbwechsel blicken." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Bildschirmhelligkeit & Sehkomfort: Tag vs. Nacht (2026)",
    metaDescription: "Empfohlene Nits-Werte für Büro und Nachtzimmer sowie der weiße Papiertest gegen digitales Blenden.",
    h1: "Optimale Bildschirmhelligkeit für Tag und Nacht",
    intro: "Zu hohe Monitorhelligkeit am Abend verursacht schnelles Brennen der Augen. Gleichen Sie die Leuchtdichte einfach mit einem Blatt Papier ab.",
    sections: [
      {
        heading: "Der Papiertest für die richtige Helligkeit",
        paragraphs: [
          "Halten Sie weißes Papier neben unseren Weißen Bildschirm: Beide sollten gleich hell wirken (ca. 120–160 Nits tagsüber, 60–90 Nits abends)."
        ]
      }
    ],
    faqs: [
      { q: "Erzeugt der Browser-Helligkeitsregler PWM?", a: "Nein, Software-Dimming lässt die Hardware-Taktung unverändert." },
      { q: "Ist Dark Mode immer augenschonender?", a: "In hellen Räumen liest sich dunkle Schrift auf warmem Papierweiß oft entspannter." },
      { q: "Wie steht der Monitor richtig zum Fenster?", a: "Seitlich (90 Grad) zum Fenster, um direkte Spiegelungen zu meiden." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Vollbild-Farben & Bildschirm-Timer für Deep Focus (2026)",
    metaDescription: "Beseitigen Sie Ablenkungen auf Zweitmonitoren mit ruhigen Themes und unserem Vollbild-Pomodoro-Timer.",
    h1: "Vollbild-Bildschirme für Deep Focus & Pomodoro",
    intro: "Offene Tabs auf einem Nebenmonitor kosten ständig Aufmerksamkeit. Ruhige Vollbild-Themes und ein integrierter Timer schaffen klare Arbeitsblöcke.",
    sections: [
      {
        heading: "Fokussierte Arbeitsblöcke einrichten",
        paragraphs: [
          "Nutzen Sie unseren Bildschirm-Timer für 25- oder 50-Minuten-Sprints und verdunkeln Sie Nebenbildschirme mit Space oder Papier."
        ]
      }
    ],
    faqs: [
      { q: "Welches Theme eignet sich zum Lesen?", a: "Das ruhige Papier-Theme reduziert harte Blendung." },
      { q: "Geht der Bildschirm während des Timers aus?", a: "Nein, Screen Wake Lock hält ihn wach." },
      { q: "Läuft Hintergrundmusik weiter?", a: "Ja, Vollbild pausiert keine anderen Tabs." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Pixeldichte (PPI) & Verlustfreie 4K/8K-Wallpaper (2026)",
    metaDescription: "PPI-Werte für 1080p, 1440p, 4K und 5K verstehen und warum unkomprimiertes PNG Farb-Banding verhindert.",
    h1: "Pixeldichte (PPI) & 4K/8K-Wallpaper-Skalierung",
    intro: "JPEG-Kompression erzeugt auf hochauflösenden 4K-Monitoren sichtbare Stufen. Verlustfreies sRGB-PNG aus unserem Canvas-Generator verhindert Banding komplett.",
    sections: [
      {
        heading: "PPI-Richtwerte und verlustfreies Exportformat",
        paragraphs: [
          "Ein 27\"-1440p-Panel besitzt rund 109 PPI, 27\"-4K rund 163 PPI und 5K Retina 218 PPI. Wählen Sie stets PNG für glatte einfarbige Hintergründe."
        ]
      }
    ],
    faqs: [
      { q: "Welches Format verhindert Banding bei Schwarz?", a: "Immer verlustfreies PNG statt JPG." },
      { q: "Welche Größe passt für Smartphones?", a: "Mobil Hochformat (1080 × 1920)." },
      { q: "Werden Dateien lokal erzeugt?", a: "Ja, direkt im Arbeitsspeicher Ihres Browsers." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "5-Minuten-Checkliste: Laptop-Display vor Kauf testen (2026)",
    metaDescription: "Prüfen Sie direkt im Geschäft oder beim Auspacken Pixelfehler, Backlight-Bleed, PWM-Flimmern und Ausleuchtung ohne Installation.",
    h1: "Laptop- & Monitor-Display vor dem Kauf prüfen",
    intro: "Testen Sie jedes neue Display sofort im Browser, bevor Rückgabefristen ablaufen.",
    sections: [
      {
        heading: "Die 5 wichtigsten Schnelltests",
        paragraphs: [
          "1. Pixelfehlertest bei 100 % Helligkeit. 2. Grautest (#808080) auf DSE/Farbstiche. 3. Schwarztest (#000000) im Dunkeln gegen Light-Bleed. 4. Kamera-PWM-Test bei 30 % Helligkeit. 5. Blickwinkel-Check."
        ]
      }
    ],
    faqs: [
      { q: "Funktioniert der Test auf Vorführgeräten ohne App-Installation?", a: "Ja, komplett im vorinstallierten Browser." },
      { q: "Wie viele Pixelfehler deckt die Herstellergarantie ab?", a: "Oft erst 3–5 Fehler laut ISO 9241-307; nutzen Sie daher das 14-tägige Rückgaberecht." },
      { q: "Sollte man auch OLED mit Grau testen?", a: "Ja, um Banding oder Ausstellungs-Einbrennen auszuschließen." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Panel-Typen im Vergleich: OLED vs. IPS vs. VA vs. TN (2026)",
    metaDescription: "Unterschiede zwischen OLED, IPS, VA und TN bei Kontrast, Blickwinkeln, IPS-Glow und Burn-in samt passenden Display-Tests.",
    h1: "Display-Panel-Typen: OLED, IPS, VA & TN im Vergleich",
    intro: "IPS, VA, TN und OLED haben spezifische Stärken und Schwächen, die bestimmen, auf welche Bildfehler Sie achten sollten.",
    sections: [
      {
        heading: "Stärken und typische Schwachstellen",
        paragraphs: [
          "IPS punktet mit 178°-Blickwinkeln und Farbtreue, zeigt aber IPS-Glow; VA bietet tiefen 3000:1-Kontrast; TN ist schnell, aber blickwinkelinstabil; OLED schaltet schwarze Pixel komplett ab."
        ]
      }
    ],
    faqs: [
      { q: "Welcher Paneltyp kennt kein Backlight-Bleed?", a: "Nur selbstleuchtende OLED- und MicroLED-Panels." },
      { q: "Wie erkenne ich TN vs. IPS sofort?", a: "Auf einem blauen Vollbild von steil unten blicken – TN kippt sofort ins Negative." },
      { q: "Ist OLED-Burn-in noch aktuell?", a: "Schutzmechanismen mindern das Risiko deutlich, dennoch sollten extreme Dauer-HUDs vermieden werden." }
    ]
  }
};

export const guidesPt7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Teste de Uniformidade de Cor e Brilho do Monitor (2026)",
    metaDescription: "Como verificar quedas de brilho nos cantos, desvios de cor e Dirty Screen Effect (DSE) usando telas cinza neutra e branca pura.",
    h1: "Guia de Teste de Uniformidade de Cor e Luminância",
    intro: "Monitores novos podem apresentar escurecimento nas bordas, manchas nubladas (DSE) ou desvios de temperatura entre os lados. O teste com cinza neutro (#808080) e branco revela falhas antes do fim da garantia.",
    sections: [
      {
        heading: "Inspeção visual em 9 zonas",
        paragraphs: [
          "Deixe o monitor aquecer por 20 minutos a 40%–60% de brilho, abra nossa Tela Cinza (#808080) em tela cheia e compare os cantos frente ao centro."
        ]
      }
    ],
    faqs: [
      { q: "Por que testar com cinza em vez de apenas branco?", a: "O branco satura 100% os subpixels e esconde faixas; o cinza médio revela manchas de difusão imediatamente." },
      { q: "Quanta variação nos cantos é normal em LCD?", a: "Entre 10% e 15% de queda nos cantos é comum em painéis IPS e VA." },
      { q: "Perfis ICC corrigem má uniformidade?", a: "Não, apenas compensação por hardware atenua zonas desiguais." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Teste de Cintilação PWM e Fadiga Ocular Sem Aparelhos (2026)",
    metaDescription: "Detecte cintilação invisível PWM na tela do notebook ou celular usando a câmera do smartphone e fundo branco em tela cheia.",
    h1: "Teste de Cintilação (Flicker) e Modulação PWM",
    intro: "Dores de cabeça ao reduzir o brilho costumam vir da modulação PWM dos LEDs. Teste sua tela em 30 segundos usando a câmera do celular sobre nosso fundo branco.",
    sections: [
      {
        heading: "Como detectar barras escuras na câmera",
        paragraphs: [
          "Reduza o brilho do monitor para 25%–35% sobre a Tela Branca e aponte o modo Pro da câmera em 1/2000s: faixas escuras móveis confirmam PWM."
        ]
      }
    ],
    faqs: [
      { q: "Por que o flicker piora com brilho baixo?", a: "Em 100% os LEDs ficam acesos direto; ao baixar o brilho aumentam os intervalos apagados." },
      { q: "Como reduzir cansaço visual por PWM?", a: "Mantenha o brilho acima de 60% ou ative DC Dimming se disponível." },
      { q: "Taxa de 144Hz evita PWM?", a: "Não, a frequência PWM da luz de fundo independe dos Hz de atualização." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Tela Vermelha para Visão Noturna e Astronomia (2026)",
    metaDescription: "Como astrônomos e fotógrafos preservam a adaptação ao escuro e a rodopsina usando luz vermelha pura (#FF0000).",
    h1: "Guia de Tela Vermelha: Visão Noturna e Astronomia",
    intro: "Olhar para uma tela branca no escuro apaga até 30 minutos de adaptação noturna. O vermelho puro acima de 630 nm preserva os bastonetes da retina.",
    sections: [
      {
        heading: "Vantagem biológica acima de 630 nm",
        paragraphs: [
          "Ajuste o brilho entre 10% e 25% na Tela Vermelha (#FF0000) para consultar mapas estelares sem ofuscar."
        ]
      }
    ],
    faqs: [
      { q: "Quanto tempo leva para recuperar a visão noturna?", a: "De 15 a 30 minutos no escuro após exposição à luz branca." },
      { q: "OLED é melhor que LCD à noite?", a: "Sim, o OLED acende somente diodos vermelhos sem vazamento branco." },
      { q: "Posso baixar o brilho na própria ferramenta?", a: "Sim, use o controle de brilho integrado de 10% a 100%." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Iluminação Chroma Key com Tela Verde para Zoom e OBS (2026)",
    metaDescription: "Transforme um monitor secundário em fundo verde chroma key (#00FF00) sem reflexos verdes no Zoom e OBS Studio.",
    h1: "Guia de Tela Verde e Chroma Key no Monitor",
    intro: "Um segundo monitor ou iPad exibindo #00FF00 garante recortes limpos para produtos pequenos, mãos e chamadas de vídeo.",
    sections: [
      {
        heading: "Configuração sem estouro verde",
        paragraphs: [
          "Mantenha 40 cm de distância, ajuste o brilho verde para 60% e ilumine o objeto na frente com luz branca neutra separada."
        ]
      }
    ],
    faqs: [
      { q: "Por que o verde parece branco na webcam?", a: "Brilho a 100% no escuro satura o sensor; reduza para ~60%." },
      { q: "Quando usar tela azul?", a: "Sempre que gravar plantas ou roupas verdes, use nossa Tela Azul (#0000FF)." },
      { q: "Funciona no Zoom?", a: "Sim, marque 'Tenho uma tela verde' nas opções de vídeo do Zoom." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Economia de Bateria com Tela Preta em OLED e AMOLED (2026)",
    metaDescription: "Entenda quando o preto puro (#000000) economiza bateria em displays OLED vs painéis LCD IPS.",
    h1: "Economia de Bateria com Tela Preta em OLED",
    intro: "Em telas OLED e AMOLED autoemissivas, exibir preto #000000 desliga os pixels fisicamente, cortando até 75% do gasto da tela.",
    sections: [
      {
        heading: "OLED vs LCD com retroiluminação",
        paragraphs: [
          "LCDs mantêm a barra LED acesa por trás; somente OLEDs desligam diodos em #000000."
        ]
      }
    ],
    faqs: [
      { q: "#000000 economiza mais que cinza escuro?", a: "Sim, cinza escuro ainda energiza subpixels em baixa tensão." },
      { q: "Funciona em notebook LCD antigo?", a: "Não significativamente; reduza o brilho físico da tela." },
      { q: "Por que a tela não apaga sozinha?", a: "O Screen Wake Lock mantém o teste ativo até sair da tela cheia." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Fotografia Macro e de Produtos com Luz de Tela (2026)",
    metaDescription: "Use um iPad ou monitor como softbox difuso sem cintilação para fotografar relógios, joias e produtos pequenos.",
    h1: "Fotografia Macro com Iluminação de Tela",
    intro: "Um tablet ou monitor branco cria uma fonte de luz ampla e suave perfeita para reflexos controlados em vidro e metal.",
    sections: [
      {
        heading: "Evitando moiré e faixas de câmera",
        paragraphs: [
          "Eleve o objeto 3–5 cm sobre acrílico transparente para desfocar os pixels e use brilho entre 80% e 100%."
        ]
      }
    ],
    faqs: [
      { q: "Como evitar ver a grade de pixels?", a: "Use papel vegetal ou acrílico translúcido elevado." },
      { q: "Qual temperatura usar?", a: "Branco puro 6500K ou adicione 20% de calor para tons dourados." },
      { q: "Devo travar o balanço de branco?", a: "Sim, fixe manualmente entre 5500K e 6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Calibração de Balanço de Branco com Tela Cinza 18% (2026)",
    metaDescription: "Calibre o balanço de branco personalizado em câmeras e webcams com nosso campo cinza neutro (#808080).",
    h1: "Balanço de Branco com Tela Cinza 18%",
    intro: "O cinza neutro sRGB (#808080) posiciona os canais RGB no centro do histograma sem estourar brancos.",
    sections: [
      {
        heading: "Passos rápidos de calibração",
        paragraphs: [
          "Desative True Tone e Luz Noturna, abra a Tela Cinza (#808080) e capture a foto de referência com foco suave."
        ]
      }
    ],
    faqs: [
      { q: "Por que desativar True Tone?", a: "Ele altera o ponto branco para tons quentes e distorce a referência." },
      { q: "Também revela desvios no monitor?", a: "Sim, dominantes rosas ou verdes ficam claras sobre #808080." },
      { q: "Qual é o código exato?", a: "#808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Ergonomia Dual Monitor e Iluminação Bias Secundária (2026)",
    metaDescription: "Reduza o cansaço visual noturno usando o segundo monitor como luz suave de ambiente ou tela preta livre de distrações.",
    h1: "Ergonomia de Dois Monitores e Luz Ambiental",
    intro: "Usar o segundo monitor com luz laranja baixa ou preto absoluto alivia o contraste severo em quartos escuros.",
    sections: [
      {
        heading: "Configuração noturna confortável",
        paragraphs: [
          "Exiba Tela Laranja a 25% como luz indireta ou Tela Preta (#000000) sem desligar o cabo nem bagunçar janelas."
        ]
      }
    ],
    faqs: [
      { q: "Por que usar tela preta em vez de desligar o monitor?", a: "Evita que o Windows/macOS reorganize suas janelas." },
      { q: "Qual cor relaxa mais à noite?", a: "Laranja suave ou tema Papel." },
      { q: "Qual brilho usar?", a: "Igual ou menor que o monitor principal." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Como Destravar Pixels Presos com Ciclo RGB (2026)",
    metaDescription: "Guia seguro para recuperar subpixels LCD congelados em vermelho, verde ou azul com alternância rápida RGB.",
    h1: "Como Corrigir Pixels Presos com Ciclo RGB",
    intro: "Subpixels coloridos fixos em painéis LCD muitas vezes destravam após estímulo elétrico rápido em ciclo RGB.",
    sections: [
      {
        heading: "Uso seguro do Ciclo RGB",
        paragraphs: [
          "Execute o Ciclo RGB em Tela Cheia por 20 a 60 minutos sem pressionar a tela com os dedos."
        ]
      }
    ],
    faqs: [
      { q: "Quanto tempo deixar rodando?", a: "20–30 minutos inicialmente; casos teimosos levam 2–4 horas." },
      { q: "Funciona em pixel morto preto?", a: "Não, pixels pretos perderam alimentação elétrica." },
      { q: "É seguro olhar o piscar?", a: "Se tiver sensibilidade à luz, inicie e afaste-se da tela." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Brilho de Tela e Conforto Visual: Dia vs Noite (2026)",
    metaDescription: "Nits ideais para trabalho diurno e noturno com o teste da folha de papel branca e controle sem flicker.",
    h1: "Brilho de Tela e Conforto Ocular: Dia e Noite",
    intro: "Iguale a luminância da Tela Branca ao brilho de uma folha de papel sobre sua mesa para evitar fadiga ocular.",
    sections: [
      {
        heading: "Níveis recomendados",
        paragraphs: [
          "Cerca de 120–160 nits durante o dia e 60–90 nits à noite, aplicando a regra 20-20-20."
        ]
      }
    ],
    faqs: [
      { q: "O controle deslizante web gera PWM?", a: "Não, o ajuste por software preserva a estabilidade elétrica da luz de fundo." },
      { q: "Modo escuro é sempre melhor?", a: "De dia o tema papel claro dá leitura mais nítida; à noite o modo escuro vence." },
      { q: "Como posicionar frente à janela?", a: "Lateralmente em 90 graus para evitar reflexos." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Telas Coloridas e Temporizador para Foco Pomodoro (2026)",
    metaDescription: "Elimine distrações em monitores auxiliares com temas calmos e nosso Temporizador de Tela em modo tela cheia.",
    h1: "Telas em Tela Cheia para Foco Profundo e Pomodoro",
    intro: "Esconda abas distrativas no segundo monitor e controle blocos de 25 ou 50 minutos com nosso Temporizador de Tela.",
    sections: [
      {
        heading: "Rotina limpa sem ruído visual",
        paragraphs: [
          "Combine o tema Espaço ou Papel com blocos cronometrados para manter fluxo contínuo."
        ]
      }
    ],
    faqs: [
      { q: "Qual tema ajuda na leitura?", a: "O tema Papel reduz reflexos e cansaço." },
      { q: "A tela desliga durante o timer?", a: "Não, enquanto o Screen Wake Lock estiver ativo." },
      { q: "Posso ouvir áudio em outra aba?", a: "Sim, sem interrupções." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Densidade de Pixels (PPI) e Papéis de Parede 4K/8K (2026)",
    metaDescription: "Entenda PPI em telas 1080p, 1440p e 4K e por que PNG sem compressão elimina faixas de cor.",
    h1: "Densidade de Pixels (PPI) e Papéis de Parede 4K/8K",
    intro: "Arquivos JPG geram anéis de compressão em monitores 4K/5K. O formato PNG sRGB do nosso gerador mantém cor pura em cada pixel.",
    sections: [
      {
        heading: "PPI e exportação sem perdas",
        paragraphs: [
          "Um monitor 27\" 4K tem 163 PPI (5K Retina chega a 218 PPI). Exporte sempre em PNG nas resoluções 1080p a 8K ou 1080×1920 móvel."
        ]
      }
    ],
    faqs: [
      { q: "Qual formato evita faixas no preto?", a: "Sempre PNG sem compressão." },
      { q: "Qual opção usar no iPhone?", a: "Celular Vertical (1080 × 1920)." },
      { q: "Os arquivos são gerados localmente?", a: "Sim, direto no Canvas do navegador." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "Checklist de 5 Minutos para Testar Telas Antes de Comprar (2026)",
    metaDescription: "Verifique pixels mortos, vazamento de luz, flicker PWM e uniformidade na loja ou ao abrir seu notebook novo.",
    h1: "Como Testar Telas de Notebook Antes de Comprar",
    intro: "Execute estes 5 testes rápidos no navegador antes que acabe o prazo de troca da loja.",
    sections: [
      {
        heading: "Os 5 passos rápidos",
        paragraphs: [
          "1. Teste de Pixels Muertos em 100% brilho. 2. Uniformidade no Cinza (#808080). 3. Vazamento no Preto (#000000). 4. PWM na câmera a 30%. 5. Ângulos de visão."
        ]
      }
    ],
    faqs: [
      { q: "Posso testar na loja sem baixar nada?", a: "Sim, basta abrir o site no navegador." },
      { q: "Quantos pixels a garantia cobre?", a: "Geralmente 3 a 5 pixels pela norma ISO 9241-307." },
      { q: "Testar cinza serve em OLED?", a: "Sim, revela bandas ou marcas de exposição." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Comparativo de Painéis: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Compare contraste, ângulos, IPS glow e burn-in entre painéis OLED, IPS, VA e TN para escolher o melhor monitor.",
    h1: "Tipos de Painel: OLED vs IPS vs VA vs TN",
    intro: "Cada painel possui prós e contras óticos específicos que definem quais testes realizar.",
    sections: [
      {
        heading: "Características de cada tecnologia",
        paragraphs: [
          "IPS entrega cores fiéis e 178° com leve glow; VA traz contraste 3000:1+; TN prioriza velocidade; OLED apaga pixels pretos por completo."
        ]
      }
    ],
    faqs: [
      { q: "Qual painel tem zero backlight bleed?", a: "Apenas painéis OLED / MicroLED autoemissivos." },
      { q: "Como identificar IPS vs TN?", a: "Olhe uma tela azul bem de baixo: painéis TN invertem as cores rapidamente." },
      { q: "OLED ainda sofre burn-in?", a: "Proteções modernas reduzem muito o risco no uso cotidiano." }
    ]
  }
};

export const guidesId7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Tes Keseragaman Warna & Kecerahan Monitor (2026)",
    metaDescription: "Cara mendeteksi sudut layar redup, pergeseran warna, dan Dirty Screen Effect (DSE) memakai layar abu-abu 18% dan putih penuh.",
    h1: "Panduan Tes Keseragaman Warna & Kecerahan Layar",
    intro: "Monitor baru pun terkadang memiliki kecerahan tidak merata di sudut atau bercak awan (DSE). Layar Abu-abu (#808080) dan Putih mengungkap cacat panel secara akurat.",
    sections: [
      {
        heading: "Pemeriksaan Kisi 9 Zona",
        paragraphs: [
          "Panaskan monitor 20 menit pada kecerahan 50%, lalu periksa keseragaman dari posisi duduk tepat di tengah pada layar Abu-abu."
        ]
      }
    ],
    faqs: [
      { q: "Mengapa memakai warna abu-abu selain putih?", a: "Abu-abu menengah lebih jelas menampakkan pita vertikal OLED dan bercak diffuser LCD." },
      { q: "Berapa batas redup sudut yang wajar?", a: "Penurunan 10–15% di sudut masih normal untuk IPS dan VA." },
      { q: "Bisakah kalibrasi ICC memperbaiki kecerahan sudut?", a: "Tidak, profil perangkat lunak tidak mengubah keseragaman lampu latar." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Tes Kedipan Layar (PWM Flicker) Tanpa Alat Khusus (2026)",
    metaDescription: "Deteksi kedipan PWM tak kasatmata penyebab sakit kepala di laptop dan ponsel dengan kamera HP dan layar putih penuh.",
    h1: "Tes Kedipan PWM & Ketegangan Mata",
    intro: "Sakit kepala saat layar diredupkan sering dipicu kedipan Pulse Width Modulation (PWM). Uji layar Anda dalam 30 detik dengan kamera ponsel.",
    sections: [
      {
        heading: "Cara Menguji dengan Kamera Ponsel",
        paragraphs: [
          "Turunkan kecerahan layar ke 30% pada Layar Putih penuh, lalu arahkan kamera mode Pro dengan shutter 1/2000s. Garis gelap berjalan menandakan kedipan PWM."
        ]
      }
    ],
    faqs: [
      { q: "Mengapa garis gelap muncul saat kecerahan rendah?", a: "Pada 100% LED terus menyala, sedangkan saat diredupkan jeda mati antar pulsa memanjang." },
      { q: "Bagaimana mengurangi kelelahan PWM di layar OLED?", a: "Jaga kecerahan di atas 60% atau aktifkan fitur DC Dimming / Anti-Flicker." },
      { q: "Apakah 144Hz menghilangkan PWM?", a: "Tidak, frekuensi PWM lampu latar berdiri sendiri." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Layar Merah untuk Penglihatan Malam & Astronomi (2026)",
    metaDescription: "Mengapa pengamat bintang dan fotografer memakai layar merah murni (#FF0000) untuk menjaga adaptasi gelap dan rodopsin mata.",
    h1: "Panduan Layar Merah: Penglihatan Malam & Astronomi",
    intro: "Melihat layar putih dalam gelap langsung merusak adaptasi malam mata hingga 30 menit. Cahaya merah murni di atas 630 nm menjaga pigmen rodopsin.",
    sections: [
      {
        heading: "Penggunaan Praktis di Luar Ruangan",
        paragraphs: [
          "Turunkan kecerahan Layar Merah ke 10%–25% di tablet atau HP untuk membaca peta bintang tanpa menyilaukan mata."
        ]
      }
    ],
    faqs: [
      { q: "Berapa lama pemulihan adaptasi gelap setelah kena cahaya putih?", a: "Sekitar 15 hingga 30 menit di kegelapan total." },
      { q: "Apakah OLED lebih unggul dari LCD di malam hari?", a: "Ya, piksel OLED merah tidak memancarkan cahaya bocor putih." },
      { q: "Bisakah kecerahan merah diturunkan langsung di sini?", a: "Ya, gunakan penggeser kecerahan 10%–100%." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Layar Hijau Chroma Key untuk Zoom, OBS & Studio (2026)",
    metaDescription: "Ubah monitor kedua atau iPad menjadi green screen (#00FF00) rapi tanpa pantulan hijau berlebih untuk Zoom dan OBS Studio.",
    h1: "Panduan Green Screen & Chroma Key di Monitor",
    intro: "Monitor kedua atau tablet dengan warna hijau murni #00FF00 ideal untuk merekam produk kecil dan latar Zoom yang bersih.",
    sections: [
      {
        heading: "Menghindari Pantulan Hijau (Color Spill)",
        paragraphs: [
          "Jauhkan objek minimal 40 cm dari layar, atur kecerahan layar hijau ke 60%, dan sorot objek depan dengan cahaya putih terpisah."
        ]
      }
    ],
    faqs: [
      { q: "Mengapa layar hijau tampak putih di webcam?", a: "Kecerahan 100% di ruang gelap membuat sensor kamera overexposed; turunkan ke 60%." },
      { q: "Kapan harus memakai Layar Biru?", a: "Saat merekam tanaman hijau atau pakaian hijau." },
      { q: "Apakah Zoom mendukung latar layar hijau dari monitor?", a: "Ya, centang 'I have a green screen' di pengaturan video Zoom." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Hemat Baterai dengan Layar Hitam di OLED & AMOLED (2026)",
    metaDescription: "Penjelasan teknis bagaimana piksel hitam murni (#000000) menghemat baterai HP dan laptop OLED dibanding layar LCD IPS.",
    h1: "Penghematan Baterai Layar Hitam pada OLED & AMOLED",
    intro: "Pada layar OLED dan AMOLED, warna hitam murni #000000 mematikan arus listrik tiap subpiksel sehingga hemat daya hingga 75% dibanding layar putih.",
    sections: [
      {
        heading: "Perbandingan OLED vs LCD",
        paragraphs: [
          "LCD IPS tetap menyalakan lampu latar putih di belakang kristal, sedangkan OLED benar-benar memutus arus pada piksel #000000."
        ]
      }
    ],
    faqs: [
      { q: "Apakah #000000 lebih hemat dari abu-abu gelap?", a: "Ya, abu-abu gelap (#121212) masih memakai tegangan rendah pada piksel." },
      { q: "Apakah menghemat baterai laptop LCD lama?", a: "Hampir tidak ada pengaruh; turunkan saja slider kecerahan fisik." },
      { q: "Mengapa layar tidak tidur otomatis?", a: "Screen Wake Lock menjaga pengujian aktif selama mode layar penuh." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Fotografi Makro & Produk dengan Pencahayaan Layar (2026)",
    metaDescription: "Manfaatkan tablet atau monitor sebagai softbox cahaya lembut untuk foto jam tangan, perhiasan, dan produk kecil bebas bayangan keras.",
    h1: "Fotografi Produk & Makro Memakai Cahaya Layar",
    intro: "Layar tablet putih atau gradien berfungsi sebagai panel LED difus halus untuk memotret objek mengilap di meja kerja.",
    sections: [
      {
        heading: "Mencegah Pola Moiré Piksel",
        paragraphs: [
          "Angkat produk 3–5 cm di atas akrilik bening agar kisi piksel terblur halus dan atur kecerahan layar 80%–100%."
        ]
      }
    ],
    faqs: [
      { q: "Bagaimana menghilangkan pola piksel iPad di foto?", a: "Lapisi dengan kertas kalkir buram atau akrilik bening berjarak 3 cm." },
      { q: "Suhu warna apa yang cocok untuk foto produk?", a: "Putih murni 6500K atau tambah 20% kehangatan untuk perhiasan." },
      { q: "Haruskah White Balance dikunci?", a: "Ya, atur White Balance manual di kisaran 5500K–6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Kalibrasi White Balance Kamera Memakai Layar Abu-abu 18% (2026)",
    metaDescription: "Atur Custom White Balance dan eksposur kamera atau webcam secara akurat memakai layar abu-abu netral (#808080).",
    h1: "Kalibrasi White Balance dengan Layar Abu-abu 18%",
    intro: "Abu-abu netral sRGB (#808080) menjaga ketiga saluran RGB di tengah histogram untuk mengatur keseimbangan putih kamera secara presisi.",
    sections: [
      {
        heading: "Langkah Kalibrasi",
        paragraphs: [
          "Matikan True Tone dan Night Light, buka Layar Abu-abu (#808080) penuh, dan ambil bidikan referensi Custom White Balance."
        ]
      }
    ],
    faqs: [
      { q: "Mengapa True Tone harus dimatikan dulu?", a: "True Tone menggeser titik putih mengikuti lampu ruangan." },
      { q: "Bisakah mengecek warna layar monitor juga?", a: "Ya, semburat hijau atau merah muda langsung tampak di atas #808080." },
      { q: "Berapa kode HEX tepatnya?", a: "#808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Ergonomi Dual Monitor & Pencahayaan Layar Kedua (2026)",
    metaDescription: "Kurangi ketegangan mata malam hari dengan menjadikan layar kedua sebagai lampu bias lembut atau latar hitam bebas gangguan.",
    h1: "Ergonomi Dual Monitor & Pencahayaan Sekunder",
    intro: "Membiarkan monitor kedua menampilkan Oranye lembut atau Hitam pekat (#000000) menjaga kenyamanan pupil saat bekerja di ruang redup.",
    sections: [
      {
        heading: "Pengaturan Malam Hari yang Nyaman",
        paragraphs: [
          "Gunakan Layar Oranye 25% untuk cahaya hangat atau Layar Hitam agar jendela kerja tidak berantakan akibat mematikan monitor."
        ]
      }
    ],
    faqs: [
      { q: "Mengapa memakai layar hitam daripada mematikan monitor?", a: "Mematikan monitor sering memindahkan susunan jendela di Windows dan macOS." },
      { q: "Warna apa paling nyaman untuk malam hari?", a: "Oranye redup atau tema Kertas hangat." },
      { q: "Seberapa terang layar kedua sebaiknya?", a: "Sama atau lebih redup dari monitor utama." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Cara Memperbaiki Piksel Macet dengan Siklus RGB (2026)",
    metaDescription: "Panduan aman mengatasi subpiksel LCD yang macet merah, hijau, atau biru menggunakan rotasi cepat warna RGB.",
    h1: "Cara Memperbaiki Piksel Macet Memakai Siklus RGB",
    intro: "Titik menyala merah atau hijau sering kali merupakan subpiksel macet yang bisa dipulihkan melalui pergantian cepat warna primer RGB.",
    sections: [
      {
        heading: "Prosedur Tanpa Menekan Layar",
        paragraphs: [
          "Jalankan alat Siklus RGB Layar Penuh selama 20–60 menit tanpa menekan panel dengan jari."
        ]
      }
    ],
    faqs: [
      { q: "Berapa lama siklus RGB perlu dijalankan?", a: "Coba 20–30 menit terlebih dahulu, atau 2–4 jam untuk kasus membandel." },
      { q: "Apakah berhasil untuk piksel mati hitam?", a: "Tidak, piksel hitam total mengalami putus arus fisik." },
      { q: "Apakah aman dilihat terus?", a: "Jika sensitif terhadap kedipan cepat, nyalakan lalu tinggalkan layar sejenak." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Kecerahan Layar & Kenyamanan Mata: Siang vs Malam (2026)",
    metaDescription: "Standar nits ideal untuk kerja siang dan malam menggunakan tes kertas putih agar mata tidak cepat lelah.",
    h1: "Panduan Kecerahan Layar untuk Kenyamanan Mata",
    intro: "Cocokkan tingkat terang Layar Putih dengan selembar kertas putih di meja agar monitor terasa alami, bukan seperti lampu senter.",
    sections: [
      {
        heading: "Acuan Siang & Malam",
        paragraphs: [
          "Gunakan kisaran 120–160 nits di kantor siang hari dan 60–90 nits saat malam, disertai jeda aturan 20-20-20."
        ]
      }
    ],
    faqs: [
      { q: "Apakah slider kecerahan browser memicu PWM?", a: "Tidak, peredupan software tidak mengubah siklus PWM lampu latar." },
      { q: "Apakah mode gelap selalu terbaik?", a: "Di ruangan terang, teks gelap di latar kertas hangat lebih tajam." },
      { q: "Bagaimana posisi monitor terhadap jendela?", a: "Letakkan menyamping 90 derajat dari jendela terang." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Layar Warna & Timer Penuh untuk Fokus Mendalam (2026)",
    metaDescription: "Singkirkan gangguan di monitor kedua memakai tema tenang dan Timer Layar Penuh untuk sesi belajar Pomodoro.",
    h1: "Layar Penuh untuk Fokus Mendalam & Pomodoro",
    intro: "Tutup gangguan notifikasi di monitor kedua dengan tema Angkasa atau Kertas dan jalankan Timer Layar untuk blok kerja 25–50 menit.",
    sections: [
      {
        heading: "Lingkungan Kerja Bebas Distraksi",
        paragraphs: [
          "Padukan tema tenang di layar sekunder bersama penghitung waktu penuh agar perhatian tetap terjaga."
        ]
      }
    ],
    faqs: [
      { q: "Tema mana yang nyaman untuk membaca lama?", a: "Tema Kertas mengurangi silau kontras." },
      { q: "Apakah layar akan tidur saat timer berjalan?", a: "Tidak selama Screen Wake Lock aktif." },
      { q: "Bisakah tetap memutar audio fokus?", a: "Ya, audio tab lain tetap berjalan normal." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Kepadatan Piksel (PPI) & Wallpaper 4K/8K Lossless (2026)",
    metaDescription: "Hitung PPI monitor 1080p, 1440p, 4K, dan 5K serta alasan format PNG tanpa kompresi mencegah garis banding.",
    h1: "Kepadatan Piksel (PPI) & Wallpaper 4K/8K",
    intro: "Kompresi JPG memunculkan cincin warna kasar pada layar 4K tajam. Generator Canvas PNG kami menjaga warna 24-bit murni per piksel.",
    sections: [
      {
        heading: "Skala PPI dan Format PNG",
        paragraphs: [
          "Layar 27 inci 4K mencapai ~163 PPI (5K Retina 218 PPI). Selalu ekspor format PNG untuk latar polos bebas banding."
        ]
      }
    ],
    faqs: [
      { q: "Format mana yang bebas banding di warna gelap?", a: "Selalu pilih PNG lossless." },
      { q: "Ukuran apa untuk layar HP iPhone/Android?", a: "Pilih Potret Ponsel (1080 × 1920)." },
      { q: "Apakah gambar diproses di server?", a: "Tidak, dibuat 100% di memori browser lokal." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "Daftar Periksa 5 Menit: Uji Layar Laptop Sebelum Membeli (2026)",
    metaDescription: "Cek piksel mati, kebocoran lampu latar, kedipan PWM, dan keseragaman warna langsung di toko tanpa pasang aplikasi.",
    h1: "Cara Menguji Layar Laptop & Monitor Sebelum Membeli",
    intro: "Lakukan 5 pengecekan browser cepat ini di toko atau saat membuka kotak unit baru sebelum masa retur habis.",
    sections: [
      {
        heading: "5 Langkah Cepat",
        paragraphs: [
          "1. Tes Piksel Mati di kecerahan 100%. 2. Keseragaman di Layar Abu-abu 50%. 3. Backlight Bleed di Layar Hitam ruang gelap. 4. Cek kamera PWM di kecerahan 30%. 5. Sudut pandang."
        ]
      }
    ],
    faqs: [
      { q: "Bisakah diuji di laptop display toko tanpa install software?", a: "Ya, langsung lewat browser dalam 3 menit." },
      { q: "Berapa piksel rusak untuk klaim garansi?", a: "Banyak merek mensyaratkan 3–5 piksel menurut ISO 9241-307." },
      { q: "Perlukah cek abu-abu di layar OLED?", a: "Ya, untuk melihat garis vertikal atau sisa burn-in." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Perbandingan Jenis Panel: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Beda panel OLED, IPS, VA, dan TN dari rasio kontras, sudut pandang, IPS glow, hingga risiko burn-in.",
    h1: "Perbandingan Panel Layar: OLED, IPS, VA & TN",
    intro: "Memahami perbedaan struktur panel membantu Anda memilih layar yang tepat dan mengetahui jenis pengujian yang relevan.",
    sections: [
      {
        heading: "Karakteristik Setiap Panel",
        paragraphs: [
          "IPS unggul di warna akurat dan sudut 178°; VA memberi kontras gelap 3000:1+; TN cepat namun sudut pandang sempit; OLED mematikan piksel hitam sempurna tanpa bleed."
        ]
      }
    ],
    faqs: [
      { q: "Panel apa yang bebas backlight bleed?", a: "Hanya panel OLED dan MicroLED self-emissive." },
      { q: "Bagaimana membedakan IPS dan TN?", a: "Lihat layar biru penuh dari bawah; warna TN langsung berbalik negatif." },
      { q: "Apakah OLED masih berisiko burn-in?", a: "Fitur pixel shift modern sangat menekannya, namun hindari HUD statis terlalu lama." }
    ]
  }
};
