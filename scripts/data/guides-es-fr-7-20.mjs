// scripts/data/guides-es-fr-7-20.mjs
export const guidesEs7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Prueba de Uniformidad de Color y Brillo del Monitor (2026)",
    metaDescription: "Aprende a detectar desviaciones de brillo, tintes en esquinas y efecto pantalla sucia (DSE) con pantalla gris y blanca completa.",
    h1: "Prueba de Uniformidad de Color y Brillo del Monitor",
    intro: "Incluso los monitores calibrados de fábrica pueden presentar caídas de luminancia en las esquinas, tintes cálidos o fríos en los bordes o bandas nubladas conocidas como efecto de pantalla sucia (DSE). Evaluar el panel con campos de gris neutro y blanco puro permite detectar defectos antes de que expire la garantía.",
    sections: [
      {
        heading: "Qué mide la uniformidad de luminancia y color",
        paragraphs: [
          "La prueba analiza dos factores: si las cuatro esquinas emiten la misma cantidad de nits que el centro y si el punto blanco de 6500K se mantiene estable en toda la superficie sin virajes hacia rosa o verde.",
          "En pantallas LCD con iluminación lateral es común una caída del 10% al 20% en los bordes, mientras que los paneles OLED pueden mostrar ligeras bandas verticales en tonos de gris oscuro al 5%–20%."
        ]
      },
      {
        heading: "Inspección visual en cuadrícula de 9 zonas",
        paragraphs: [
          "Ajusta el brillo entre 120 y 160 nits (40%–60%) y deja calentar el monitor durante 20 minutos. Abre primero nuestra pantalla Gris (#808080) y luego Blanco puro (#FFFFFF) desde el centro exacto para evitar alteraciones por ángulo de visión.",
          "Compara mentalmente las ocho zonas periféricas frente al cuadrado central. Una ligera atenuación en las esquinas es normal; manchas centrales marcadas o franjas de color desiguales justifican un reemplazo."
        ]
      }
    ],
    faqs: [
      { q: "¿Por qué probar uniformidad con gris en lugar de solo blanco?", a: "El blanco satura los subpíxeles al 100% y oculta bandas sutiles. El gris medio (#808080) expone manchas de difusión y bandas verticales con mucha mayor claridad." },
      { q: "¿Qué porcentaje de caída de brillo en esquinas es normal?", a: "Hasta un 10%–15% de atenuación en esquinas entra dentro de la tolerancia estándar de paneles IPS y VA de consumo." },
      { q: "¿El software ICC corrige mala uniformidad del panel?", a: "No, los perfiles ICC ajustan gamma y punto blanco globales, pero solo la compensación hardware de monitores profesionales atenúa zonas individuales." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Test de Parpadeo PWM y Fatiga Visual Sin Hardware (2026)",
    metaDescription: "Detecta el parpadeo invisible PWM de tu portátil o móvil usando la cámara del smartphone y una pantalla blanca pura a bajo brillo.",
    h1: "Test de Parpadeo de Pantalla y Modulación PWM",
    intro: "El dolor de cabeza o escozor ocular al bajar el brillo suele deberse a la modulación por ancho de pulsos (PWM). Puedes comprobar si tu pantalla parpadea en 30 segundos usando nuestro fondo blanco completo y la cámara de tu teléfono.",
    sections: [
      {
        heading: "Cómo funciona el parpadeo PWM y por qué cansa la vista",
        paragraphs: [
          "En lugar de reducir la corriente eléctrica de forma continua (atenuación DC), muchos portátiles y teléfonos OLED apagan y encienden la retroiluminación cientos de veces por segundo.",
          "Cuando bajas el brillo por debajo del 50%, los intervalos de apagado se alargan. Frecuencias por debajo de 1.000 Hz (como 240 Hz o 480 Hz) provocan fatiga ocular y migrañas en usuarios sensibles."
        ]
      },
      {
        heading: "Cómo hacer la prueba con la cámara del móvil",
        paragraphs: [
          "1. Abre la Pantalla Blanca en modo pantalla completa y baja el brillo del monitor o portátil al 25%–35%.",
          "2. Abre el modo Pro o vídeo en cámara lenta de tu smartphone con velocidad de obturación de 1/2000s o superior.",
          "3. Apunta al centro blanco: si ves barras oscuras desplazándose, existe parpadeo PWM; una imagen totalmente uniforme confirma tecnología Flicker-Free."
        ]
      }
    ],
    faqs: [
      { q: "¿Por qué aparecen franjas oscuras solo con brillo bajo?", a: "Al 100% de brillo la luz LED permanece encendida todo el ciclo; al reducir el brillo aumentan los intervalos en negro entre pulsos." },
      { q: "¿Cómo reducir la fatiga PWM en portátiles OLED?", a: "Mantén el brillo físico por encima del 60% o activa el modo DC Dimming / Anti-Flicker en los ajustes del sistema si está disponible." },
      { q: "¿La tasa de refresco (60Hz vs 144Hz) elimina el PWM?", a: "No, la frecuencia PWM de la retroiluminación es independiente de la tasa de refresco de píxeles." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Pantalla Roja para Visión Nocturna, Astronomía y Cuarto Oscuro (2026)",
    metaDescription: "Por qué astrónomos y fotógrafos usan una pantalla roja pura (#FF0000) para leer mapas estelares sin perder la adaptación a la oscuridad.",
    h1: "Guía de Pantalla Roja: Visión Nocturna y Astronomía",
    intro: "Mirar una pantalla blanca normal en la oscuridad destruye en dos segundos hasta 30 minutos de adaptación nocturna ocular. Una pantalla roja pura en modo completo permite consultar cartas celestes o temporizadores protegiendo los bastones retinianos.",
    sections: [
      {
        heading: "Biología de la rodopsina y la luz roja de 630–660 nm",
        paragraphs: [
          "Tras 20 a 40 minutos en oscuridad total, los bastones del ojo acumulan rodopsina multiplicando la sensibilidad a luz tenue. Las longitudes de onda azules y verdes blanquean este pigmento de inmediato.",
          "La luz roja profunda superior a 630 nm queda fuera del pico de absorción de la rodopsina, permitiendo que los conos lean gráficos sin reiniciar tu visión nocturna."
        ]
      },
      {
        heading: "Aplicaciones prácticas bajo cielo nocturno",
        paragraphs: [
          "Observación astronómica: Ajusta el control de brillo entre 10% y 25% junto al telescopio en una tableta para iluminar oculares sin deslumbrar.",
          "En pantallas OLED, el color rojo puro (#FF0000) enciende únicamente los subpíxeles rojos sin fuga blanca residual alrededor del bisel."
        ]
      }
    ],
    faqs: [
      { q: "¿Cuánto tarda en recuperarse la visión nocturna tras ver luz blanca?", a: "Incluso un vistazo breve de dos segundos a una pantalla blanca requiere entre 15 y 30 minutos de oscuridad para regenerar la rodopsina." },
      { q: "¿Es mejor una pantalla OLED para astronomía?", a: "Sí, los paneles OLED emiten únicamente fotones rojos sin retroiluminación blanca trasera." },
      { q: "¿Puedo atenuar aún más el color rojo aquí?", a: "Sí, combina nuestro deslizador de Brillo de Pantalla (10%–100%) con el brillo mínimo de tu sistema operativo." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Iluminación Chroma Key con Pantalla Verde para Zoom y OBS (2026)",
    metaDescription: "Usa un monitor o tablet como pantalla verde chroma key (#00FF00) sin contaminación lumínica ni reflejos en Zoom, OBS y grabación de productos.",
    h1: "Guía de Pantalla Verde y Chroma Key en Zoom y OBS",
    intro: "No siempre necesitas una tela gigante para grabar recortes limpios. Convertir un monitor secundario o iPad en una pantalla verde pura (#00FF00) ofrece fondos uniformes ideales para maquetas móviles, manos u objetos pequeños.",
    sections: [
      {
        heading: "Por qué el verde puro (#00FF00) ofrece el recorte más limpio",
        paragraphs: [
          "Los sensores de cámara utilizan un filtro Bayer con el doble de fotositos verdes que rojos o azules, por lo que el canal verde conserva mayor nitidez y menos ruido digital en transmisiones comprimidas.",
          "Además, el verde neón se sitúa en el extremo opuesto a los tonos de piel humana en la rueda cromática, facilitando recortes limpios en OBS Studio y Zoom."
        ]
      },
      {
        heading: "Evitar el rebote verde y ajustar exposición",
        paragraphs: [
          "Separa el objeto al menos 40 cm de la pantalla verde y reduce el brillo del monitor al 55%–70% para evitar que el sensor queme el verde hacia blanco.",
          "Ilumina el sujeto frontalmente con una fuente blanca independiente (como una pantalla blanca en otro portátil) para lograr separación nítida de bordes."
        ]
      }
    ],
    faqs: [
      { q: "¿Por qué la pantalla verde se ve blanquecina en mi webcam?", a: "Un brillo del 100% en una habitación oscura satura el sensor de la cámara. Reduce el brillo al 60% y bloquea la exposición manual." },
      { q: "¿Cuándo conviene usar pantalla azul en vez de verde?", a: "Usa nuestra Pantalla Azul (#0000FF) siempre que grabes plantas verdes, envases o prendas de color verde." },
      { q: "¿Funciona directamente con el filtro Chroma Key de OBS?", a: "Sí, añade el filtro Chroma Key en OBS sobre tu fuente de cámara y ajusta la similitud suavemente hasta limpiar el fondo." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Ahorro de Batería con Pantalla Negra en OLED y AMOLED (2026)",
    metaDescription: "Explicación técnica de cuánta batería ahorra el negro puro (#000000) en teléfonos y portátiles OLED frente a pantallas LCD IPS tradicionales.",
    h1: "Ahorro de Batería con Pantalla Negra en OLED y AMOLED",
    intro: "¿Ahorra realmente batería mostrar una pantalla completamente negra? Todo depende de la tecnología de tu panel: en pantallas OLED autoemisivas los píxeles negros apagan la corriente eléctrica, reduciendo el consumo de forma drástica.",
    sections: [
      {
        heading: "Diferencia energética entre OLED y LCD retroiluminado",
        paragraphs: [
          "Una pantalla LCD tradicional (IPS, VA o TN) mantiene encendida una barra LED blanca trasera de forma constante; los cristales líquidos solo bloquean el paso de la luz, por lo que el negro apenas ahorra energía.",
          "En pantallas OLED y AMOLED cada píxel emite su propia luz. Al mostrar negro absoluto (#000000), los diodos orgánicos se apagan físicamente, reduciendo el consumo total de la pantalla entre un 40% y un 75%."
        ]
      },
      {
        heading: "Usos prácticos del modo negro completo",
        paragraphs: [
          "Apagar visualmente un segundo monitor OLED durante películas o reproducción de audio sin desconectar cables HDMI ni desordenar ventanas del escritorio.",
          "Verificar fugas de luz (backlight bleed) o píxeles calientes brillantes en habitaciones completamente oscuras."
        ]
      }
    ],
    faqs: [
      { q: "¿El negro #000000 ahorra más que el gris oscuro #121212?", a: "Sí, en OLED incluso el gris oscuro mantiene encendidos los subpíxeles a baja tensión, mientras #000000 corta la corriente por completo." },
      { q: "¿Ahorra batería en un portátil LCD antiguo?", a: "Muy poco; en pantallas LCD solo reducir el nivel físico de retroiluminación disminuye el consumo." },
      { q: "¿Por qué la pantalla no se suspende sola?", a: "Nuestra herramienta activa Screen Wake Lock para pruebas continuas; sal de pantalla completa si deseas que tu sistema suspenda el monitor." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Fotografía Macro y de Producto Usando Iluminación de Pantalla (2026)",
    metaDescription: "Convierte tu iPad o monitor en un softbox difuso o mesa de luz sin parpadeos para fotografiar joyas, relojes y pequeños productos.",
    h1: "Fotografía Macro y de Producto con Luz de Pantalla",
    intro: "Una tableta o monitor mostrando una pantalla blanca, dorada o degradada funciona como un panel LED difuso perfecto y sin puntos calientes para fotografiar relojes, anillos, electrónica y objetos de comercio electrónico.",
    sections: [
      {
        heading: "Ventajas del monitor como micro-softbox de estudio",
        paragraphs: [
          "Los objetos metálicos o de vidrio pequeños necesitan fuentes de luz amplias respecto a su tamaño para crear reflejos suaves y degradados limpios. Un monitor de 24 pulgadas o iPad de 12 pulgadas ofrece difusión uniforme inmediata.",
          "Con el deslizador de Calidez de Luz puedes alternar entre blanco diurno de 6500K y luz cálida de tungsteno de 3000K sin filtros físicos."
        ]
      },
      {
        heading: "Cómo evitar patrón muaré (moiré) y bandas PWM",
        paragraphs: [
          "Eleva el producto 3 a 5 cm sobre acrílico transparente o vidrio para desenfocar la rejilla de píxeles detrás del objeto y evitar franjas arcoíris.",
          "Mantén el brillo de la pantalla entre 80% y 100% para minimizar el parpadeo PWM en velocidades de obturación rápidas."
        ]
      }
    ],
    faqs: [
      { q: "¿Cómo elimino los píxeles visibles al fotografiar sobre un iPad?", a: "Coloca una hoja de papel vegetal o una placa de metacrilato translúcido separada 3 cm de la superficie." },
      { q: "¿Puedo usar dos monitores con iluminación bicolor?", a: "Sí, coloca una pantalla azul fría a un lado y naranja o rosa cálido al lado opuesto para crear luces de contorno cinematográficas." },
      { q: "¿Debo fijar el balance de blancos de la cámara?", a: "Sí, usa Balance de Blancos manual (5500K–6500K) para evitar variaciones cromáticas entre tomas." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Calibración de Balance de Blancos con Pantalla Gris 18% (2026)",
    metaDescription: "Cómo calibrar el balance de blancos personalizado (WB) y exposición en cámaras y webcams usando una pantalla gris neutra (#808080).",
    h1: "Balance de Blancos de Cámara con Pantalla Gris 18%",
    intro: "Las luces mixtas en oficinas confunden el balance de blancos automático (AWB), generando pieles verdosas o amarillentas. Una pantalla gris neutra calibrada (#808080) sitúa la luminancia en el centro del histograma para ajustar el color exacto.",
    sections: [
      {
        heading: "Por qué el gris medio sRGB supera al blanco puro al calibrar",
        paragraphs: [
          "En blanco puro los canales RGB suelen recortarse al 255, ocultando desviaciones entre rojo, verde y azul. El gris medio sRGB (128, 128, 128) mantiene todos los canales en zona lineal.",
          "Antes de usarlo como referencia, desactiva Night Light de Windows, True Tone de macOS y perfiles nocturnos cálidos."
        ]
      },
      {
        heading: "Pasos para fijar el balance de blancos personalizado",
        paragraphs: [
          "1. Pon tu monitor en modo sRGB / 6500K estándar sin filtros cálidos.",
          "2. Abre nuestra Pantalla Gris (#808080) en modo completo y desenfoca ligeramente la lente apuntando al centro.",
          "3. Toma la foto de referencia para Balance de Blancos Personalizado en tu cámara o muestrea con el cuentagotas en tu editor RAW."
        ]
      }
    ],
    faqs: [
      { q: "¿Por qué hay que desactivar True Tone antes de calibrar?", a: "True Tone tiñe la pantalla según la luz de la sala, desplazando la referencia neutra de 6500K." },
      { q: "¿Sirve también para detectar tintes en el propio monitor?", a: "Sí, sobre #808080 cualquier dominante verdosa o rosada del panel resulta evidente al instante." },
      { q: "¿Cuál es el código hexadecimal exacto?", a: "Nuestra herramienta renderiza sRGB puro #808080 (RGB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Ergonomía Dual Monitor y Luz de Sesgo con Segunda Pantalla (2026)",
    metaDescription: "Reduce la fatiga visual nocturna convirtiendo tu segundo monitor o tablet en luz ambiental suave (bias lighting) o fondo negro sin distracciones.",
    h1: "Ergonomía de Doble Monitor y Luz Ambiental Secundaria",
    intro: "Trabajar frente a un monitor brillante en una habitación oscura obliga a las pupilas a contraerse y dilatarse continuamente. Usar una pantalla secundaria inactiva como luz ambiental suave estabiliza la comodidad visual.",
    sections: [
      {
        heading: "Beneficios ergonómicos de la luz de sesgo",
        paragraphs: [
          "Suavizar el contraste extremo entre el monitor principal (150–250 nits) y la pared oscura detrás del escritorio reduce la fatiga ocular y los dolores de cabeza nocturnos.",
          "Por el contrario, dejar abiertas bandejas de correo o pestañas blancas distrae la visión periférica durante bloques de concentración."
        ]
      },
      {
        heading: "Configuraciones recomendadas por horario",
        paragraphs: [
          "De noche: muestra nuestro tema Atardecer o Pantalla Naranja al 20%–35% de brillo en el monitor auxiliar para aportar calidez sin luz azul.",
          "Para cine o enfoque único: activa Pantalla Negra (#000000) a pantalla completa para oscurecer el segundo monitor sin desconectar DisplayPort."
        ]
      }
    ],
    faqs: [
      { q: "¿Es mejor pantalla negra completa que apagar el segundo monitor?", a: "Sí, en Windows y macOS apagar un monitor suele desordenar todas tus ventanas abiertas; la pantalla negra conserva la distribución intacta." },
      { q: "¿Qué color cansa menos la vista de noche?", a: "Naranja tenue o tema Atardecer a bajo brillo minimizan el deslumbramiento azul." },
      { q: "¿Debo igualar el brillo entre ambos monitores?", a: "Mantén el monitor de luz ambiental igual o más tenue que tu pantalla principal (alrededor de 80–120 nits de noche)." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Cómo Reparar Píxeles Atascados con Ciclo de Colores RGB (2026)",
    metaDescription: "Guía paso a paso para reactivar subpíxeles LCD congelados en rojo, verde o azul mediante ciclo rápido RGB sin dañar la matriz.",
    h1: "Cómo Reparar Píxeles Atascados con Ciclo RGB",
    intro: "Un punto fijo rojo, verde o cian en un monitor nuevo suele ser un subpíxel atascado, no un píxel muerto definitivo. Estimular el cristal líquido mediante cambios rápidos RGB logra desbloquear transistores congelados sin riesgo físico.",
    sections: [
      {
        heading: "Diferencia entre píxel atascado (recuperable) y píxel muerto",
        paragraphs: [
          "Un píxel muerto ha perdido la conexión eléctrica y permanece siempre negro; el software no puede repararlo. Un píxel atascado sí recibe corriente pero mantiene su cristal líquido bloqueado en un color.",
          "Alternar rápidamente colores primarios puros aplica transiciones eléctricas máximas que ayudan al cristal a volver a oscilar normalmente."
        ]
      },
      {
        heading: "Procedimiento seguro sin presión física",
        paragraphs: [
          "1. Confirma en el Test de Píxeles Muertos si el punto brilla en un color (atascado) o permanece negro en todos (muerto).",
          "2. Abre la herramienta Ciclo RGB Pantalla Completa con intervalo rápido y deja funcionando entre 20 y 60 minutos sin mirar fijamente el parpadeo.",
          "3. Evita presionar el panel con objetos duros para no dañar la capa polarizadora."
        ]
      }
    ],
    faqs: [
      { q: "¿Cuánto tiempo debo ejecutar el ciclo RGB?", a: "Prueba primero 20–30 minutos y vuelve a comprobar sobre negro puro; en casos persistentes puede requerir 2 a 4 horas." },
      { q: "¿Funciona en píxeles negros completamente muertos?", a: "No, si el punto sigue negro sobre rojo, verde, azul y blanco, el transistor está dañado físicamente." },
      { q: "¿Es seguro mirar el parpadeo continuo?", a: "Si tienes sensibilidad fotosensible, inicia el modo completo y aléjate de la pantalla mientras trabaja." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Brillo de Pantalla y Confort Ocular: Día vs Noche (2026)",
    metaDescription: "Cómo ajustar los nits óptimos del monitor de día y de noche con la prueba de la hoja de papel y regular temperatura de color sin parpadeos.",
    h1: "Guía de Brillo de Pantalla: Calibración Día y Noche",
    intro: "Trabajar al 100% de brillo en un dormitorio oscuro fatiga la vista en minutos, igual que forzar la vista ante reflejos solares. Ajustar la luminancia a la luz ambiente elimina el deslumbramiento.",
    sections: [
      {
        heading: "La regla de la hoja de papel blanca",
        paragraphs: [
          "Sostén una hoja de papel blanco real junto a nuestra Pantalla Blanca: el monitor debe parecer iluminado como el papel bajo la luz de la habitación, nunca brillar como una linterna ni verse gris apagado.",
          "En oficinas iluminadas (300–500 lux), 120 a 160 nits resulta óptimo; de noche conviene bajar a 60–90 nits."
        ]
      },
      {
        heading: "Regla 20-20-20 y temperatura nocturna",
        paragraphs: [
          "Cada 20 minutos descansa mirando un objeto a 6 metros durante 20 segundos. Por la noche, usa nuestro tema Papel o deslizador de calidez para suavizar el espectro azul."
        ]
      }
    ],
    faqs: [
      { q: "¿El deslizador de brillo del navegador provoca parpadeo PWM?", a: "No, la atenuación por software ajusta el nivel RGB sin alterar el ciclo eléctrico de la retroiluminación." },
      { q: "¿El modo oscuro es siempre mejor para los ojos?", a: "En habitaciones muy luminosas, el texto oscuro sobre tono papel suave ofrece mayor agudeza visual; el modo oscuro brilla de noche." },
      { q: "¿Dónde colocar el monitor respecto a ventanas?", a: "Colócalo perpendicular a ventanas brillantes para eliminar reflejos especulares directos." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Pantallas de Color y Temporizador para Enfoque Profundo y Pomodoro (2026)",
    metaDescription: "Elimina distracciones visuales en monitores secundarios usando temas calmados y nuestro Temporizador de Pantalla completa para bloques Pomodoro.",
    h1: "Pantallas Completas para Concentración y Pomodoro",
    intro: "Las notificaciones y pestañas visibles en un monitor secundario rompen la concentración constantemente. Convertir la segunda pantalla en un color ambiental tranquilo junto a un temporizador minimalista protege tu flujo de trabajo.",
    sections: [
      {
        heading: "Reducir el ruido visual periférico",
        paragraphs: [
          "Estudios de atención muestran que incluso ver un icono de correo sin leer en el rabillo del ojo reduce el rendimiento cognitivo.",
          "Lanzar nuestro tema Espacio, Papel o Pantalla Negra en pantalla completa oculta todo el escritorio secundario al instante."
        ]
      },
      {
        heading: "Bloques Pomodoro con Temporizador de Pantalla",
        paragraphs: [
          "Usa nuestra herramienta Temporizador de Pantalla para fijar sesiones de 25 o 50 minutos con aviso visual limpio al terminar el bloque de estudio o programación."
        ]
      }
    ],
    faqs: [
      { q: "¿Qué color ayuda más a mantener la calma al estudiar?", a: "El tema Papel Natural o Cielo Azul suave favorece sesiones largas sin fatiga visual." },
      { q: "¿Se suspende la pantalla durante un bloque de 60 minutos?", a: "No mientras Screen Wake Lock permanezca activo en la pestaña." },
      { q: "¿Puedo escuchar música en otra pestaña?", a: "Sí, el modo pantalla completa no interfiere con el audio en segundo plano." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Densidad de Píxeles (PPI) y Fondos Sin Compresión 4K/8K (2026)",
    metaDescription: "Aprende a calcular los PPI de monitores 1080p, 1440p, 4K y 5K Retina y por qué el formato PNG sin pérdida evita bandas de color.",
    h1: "Densidad de Píxeles (PPI) y Fondos 4K/8K",
    intro: "¿Por qué los fondos JPG comprimidos muestran anillos escalonados (banding) en monitores 4K y Retina? Entender los píxeles por pulgada y exportar en PNG sRGB sin compresión garantiza fondos impecables.",
    sections: [
      {
        heading: "Comparativa de densidad PPI según tamaño",
        paragraphs: [
          "Un monitor 1080p de 24 pulgadas ofrece unos 92 PPI; un 1440p de 27 pulgadas alcanza 109 PPI, mientras un 4K de 27 pulgadas sube a 163 PPI y un 5K Retina llega a 218 PPI.",
          "Escalar imágenes comprimidas en pantallas de alta densidad resalta artefactos de compresión."
        ]
      },
      {
        heading: "PNG sin compresión vs JPEG",
        paragraphs: [
          "El submuestreo cromático de JPEG degrada superficies lisas. Nuestro generador HTML5 Canvas exporta PNG de 24 bits directamente desde memoria en 1080p, 2K, 4K, 5K, 8K y formato móvil."
        ]
      }
    ],
    faqs: [
      { q: "¿Qué formato evita anillos en fondos oscuros?", a: "Elige siempre PNG sin pérdida para fondos negros o de colores sólidos." },
      { q: "¿Qué tamaño usar para iPhone o Android?", a: "Selecciona Móvil Vertical (1080 × 1920, relación 9:16)." },
      { q: "¿Los fondos se comprimen en algún servidor?", a: "No, se generan íntegramente en la memoria local de tu navegador." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "Checklist de 5 Minutos para Probar Pantallas Antes de Comprar (2026)",
    metaDescription: "Lista práctica para revisar en tienda o al recibir un portátil nuevo: píxeles muertos, fugas de luz, parpadeo PWM y uniformidad del panel.",
    h1: "Cómo Probar Pantallas de Portátiles y Monitores Antes de Comprar",
    intro: "Detectar un píxel atascado o una fuga de luz severa tras vencer el plazo de devolución es un problema costoso. Ejecuta esta revisión rápida de 5 minutos directamente desde el navegador en la tienda o al desembalar.",
    sections: [
      {
        heading: "Comprobación 1–3: Píxeles, Uniformidad y Fugas de Luz",
        paragraphs: [
          "1. Píxeles: abre el Test de Píxeles Muertos al 100% de brillo y revisa rojo, verde, azul, blanco y negro esquina a esquina.",
          "2. Uniformidad: abre Gris (#808080) al 50% de brillo buscando tintes verdosos o bandas nubladas.",
          "3. Fugas de luz: en una zona oscura muestra Negro (#000000) y comprueba si hay focos intensos pegados al marco."
        ]
      },
      {
        heading: "Comprobación 4–5: Parpadeo PWM y Ángulos de Visión",
        paragraphs: [
          "Baja el brillo al 30% sobre fondo blanco y enfoca con la cámara del móvil a velocidad alta para descartar franjas PWM. Inclina la pantalla 30 grados para evaluar si conserva contraste."
        ]
      }
    ],
    faqs: [
      { q: "¿Puedo probar un portátil de exposición sin instalar programas?", a: "Sí, basta abrir TheWhiteScreen.org en cualquier navegador en menos de 3 minutos." },
      { q: "¿Cuántos píxeles cubre la garantía del fabricante?", a: "Muchas marcas exigen de 3 a 5 píxeles bajo norma ISO 9241-307, por lo que conviene detectar fallos durante los 14 días de devolución de tienda." },
      { q: "¿Conviene probar el gris también en OLED?", a: "Sí, el gris revela uniformidad y posibles marcas de exposición en unidades abiertas." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Tipos de Paneles Comparados: OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Comparativa técnica entre OLED, IPS, VA y TN: contraste nativo, ángulos de visión, IPS glow, burn-in y pruebas recomendadas para cada panel.",
    h1: "Comparativa de Paneles de Pantalla: OLED vs IPS vs VA vs TN",
    intro: "Elegir entre OLED, IPS, VA o TN implica compensaciones reales en negros profundos, fidelidad de color, ángulos de visión y durabilidad. Conocer tu tecnología te indica qué pruebas priorizar.",
    sections: [
      {
        heading: "Arquitectura óptica de cada tecnología",
        paragraphs: [
          "IPS: ofrece excelente fidelidad sRGB/DCI-P3 y ángulos de 178°, con contraste cercano a 1.000:1 y brillo característico IPS glow en esquinas oscuras.",
          "VA: alcanza contrastes de 3.000:1–5.000:1 ideales para cine en sala oscura, con ángulos laterales algo más cerrados.",
          "TN: respuesta rápida económica, pero sufre fuerte inversión cromática al mirar desde abajo.",
          "OLED / AMOLED: cada subpíxel emite su propia luz sin retroiluminación, logrando negro #000000 absoluto y cero fugas de luz."
        ]
      },
      {
        heading: "Qué test realizar según tu panel",
        paragraphs: [
          "Para monitores IPS prioriza Fugas de Luz y Uniformidad; para VA comprueba ángulos en Gris; para OLED realiza periódicamente nuestro Test de Burn-In OLED."
        ]
      }
    ],
    faqs: [
      { q: "¿Qué panel tiene cero fugas de luz (backlight bleed)?", a: "Únicamente los paneles autoemisivos OLED / MicroLED carecen de retroiluminación trasera." },
      { q: "¿Cómo saber si un portátil usa IPS o TN?", a: "Abre una pantalla azul o blanca completa y mira desde un ángulo vertical pronunciado: un panel TN invierte los colores de inmediato." },
      { q: "¿Sigue siendo un riesgo el burn-in en OLED?", a: "Los sistemas modernos desplazan píxeles para protegerlos, pero conviene evitar barras estáticas al brillo máximo." }
    ]
  }
};

export const guidesFr7To20 = {
  'monitor-color-luminance-uniformity-test': {
    title: "Test d’Uniformité des Couleurs et Luminance d’Écran (2026)",
    metaDescription: "Comment tester la répartition de luminosité, les dérives de teinte et l’effet écran sale (DSE) avec des écrans gris neutre et blanc pur.",
    h1: "Test d’Uniformité de Couleur et Luminosité du Moniteur",
    intro: "Même les écrans calibrés en usine peuvent souffrir d’assombrissement dans les coins, de dominantes rosées/vertes ou d’un aspect nuageux (Dirty Screen Effect). Tester votre dalle en gris neutre et blanc plein écran révèle ces écarts avant la fin du délai de retour.",
    sections: [
      {
        heading: "Ce que mesure l’uniformité de dalle",
        paragraphs: [
          "Le contrôle vérifie la constance de la luminance (nits entre le centre et les quatre coins) et de la température de couleur (stabilité autour de 6500K sans dérive latérale).",
          "Les moniteurs LCD à rétroéclairage latéral perdent souvent 10% à 20% de luminosité dans les angles, tandis que certains OLED affichent de fines bandes verticales sur gris très sombres."
        ]
      },
      {
        heading: "Procédure d’inspection en 9 zones",
        paragraphs: [
          "Réglez votre écran à luminosité confortable (40%–60%) et laissez chauffer 20 minutes. Affichez d’abord l’Écran Gris (#808080) puis l’Écran Blanc en restant bien face au centre.",
          "Comparez les 8 zones périphériques au centre : une légère baisse aux coins est normale, mais des taches sombres marquées ou bandes roses justifient un échange."
        ]
      }
    ],
    faqs: [
      { q: "Pourquoi tester avec du gris plutôt que du blanc seul ?", a: "Le blanc sature les sous-pixels à 100% et masque les légères bandes. Le gris moyen (#808080) révèle immédiatement l’effet DSE." },
      { q: "Quelle variation de luminosité est tolérable ?", a: "Une baisse de 10% à 15% dans les coins reste normale sur un moniteur IPS ou VA grand public." },
      { q: "Un profil ICC corrige-t-il une mauvaise uniformité ?", a: "Non, un profil logiciel ajuste la courbe globale ; seule une compensation matérielle dédiée égalise les zones." }
    ]
  },
  'screen-flicker-pwm-eye-strain-test': {
    title: "Test de Scintillement PWM et Fatigue Oculaire Sans Matériel (2026)",
    metaDescription: "Détectez le scintillement PWM invisible de votre PC portable ou smartphone grâce à la caméra de votre téléphone et un écran blanc pur.",
    h1: "Test de Scintillement d’Écran & Modulation PWM",
    intro: "Des maux de tête ou yeux secs à faible luminosité proviennent souvent d’un rétroéclairage à modulation de largeur d’impulsion (PWM). Vérifiez si votre dalle scintille en 30 secondes avec votre smartphone.",
    sections: [
      {
        heading: "Comprendre le scintillement PWM",
        paragraphs: [
          "Plutôt que d’abaisser le courant de façon continue (DC dimming), de nombreux écrans OLED et PC économiques allument et éteignent les LED des centaines de fois par seconde.",
          "Sous 50% de luminosité, les intervalles noirs s’allongent ; en dessous de 1 000 Hz, les yeux sensibles perçoivent une fatigue rapide."
        ]
      },
      {
        heading: "Méthode de détection par caméra",
        paragraphs: [
          "1. Affichez l’Écran Blanc en plein écran et baissez la luminosité du moniteur testé vers 25%–35%.",
          "2. Réglez l’appareil photo de votre smartphone en mode Pro à 1/2000s (ou ralenti 240 i/s) et filmez l’écran blanc.",
          "3. L’apparition de bandes noires mobiles confirme un scintillement PWM ; une image uniforme atteste d’un contrôle DC sans scintillement."
        ]
      }
    ],
    faqs: [
      { q: "Pourquoi les bandes noires apparaissent-elles surtout à basse luminosité ?", a: "À 100%, les LED restent allumées en continu ; baisser la luminosité allonge les coupures entre impulsions." },
      { q: "Comment limiter la fatigue PWM sur OLED ?", a: "Conservez la luminosité matérielle au-dessus de 60% ou activez l’option Anti-Scintillement / DC Dimming si le constructeur la propose." },
      { q: "Le 144Hz supprime-t-il le PWM ?", a: "Non, la fréquence PWM du rétroéclairage est indépendante de la fréquence de rafraîchissement." }
    ]
  },
  'red-screen-night-vision-astronomy-guide': {
    title: "Écran Rouge pour Vision Nocturne, Astronomie et Labo Photo (2026)",
    metaDescription: "Pourquoi astronomes et photographes utilisent un écran rouge pur (#FF0000) pour préserver leur adaptation nocturne et la rhodopsine.",
    h1: "Guide Écran Rouge : Vision Nocturne et Astronomie",
    intro: "Consulter une carte du ciel sur un écran blanc détruit instantanément jusqu’à 30 minutes d’adaptation à l’obscurité. Un écran rouge pur plein écran protège la sensibilité de vos bâtonnets rétiniens.",
    sections: [
      {
        heading: "Biologie de la vision scotopique et lumière rouge > 630 nm",
        paragraphs: [
          "Dans le noir complet, les bâtonnets accumulent la rhodopsine pour amplifier la sensibilité nocturne. Les longueurs d’onde bleues et vertes détruisent ce pigment en une fraction de seconde.",
          "Le rouge profond (#FF0000) au-delà de 630 nm préserve la rhodopsine tout en laissant les cônes lire cartes et réglages."
        ]
      },
      {
        heading: "Usages en astronomie et chambre noire",
        paragraphs: [
          "Utilisez l’Écran Rouge entre 10% et 25% de luminosité sur tablette près du télescope ; sur OLED, seuls les sous-pixels rouges s’illuminent sans aucune fuite blanche."
        ]
      }
    ],
    faqs: [
      { q: "Combien de temps faut-il pour retrouver sa vision nocturne après une lumière blanche ?", a: "Même deux secondes devant un téléphone blanc imposent 15 à 30 minutes pour régénérer la rhodopsine." },
      { q: "L’OLED est-il supérieur au LCD la nuit ?", a: "Oui, car le LCD conserve un rétroéclairage blanc derrière le filtre alors que l’OLED n’émet que des photons rouges." },
      { q: "Puis-je réduire encore l’intensité dans l’outil ?", a: "Oui, combinez le curseur de luminosité intégré (10%–100%) avec le réglage minimal de votre appareil." }
    ]
  },
  'green-screen-lighting-zoom-streaming': {
    title: "Éclairage Fond Vert Chroma Key pour Zoom et OBS (2026)",
    metaDescription: "Utilisez un moniteur ou iPad en écran vert (#00FF00) pour des incrustations nettes sans reflets verts dans Zoom, OBS Studio et studio photo.",
    h1: "Guide Fond Vert & Incrustation Chroma Key sur Moniteur",
    intro: "Un deuxième moniteur ou une tablette affichant un vert pur #00FF00 constitue un fond d’incrustation parfaitement plat et lumineux pour filmer objets, mains ou maquettes devant votre webcam.",
    sections: [
      {
        heading: "Pourquoi le vert #00FF00 produit une découpe précise",
        paragraphs: [
          "Les capteurs Bayer enregistrent deux fois plus d’informations vertes que rouges ou bleues, réduisant le bruit de compression vidéo.",
          "Opposé aux tons chair humains, ce vert permet à OBS et Zoom d’isoler proprement les contours sans ronger le sujet."
        ]
      },
      {
        heading: "Éviter les débordements verts",
        paragraphs: [
          "Placez l’objet à au moins 40 cm de l’écran vert, abaissez la luminosité du fond vers 60% pour éviter la surexposition, et éclairez le sujet séparément avec une lumière blanche neutre."
        ]
      }
    ],
    faqs: [
      { q: "Pourquoi mon fond vert apparaît-il blanc à la webcam ?", a: "À 100% de luminosité dans une pièce sombre, l’exposition automatique sature le capteur : réglez l’écran à 60%." },
      { q: "Quand préférer un écran bleu ?", a: "Passez à notre Écran Bleu (#0000FF) pour filmer des plantes ou objets verts." },
      { q: "Zoom accepte-t-il un moniteur comme fond vert ?", a: "Oui, cochez « J’ai un écran vert » dans les réglages vidéo Zoom et cliquez sur la zone verte du moniteur." }
    ]
  },
  'black-screen-battery-savings-oled-amoled': {
    title: "Économie de Batterie avec Écran Noir sur OLED et AMOLED (2026)",
    metaDescription: "Analyse technique des gains d’autonomie avec le noir pur (#000000) sur smartphones et PC OLED comparés aux dalles LCD IPS.",
    h1: "Économie de Batterie sur OLED avec un Écran Noir",
    intro: "Afficher un écran noir prolonge-t-il vraiment l’autonomie ? Sur dalle OLED ou AMOLED, le noir absolu #000000 coupe électriquement chaque diode, réduisant nettement la consommation.",
    sections: [
      {
        heading: "OLED auto-émissif contre LCD rétroéclairé",
        paragraphs: [
          "Sur LCD IPS/VA, la barre LED blanche reste allumée en permanence derrière les cristaux fermés : le gain électrique est quasiment nul.",
          "Sur OLED, les pixels noirs (#000000) ne consomment plus de courant, abaissant la consommation d’affichage de 40% à 75% par rapport au blanc."
        ]
      },
      {
        heading: "Utilisations pratiques",
        paragraphs: [
          "Assombrir un deuxième moniteur OLED durant un film ou une écoute audio sans débrancher les câbles, ou inspecter les fuites de lumière dans le noir."
        ]
      }
    ],
    faqs: [
      { q: "Le noir #000000 économise-t-il plus que le gris très sombre ?", a: "Oui, même #121212 maintient les sous-pixels sous tension, tandis que #000000 les éteint totalement." },
      { q: "Un écran noir économise-t-il sur un vieux PC LCD ?", a: "Très peu : seule la baisse du rétroéclairage matériel réduit la consommation sur LCD." },
      { q: "Pourquoi l’écran reste-t-il allumé ?", a: "Notre application active Wake Lock pour les tests ; quittez le plein écran pour laisser agir la veille système." }
    ]
  },
  'macro-product-photography-screen-lighting': {
    title: "Photographie Macro & Produit avec Éclairage d’Écran (2026)",
    metaDescription: "Transformez votre iPad ou moniteur en boîte à lumière diffuse sans points chauds pour photographier montres, bijoux et petits objets.",
    h1: "Photo Macro & Produit avec Boîte à Lumière d’Écran",
    intro: "Un iPad ou un moniteur plein écran blanc, doré ou dégradé agit comme un panneau LED ultra-diffus pour réussir des clichés e-commerce et macro sans matériel de studio coûteux.",
    sections: [
      {
        heading: "Micro-softbox intégrée et contrôle de température",
        paragraphs: [
          "Une large surface lumineuse adoucit les reflets sur le métal et le verre. Grâce au curseur de chaleur intégré, passez instantanément d’un blanc jour 6500K à une lueur dorée 3000K."
        ]
      },
      {
        heading: "Supprimer l’effet moiré et le scintillement",
        paragraphs: [
          "Surélevez le sujet de 3 à 5 cm sur une plaque acrylique pour flouter la grille de pixels et réglez la luminosité à 80%–100%."
        ]
      }
    ],
    faqs: [
      { q: "Comment éviter de voir les pixels sous l’objet ?", a: "Intercalez un papier calque dépoli ou surélevez l’objet de quelques centimètres sur du verre." },
      { q: "Peut-on combiner deux écrans colorés ?", a: "Oui, placez un écran bleu d’un côté et rose ou orange de l’autre pour un éclairage studio bicolore." },
      { q: "Faut-il verrouiller la balance des blancs ?", a: "Oui, réglez la balance des blancs manuellement vers 5500K–6500K." }
    ]
  },
  'camera-white-balance-calibration-gray-screen': {
    title: "Calibration Balance des Blancs Caméra avec Écran Gris 18% (2026)",
    metaDescription: "Réglez manuellement la balance des blancs et l’exposition de votre appareil photo ou webcam à l’aide d’un écran gris neutre calibré (#808080).",
    h1: "Calibration Balance des Blancs avec Écran Gris 18%",
    intro: "Les éclairages mixtes perturbent la balance des blancs automatique des webcams et boîtiers photo. Un champ gris neutre #808080 place l’histogramme au centre pour neutraliser toute dérive verte ou jaune.",
    sections: [
      {
        heading: "Pourquoi le gris moyen surpasse le blanc pour calibrer",
        paragraphs: [
          "Sur fond blanc, les capteurs saturent à 255. Le gris sRGB (128, 128, 128) maintient les trois canaux RVB au centre pour révéler la moindre dominante colorée.",
          "Désactivez au préalable True Tone, Night Shift et l’éclairage nocturne Windows."
        ]
      },
      {
        heading: "Procédure en 3 étapes",
        paragraphs: [
          "Réglez votre écran en mode sRGB 6500K, ouvrez l’Écran Gris plein écran et réalisez une mesure de balance personnalisée sur la zone centrale légèrement défocalisée."
        ]
      }
    ],
    faqs: [
      { q: "Pourquoi désactiver True Tone avant de calibrer ?", a: "True Tone réchauffe l’affichage selon la pièce et fausse la référence neutre à 6500K." },
      { q: "Ce test révèle-t-il aussi les défauts du moniteur ?", a: "Oui, toute teinte rosée ou verdâtre de la dalle devient immédiatement visible sur gris neutre." },
      { q: "Quel est le code hexadécimal affiché ?", a: "L’outil génère exactement #808080 (RVB 128, 128, 128)." }
    ]
  },
  'dual-monitor-ergonomics-secondary-screen-light': {
    title: "Ergonomie Double Écran & Éclairage d’Ambiance Secondaire (2026)",
    metaDescription: "Réduisez la fatigue visuelle nocturne en transformant votre second écran en éclairage d’ambiance doux (bias light) ou en fond noir sans distraction.",
    h1: "Ergonomie Double Écran & Éclairage Secondaire",
    intro: "Travailler tard devant un écran vif dans une pièce sombre fatigue rapidement les pupilles. Utiliser un second écran ou une tablette comme lumière d’ambiance douce stabilise le confort oculaire.",
    sections: [
      {
        heading: "Adoucir le contraste nocturne",
        paragraphs: [
          "Afficher le thème Coucher de Soleil ou Écran Orange à 25% de luminosité sur un moniteur latéral réduit l’écart brutal avec les murs sombres.",
          "Pour regarder un film sur l’écran principal, basculez l’écran secondaire sur Noir Pur (#000000) sans perturber la disposition de vos fenêtres."
        ]
      }
    ],
    faqs: [
      { q: "Pourquoi préférer l’Écran Noir plutôt que d’éteindre le moniteur ?", a: "Éteindre un moniteur DisplayPort réorganise souvent les fenêtres sous Windows et macOS ; l’écran noir conserve tout en place." },
      { q: "Quelle couleur repose le mieux la vue le soir ?", a: "L’orange chaud ou le thème Papier à faible luminosité." },
      { q: "Faut-il aligner la luminosité des deux écrans ?", a: "Gardez l’écran d’ambiance plus doux que l’écran principal la nuit." }
    ]
  },
  'fix-stuck-pixels-rgb-screen-cycling': {
    title: "Réparer un Pixel Bloqué par Cyclage RVB Plein Écran (2026)",
    metaDescription: "Méthode logicielle sans danger pour débloquer les sous-pixels LCD figés en rouge, vert ou bleu grâce au cyclage rapide RVB.",
    h1: "Comment Débloquer un Pixel Figé par Cyclage RVB",
    intro: "Un point rouge, vert ou cyan figé est souvent un sous-pixel bloqué encore alimenté électriquement. Alterner rapidement les couleurs primaires stimule le cristal liquide pour lui redonner sa mobilité.",
    sections: [
      {
        heading: "Pixel bloqué récupérable contre pixel mort",
        paragraphs: [
          "Un pixel toujours noir a perdu son transistor (irrécupérable par logiciel). Un pixel lumineux bloqué sur une couleur primaire répond souvent en 20 à 60 minutes de cyclage RVB.",
          "N’appuyez jamais fort avec les doigts au risque d’endommager la matrice."
        ]
      }
    ],
    faqs: [
      { q: "Combien de temps lancer le cycle RVB ?", a: "Essayez 20 à 30 minutes puis contrôlez sur fond noir ; certains pixels demandent 2 à 4 heures." },
      { q: "Est-ce efficace sur un pixel totalement noir ?", a: "Non, un pixel noir sur toutes les couleurs primaires est un défaut matériel permanent." },
      { q: "Y a-t-il des précautions visuelles ?", a: "En cas de photosensibilité, lancez l’outil en plein écran et éloignez-vous du moniteur." }
    ]
  },
  'screen-brightness-eye-comfort-day-night': {
    title: "Luminosité d’Écran & Confort Visuel Jour/Nuit (2026)",
    metaDescription: "Comment régler vos nits selon la lumière de la pièce avec le test de la feuille blanche et protéger vos yeux le soir.",
    h1: "Réglage Luminosité & Confort des Yeux : Jour et Nuit",
    intro: "Un écran réglé à 100% dans le noir ou trop faible en plein jour fatigue rapidement les yeux. Caler la luminance sur l’éclairage ambiant élimine cet effort inutile.",
    sections: [
      {
        heading: "Le test comparatif de la feuille de papier",
        paragraphs: [
          "Placez une feuille blanche à côté de notre Écran Blanc : l’écran doit paraître aussi lumineux que le papier sous la lumière de votre bureau (environ 120–160 nits en journée, 60–90 nits le soir).",
          "Appliquez la règle 20-20-20 et basculez vers le thème Papier ou curseur chaud après le coucher du soleil."
        ]
      }
    ],
    faqs: [
      { q: "Le curseur de luminosité logiciel ajoute-t-il du PWM ?", a: "Non, il module les niveaux RVB sans modifier la fréquence électrique du rétroéclairage." },
      { q: "Le mode sombre est-il toujours supérieur ?", a: "En plein jour, un fond papier chaud clair offre souvent une lecture plus nette ; le mode sombre excelle la nuit." },
      { q: "Comment placer l’écran face aux fenêtres ?", a: "Positionnez l’écran perpendiculairement aux fenêtres pour éviter les reflets directs." }
    ]
  },
  'fullscreen-color-screens-deep-focus-pomodoro': {
    title: "Écrans Colorés & Minuteur pour Concentration Pomodoro (2026)",
    metaDescription: "Supprimez le désordre visuel sur un second écran avec des thèmes apaisants et notre minuteur plein écran sans distraction.",
    h1: "Écrans Plein Écran pour Concentration Profonde & Pomodoro",
    intro: "Les onglets ouverts et notifications latérales fragmentent l’attention. Afficher un thème calme ou un minuteur plein écran transforme un écran secondaire en zone de calme.",
    sections: [
      {
        heading: "Éliminer les distractions visuelles périphériques",
        paragraphs: [
          "Utilisez nos thèmes Espace, Papier ou Écran Noir sur le deuxième moniteur pendant vos sessions de travail, et lancez le Minuteur d’Écran pour structurer des blocs Pomodoro de 25 ou 50 minutes."
        ]
      }
    ],
    faqs: [
      { q: "Quel thème favorise la lecture prolongée ?", a: "Le thème Papier Naturel réduit l’éblouissement durant les longues sessions." },
      { q: "L’écran se met-il en veille pendant le minuteur ?", a: "Non, tant que Screen Wake Lock reste actif." },
      { q: "Puis-je écouter de la musique dans un autre onglet ?", a: "Oui, l’affichage plein écran n’interrompt pas l’audio." }
    ]
  },
  'monitor-pixel-density-ppi-4k-8k-wallpapers': {
    title: "Densité de Pixels (PPI) & Fonds d’Écran 4K/8K Sans Perte (2026)",
    metaDescription: "Calculer les PPI des moniteurs 1080p, 1440p, 4K et 5K Retina et éviter le banding couleur grâce aux exports PNG sans compression.",
    h1: "Densité de Pixels (PPI) et Fonds d’Écran 4K/8K",
    intro: "Les images JPEG compressées créent souvent des cercles de dégradés disgracieux sur les dalles 4K et Retina. Le rendu local en PNG 24 bits préserve une pureté pixel par pixel.",
    sections: [
      {
        heading: "Comprendre les PPI selon la diagonale",
        paragraphs: [
          "Un écran 24\" 1080p affiche ~92 PPI, un 27\" 1440p atteint ~109 PPI, un 27\" 4K grimpe à 163 PPI et un 27\" 5K Retina atteint 218 PPI. Exporter en PNG sans compression via notre outil Canvas évite tout artefact."
        ]
      }
    ],
    faqs: [
      { q: "Quel format évite le banding sur fond noir ?", a: "Utilisez toujours le format PNG sans compression." },
      { q: "Quelle résolution choisir pour iPhone ?", a: "Sélectionnez Mobile Portrait (1080 × 1920)." },
      { q: "Les fichiers sont-ils traités sur un serveur ?", a: "Non, tout est généré localement dans votre navigateur." }
    ]
  },
  'how-to-test-laptop-displays-before-buying': {
    title: "Checklist 5 Minutes : Tester un PC Portable Avant Achat (2026)",
    metaDescription: "Vérifiez pixels morts, fuites de lumière, scintillement PWM et uniformité en magasin ou au déballage en moins de 5 minutes.",
    h1: "Tester l’Écran d’un PC Portable Avant Achat (Checklist)",
    intro: "Vérifier un écran neuf avant expiration du délai de rétractation évite de conserver un pixel mort ou un backlight bleed gênant. Suivez ces 5 contrôles rapides dans le navigateur.",
    sections: [
      {
        heading: "Les 5 contrôles essentiels",
        paragraphs: [
          "1. Pixels morts (Test Pixels Morts à 100% sur RVB/Blanc/Noir). 2. Uniformité (Écran Gris à 50%). 3. Fuites de lumière (Écran Noir dans la pénombre). 4. Scintillement PWM (caméra smartphone à 30% de luminosité). 5. Angles de vision."
        ]
      }
    ],
    faqs: [
      { q: "Puis-je lancer ces tests sur un PC de démonstration en magasin ?", a: "Oui, aucun téléchargement n’est nécessaire." },
      { q: "Que couvrent généralement les garanties constructeur ?", a: "La norme ISO 9241-307 exige souvent 3 à 5 pixels défectueux ; le droit de retour magasin sous 14 jours est donc plus protecteur." },
      { q: "Faut-il aussi tester le gris sur OLED ?", a: "Oui, cela détecte les traces de marquage ou bandes verticales." }
    ]
  },
  'display-panel-types-oled-ips-va-tn-comparison': {
    title: "Comparatif des Dalles : OLED vs IPS vs VA vs TN (2026)",
    metaDescription: "Différences techniques entre dalles OLED, IPS, VA et TN : contraste, angles de vision, IPS glow, risque de marquage et tests adaptés.",
    h1: "Comparatif des Dalles d’Écran : OLED, IPS, VA et TN",
    intro: "Chaque technologie d’écran impose des compromis précis entre noirs profonds, justesse colorimétrique et réactivité. Comprendre votre dalle aide à interpréter les résultats de vos tests.",
    sections: [
      {
        heading: "Fonctionnement optique de chaque technologie",
        paragraphs: [
          "IPS : couleurs fidèles et larges angles de 178°, contraste ~1 000:1 avec léger IPS glow. VA : noirs profonds (3 000:1+) mais angles plus étroits. TN : rapide et économique mais forte inversion verticale. OLED : contraste infini sans rétroéclairage ni fuite de lumière."
        ]
      }
    ],
    faqs: [
      { q: "Quelle dalle ne présente aucune fuite de rétroéclairage ?", a: "Uniquement l’OLED / MicroLED auto-émissif." },
      { q: "Comment savoir si mon PC est IPS ou TN ?", a: "Regardez un écran bleu plein écran par en dessous : une dalle TN inverse brutalement les couleurs." },
      { q: "Le burn-in OLED reste-t-il fréquent ?", a: "Les protections modernes le réduisent fortement en usage normal, mais variez les interfaces statiques." }
    ]
  }
};
