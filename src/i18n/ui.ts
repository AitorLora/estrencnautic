export const LOCALES = ['es', 'en', 'de', 'it'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABEL: Record<Locale, string> = {
  es: 'ES',
  en: 'EN',
  de: 'DE',
  it: 'IT',
};

// hreflang / <html lang> codes
export const HREFLANG: Record<Locale, string> = {
  es: 'es-ES',
  en: 'en',
  de: 'de',
  it: 'it',
};

// Path prefix for each locale ("" = Spanish default at root).
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const base = locale === 'es' ? '' : `/${locale}`;
  return `${base}/${clean}`.replace(/\/+$/, '') || '/';
}

export const ui = {
  es: {
    meta: {
      title: "Es Trenc Nautic — Alquiler de Barcos · S'Estanyol · Mallorca",
      description:
        "Alquiler de barcos sin licencia en S'Estanyol, Mallorca. Descubre Es Trenc, Cala Pi y las calas más bonitas del sur de Mallorca.",
    },
    nav: { fleet: 'Nuestra Flota', destinations: 'Destinos', book: 'Reservar', cta: 'WhatsApp' },
    hero: {
      tag: "S'Estanyol · Mallorca",
      titleA: 'Tu día perfecto',
      titleB: 'en el mar',
      sub: "Explora las aguas turquesas del sur de Mallorca. Sin licencia, sin experiencia previa. Salimos desde S'Estanyol, a 5 minutos de Es Trenc.",
      btnBoats: 'Ver embarcaciones',
      btnBook: 'Reservar ahora',
    },
    trust: [
      { strong: 'Sin licencia', span: 'apto para todos' },
      { strong: 'Briefing 30 min', span: 'sales con confianza' },
      { strong: 'Hasta 6 personas', span: 'tarifa por barco' },
      { strong: '4.9★ Google', span: '+200 reseñas' },
      { strong: "Puerto S'Estanyol", span: '5 min de Es Trenc' },
    ],
    about: {
      label: 'Quiénes somos',
      headingA: 'Especialistas en',
      headingEm: 'alquiler náutico',
      headingB: 'en el sur de Mallorca.',
      para: 'Llevamos años ayudando a familias y grupos a descubrir la costa más salvaje de Mallorca. Sin experiencia previa, sin titulación náutica. Solo ganas de disfrutar.',
      feats: [
        { strong: 'Sin licencia', span: 'cualquier persona puede llevarlo' },
        { strong: 'Briefing incluido', span: '30 min antes de salir' },
        { strong: 'Hasta 6 personas', span: 'tarifa por barco, no por persona' },
        { strong: '4.9 ★ Google', span: '+200 reseñas verificadas' },
      ],
    },
    fleet: {
      label: 'Nuestra flota',
      heading: 'Elige tu embarcación',
      tabSin: 'Sin licencia',
      tabCon: 'Con licencia',
      badgeSin: 'Sin Licencia',
      badgeCon: 'Con Licencia',
      includes: 'Incluye:',
      book: 'Reservar',
      boats: {
        gecko:
          'Fácil de manejar, ideal para parejas o familias. Solárium en proa perfecto para el sol del Mediterráneo.',
        ancora:
          'La más nueva de la flota sin licencia. Navegación cómoda y segura con solárium en proa. Perfecta para explorar las calas más escondidas.',
        mahy:
          'Más espacio y potencia para grupos. La embarcación más grande de la flota, con toldo, mesa de proa y plataforma de baño.',
      },
    },
    beaches: {
      label: 'Destinos',
      heading: 'Calas que no olvidarás',
      items: {
        trenc: 'La playa virgen más espectacular de Mallorca. Kilómetros de arena blanca y aguas turquesas.',
        covetes: 'Calas rocosas con aguas cristalinas. Un rincón casi secreto del sur de Mallorca.',
        calapi: 'Cala estrecha flanqueada por pinos y acantilados blancos. Impresionante desde el mar.',
        estalella: 'Costa salvaje con fondos marinos únicos. La Mallorca más auténtica.',
      },
    },
    included: {
      label: 'Sin sorpresas',
      heading: 'Todo incluido en el precio',
      items: [
        { title: 'Seguridad completa', desc: 'Chalecos, equipo de seguridad homologado y seguro incluido.' },
        { title: 'Nevera con hielo', desc: 'Nevera equipada a bordo para mantener frescos tus alimentos y bebidas.' },
        { title: 'Snorkel completo', desc: 'Máscaras y tubos para toda la tripulación. Descubre los fondos marinos.' },
        { title: 'Radio Bluetooth', desc: 'Sistema de audio Bluetooth + USB para tu banda sonora del día.' },
      ],
    },
    reviews: {
      sub: 'Basado en +200 reseñas en Google',
      items: [
        {
          txt: '"Experiencia increíble. El barco estaba perfecto, las instrucciones muy claras. Fuimos a Es Trenc y Cala Pi. Dos lugares maravillosos que no hubiéramos conocido sin ellos."',
          name: 'María G.',
          date: 'Agosto 2024 · Google',
        },
        {
          txt: '"Perfecto para nuestra familia con niños. El briefing muy detallado, sales seguro. El agua es de otro mundo. Repetiremos sin duda el año que viene."',
          name: 'Javier R.',
          date: 'Julio 2024 · Google',
        },
        {
          txt: '"Absolutamente recomendable. Muy buena atención, barco en perfecto estado. El sur de Mallorca desde el mar es una experiencia que todo el mundo debería vivir."',
          name: 'Anna L.',
          date: 'Septiembre 2024 · Google',
        },
      ],
    },
    ctaBand: {
      label: 'Reserva tu día',
      heading: '¿Listo para zarpar?',
      para: 'Asegura tu embarcación hoy y prepárate para vivir una experiencia mediterránea que no olvidarás.',
      btnAvail: 'Ver disponibilidad',
    },
    contact: {
      label: 'Contacto',
      heading: 'Reserva tu experiencia',
      chWhatsapp: 'WhatsApp',
      chPhone: 'Teléfono',
      chEmail: 'Email',
      chMap: 'Cómo llegar',
      fName: 'Nombre',
      fNamePh: 'Tu nombre',
      fEmail: 'Email',
      fPhone: 'Teléfono',
      fDate: 'Fecha deseada',
      fWhat: '¿Qué quieres reservar?',
      fWhatPh: 'Selecciona una opción',
      fGeneral: 'Quiero información general',
      fMessage: 'Mensaje',
      fMessagePh: 'Cuéntanos más...',
      submit: 'Enviar solicitud de reserva',
    },
    footer: {
      tagline: 'Especialistas en alquiler de barcos en S\'Estanyol, Mallorca. Temporada Mayo — Octubre.',
      colFleet: 'Nuestra flota',
      colDest: 'Destinos',
      colContact: 'Contacto',
      onlineBooking: 'Reservas online',
      howToGet: 'Cómo llegar',
    },
  },

  en: {
    meta: {
      title: "Es Trenc Nautic — Boat Rental · S'Estanyol · Mallorca",
      description:
        "Licence-free boat rental in S'Estanyol, Mallorca. Discover Es Trenc, Cala Pi and the most beautiful coves of southern Mallorca.",
    },
    nav: { fleet: 'Our Fleet', destinations: 'Destinations', book: 'Book', cta: 'WhatsApp' },
    hero: {
      tag: "S'Estanyol · Mallorca",
      titleA: 'Your perfect day',
      titleB: 'at sea',
      sub: "Explore the turquoise waters of southern Mallorca. No license, no experience needed. We depart from S'Estanyol, 5 minutes from Es Trenc.",
      btnBoats: 'View boats',
      btnBook: 'Book now',
    },
    trust: [
      { strong: 'No licence', span: 'suitable for everyone' },
      { strong: '30 min briefing', span: 'set off with confidence' },
      { strong: 'Up to 6 people', span: 'rate per boat' },
      { strong: '4.9★ Google', span: '+200 reviews' },
      { strong: "S'Estanyol Port", span: '5 min from Es Trenc' },
    ],
    about: {
      label: 'About us',
      headingA: 'Specialists in',
      headingEm: 'boat rental',
      headingB: 'in southern Mallorca.',
      para: "For years we have been helping families and groups discover Mallorca's wildest coastline. No prior experience, no nautical licence needed. Just a desire to enjoy.",
      feats: [
        { strong: 'No licence', span: 'anyone can operate it' },
        { strong: 'Briefing included', span: '30 min before departure' },
        { strong: 'Up to 6 people', span: 'rate per boat, not per person' },
        { strong: '4.9 ★ Google', span: '+200 verified reviews' },
      ],
    },
    fleet: {
      label: 'Our fleet',
      heading: 'Choose your boat',
      tabSin: 'No License',
      tabCon: 'License',
      badgeSin: 'No License',
      badgeCon: 'License Required',
      includes: 'Includes:',
      book: 'Book',
      boats: {
        gecko: 'Easy to handle, ideal for couples or families. Bow solarium perfect for the Mediterranean sun.',
        ancora: 'The newest no-license boat. Comfortable navigation with bow solarium. Perfect for hidden coves.',
        mahy: 'More space and power for groups. Our largest boat with bimini top, bow table and swim platform.',
      },
    },
    beaches: {
      label: 'Destinations',
      heading: "Coves you'll never forget",
      items: {
        trenc: "Mallorca's most spectacular unspoilt beach. Kilometres of white sand and turquoise water.",
        covetes: 'Rocky coves with crystal-clear water. An almost secret spot in southern Mallorca.',
        calapi: 'A narrow cove flanked by pines and white cliffs. Breathtaking from the sea.',
        estalella: 'Wild coastline with unique seabed. The most authentic Mallorca.',
      },
    },
    included: {
      label: 'All included',
      heading: 'Everything included in the price',
      items: [
        { title: 'Full safety gear', desc: 'Life jackets, certified safety equipment and insurance included.' },
        { title: 'Cool box with ice', desc: 'On-board cool box to keep your food and drinks fresh all day.' },
        { title: 'Full snorkel set', desc: 'Masks and snorkels for the whole crew. Discover the seabed.' },
        { title: 'Bluetooth radio', desc: 'Bluetooth + USB audio system for your soundtrack of the day.' },
      ],
    },
    reviews: {
      sub: 'Based on +200 Google reviews',
      items: [
        {
          txt: '"Incredible experience. The boat was perfect, the instructions very clear. We went to Es Trenc and Cala Pi. Two wonderful places we would never have discovered without them."',
          name: 'María G.',
          date: 'August 2024 · Google',
        },
        {
          txt: '"Perfect for our family with kids. The briefing was very detailed, you set off safely. The water is out of this world. We will definitely return next year."',
          name: 'Javier R.',
          date: 'July 2024 · Google',
        },
        {
          txt: '"Absolutely recommended. Great service, boat in perfect condition. Southern Mallorca from the sea is an experience everyone should live."',
          name: 'Anna L.',
          date: 'September 2024 · Google',
        },
      ],
    },
    ctaBand: {
      label: 'Book your day',
      heading: 'Ready to set sail?',
      para: 'Secure your boat today and get ready for an unforgettable Mediterranean experience.',
      btnAvail: 'Check availability',
    },
    contact: {
      label: 'Contact',
      heading: 'Book your experience',
      chWhatsapp: 'WhatsApp',
      chPhone: 'Phone',
      chEmail: 'Email',
      chMap: 'How to get here',
      fName: 'Name',
      fNamePh: 'Your name',
      fEmail: 'Email',
      fPhone: 'Phone',
      fDate: 'Preferred date',
      fWhat: 'What would you like to book?',
      fWhatPh: 'Select an option',
      fGeneral: 'General information',
      fMessage: 'Message',
      fMessagePh: 'Tell us more...',
      submit: 'Send booking request',
    },
    footer: {
      tagline: "Boat rental specialists in S'Estanyol, Mallorca. Season May — October.",
      colFleet: 'Our fleet',
      colDest: 'Destinations',
      colContact: 'Contact',
      onlineBooking: 'Online booking',
      howToGet: 'How to get here',
    },
  },

  de: {
    meta: {
      title: "Es Trenc Nautic — Bootsverleih · S'Estanyol · Mallorca",
      description:
        "Führerscheinfreier Bootsverleih in S'Estanyol, Mallorca. Entdecke Es Trenc, Cala Pi und die schönsten Buchten im Süden Mallorcas.",
    },
    nav: { fleet: 'Unsere Flotte', destinations: 'Ziele', book: 'Buchen', cta: 'WhatsApp' },
    hero: {
      tag: "S'Estanyol · Mallorca",
      titleA: 'Dein perfekter Tag',
      titleB: 'auf See',
      sub: "Erkunde das türkisfarbene Wasser Mallorcas. Ohne Führerschein, ohne Vorkenntnisse. Abfahrt von S'Estanyol, 5 Min. von Es Trenc.",
      btnBoats: 'Boote ansehen',
      btnBook: 'Jetzt buchen',
    },
    trust: [
      { strong: 'Ohne Schein', span: 'für alle geeignet' },
      { strong: 'Briefing 30 Min.', span: 'sicher ablegen' },
      { strong: 'Bis zu 6 Personen', span: 'Preis pro Boot' },
      { strong: '4.9★ Google', span: '+200 Bewertungen' },
      { strong: "Hafen S'Estanyol", span: '5 Min. von Es Trenc' },
    ],
    about: {
      label: 'Über uns',
      headingA: 'Spezialisten für',
      headingEm: 'Bootsverleih',
      headingB: 'im Süden Mallorcas.',
      para: 'Seit Jahren helfen wir Familien und Gruppen, Mallorcas wildeste Küste zu entdecken. Keine Vorkenntnisse, kein Bootsführerschein nötig. Nur Lust auf Genuss.',
      feats: [
        { strong: 'Ohne Schein', span: 'jeder kann es steuern' },
        { strong: 'Briefing inklusive', span: '30 Min. vor Abfahrt' },
        { strong: 'Bis zu 6 Personen', span: 'Preis pro Boot, nicht pro Person' },
        { strong: '4.9 ★ Google', span: '+200 verifizierte Bewertungen' },
      ],
    },
    fleet: {
      label: 'Unsere Flotte',
      heading: 'Wähle dein Boot',
      tabSin: 'Ohne Schein',
      tabCon: 'Mit Schein',
      badgeSin: 'Kein Schein',
      badgeCon: 'Führerscheinpflichtig',
      includes: 'Inklusive:',
      book: 'Buchen',
      boats: {
        gecko: 'Einfach zu handhaben, ideal für Paare oder Familien. Bug-Solarium für die Mittelmeersonne.',
        ancora: 'Das neueste Boot ohne Schein. Komfortabel, mit Bug-Solarium. Perfekt für versteckte Buchten.',
        mahy: 'Mehr Platz und Leistung für Gruppen. Unser größtes Boot mit Verdecke, Bugtisch und Badeplattform.',
      },
    },
    beaches: {
      label: 'Ziele',
      heading: 'Buchten, die du nicht vergisst',
      items: {
        trenc: 'Mallorcas spektakulärster Naturstrand. Kilometer weißer Sand und türkisfarbenes Wasser.',
        covetes: 'Felsige Buchten mit kristallklarem Wasser. Ein fast geheimes Fleckchen im Süden Mallorcas.',
        calapi: 'Eine schmale Bucht, gesäumt von Pinien und weißen Klippen. Atemberaubend vom Meer aus.',
        estalella: 'Wilde Küste mit einzigartigem Meeresgrund. Das authentischste Mallorca.',
      },
    },
    included: {
      label: 'Alles dabei',
      heading: 'Alles im Preis inbegriffen',
      items: [
        { title: 'Vollständige Sicherheit', desc: 'Schwimmwesten, zertifizierte Sicherheitsausrüstung und Versicherung inklusive.' },
        { title: 'Kühlbox mit Eis', desc: 'Kühlbox an Bord, damit Speisen und Getränke den ganzen Tag frisch bleiben.' },
        { title: 'Komplettes Schnorchelset', desc: 'Masken und Schnorchel für die ganze Crew. Erkunde den Meeresgrund.' },
        { title: 'Bluetooth-Radio', desc: 'Bluetooth + USB-Audiosystem für deinen Soundtrack des Tages.' },
      ],
    },
    reviews: {
      sub: 'Basierend auf +200 Google-Bewertungen',
      items: [
        {
          txt: '"Unglaubliches Erlebnis. Das Boot war perfekt, die Anweisungen sehr klar. Wir waren in Es Trenc und Cala Pi. Zwei wunderbare Orte, die wir ohne sie nie entdeckt hätten."',
          name: 'María G.',
          date: 'August 2024 · Google',
        },
        {
          txt: '"Perfekt für unsere Familie mit Kindern. Das Briefing war sehr ausführlich, man legt sicher ab. Das Wasser ist traumhaft. Wir kommen nächstes Jahr auf jeden Fall wieder."',
          name: 'Javier R.',
          date: 'Juli 2024 · Google',
        },
        {
          txt: '"Absolut empfehlenswert. Sehr guter Service, Boot in perfektem Zustand. Der Süden Mallorcas vom Meer aus ist ein Erlebnis, das jeder erleben sollte."',
          name: 'Anna L.',
          date: 'September 2024 · Google',
        },
      ],
    },
    ctaBand: {
      label: 'Deinen Tag buchen',
      heading: 'Bereit zum Ablegen?',
      para: 'Sichere dir dein Boot noch heute für ein unvergessliches Mittelmeer-Erlebnis.',
      btnAvail: 'Verfügbarkeit prüfen',
    },
    contact: {
      label: 'Kontakt',
      heading: 'Buche dein Erlebnis',
      chWhatsapp: 'WhatsApp',
      chPhone: 'Telefon',
      chEmail: 'Email',
      chMap: 'Anfahrt',
      fName: 'Name',
      fNamePh: 'Dein Name',
      fEmail: 'Email',
      fPhone: 'Telefon',
      fDate: 'Gewünschtes Datum',
      fWhat: 'Was möchtest du buchen?',
      fWhatPh: 'Wähle eine Option',
      fGeneral: 'Allgemeine Informationen',
      fMessage: 'Nachricht',
      fMessagePh: 'Erzähl uns mehr...',
      submit: 'Buchungsanfrage senden',
    },
    footer: {
      tagline: 'Bootsverleih-Spezialisten in S\'Estanyol, Mallorca. Saison Mai — Oktober.',
      colFleet: 'Unsere Flotte',
      colDest: 'Ziele',
      colContact: 'Kontakt',
      onlineBooking: 'Online-Buchung',
      howToGet: 'Anfahrt',
    },
  },

  it: {
    meta: {
      title: "Es Trenc Nautic — Noleggio Barche · S'Estanyol · Maiorca",
      description:
        "Noleggio barche senza patente a S'Estanyol, Maiorca. Scopri Es Trenc, Cala Pi e le cale più belle del sud di Maiorca.",
    },
    nav: { fleet: 'La Nostra Flotta', destinations: 'Destinazioni', book: 'Prenota', cta: 'WhatsApp' },
    hero: {
      tag: "S'Estanyol · Maiorca",
      titleA: 'La tua giornata perfetta',
      titleB: 'in mare',
      sub: "Esplora le acque turchesi del sud di Maiorca. Senza patente, senza esperienza. Partiamo da S'Estanyol, a 5 minuti da Es Trenc.",
      btnBoats: 'Vedi le barche',
      btnBook: 'Prenota ora',
    },
    trust: [
      { strong: 'Senza patente', span: 'adatto a tutti' },
      { strong: 'Briefing 30 min', span: 'parti con sicurezza' },
      { strong: 'Fino a 6 persone', span: 'tariffa per barca' },
      { strong: '4.9★ Google', span: '+200 recensioni' },
      { strong: "Porto S'Estanyol", span: '5 min da Es Trenc' },
    ],
    about: {
      label: 'Chi siamo',
      headingA: 'Specialisti nel',
      headingEm: 'noleggio nautico',
      headingB: 'nel sud di Maiorca.',
      para: 'Da anni aiutiamo famiglie e gruppi a scoprire la costa più selvaggia di Maiorca. Senza esperienza, senza patente nautica. Solo voglia di divertirsi.',
      feats: [
        { strong: 'Senza patente', span: 'chiunque può guidarla' },
        { strong: 'Briefing incluso', span: '30 min prima della partenza' },
        { strong: 'Fino a 6 persone', span: 'tariffa per barca, non per persona' },
        { strong: '4.9 ★ Google', span: '+200 recensioni verificate' },
      ],
    },
    fleet: {
      label: 'La nostra flotta',
      heading: 'Scegli la tua barca',
      tabSin: 'Senza patente',
      tabCon: 'Con patente',
      badgeSin: 'Senza Patente',
      badgeCon: 'Patente Richiesta',
      includes: 'Include:',
      book: 'Prenota',
      boats: {
        gecko: 'Facile da guidare, ideale per coppie o famiglie. Prendisole a prua perfetto per il sole del Mediterraneo.',
        ancora: 'La più nuova della flotta senza patente. Navigazione comoda e sicura con prendisole a prua. Perfetta per le cale più nascoste.',
        mahy: 'Più spazio e potenza per i gruppi. La barca più grande della flotta, con tendalino, tavolo a prua e piattaforma da bagno.',
      },
    },
    beaches: {
      label: 'Destinazioni',
      heading: 'Cale che non dimenticherai',
      items: {
        trenc: 'La spiaggia incontaminata più spettacolare di Maiorca. Chilometri di sabbia bianca e acque turchesi.',
        covetes: 'Cale rocciose con acque cristalline. Un angolo quasi segreto del sud di Maiorca.',
        calapi: 'Una cala stretta circondata da pini e scogliere bianche. Mozzafiato dal mare.',
        estalella: 'Costa selvaggia con fondali unici. La Maiorca più autentica.',
      },
    },
    included: {
      label: 'Nessuna sorpresa',
      heading: 'Tutto incluso nel prezzo',
      items: [
        { title: 'Sicurezza completa', desc: 'Giubbotti, attrezzatura di sicurezza omologata e assicurazione inclusi.' },
        { title: 'Frigo con ghiaccio', desc: 'Frigo a bordo per mantenere freschi cibo e bevande tutto il giorno.' },
        { title: 'Set snorkeling completo', desc: 'Maschere e boccagli per tutto l\'equipaggio. Scopri i fondali marini.' },
        { title: 'Radio Bluetooth', desc: 'Sistema audio Bluetooth + USB per la colonna sonora della tua giornata.' },
      ],
    },
    reviews: {
      sub: 'Basato su +200 recensioni su Google',
      items: [
        {
          txt: '"Esperienza incredibile. La barca era perfetta, le istruzioni molto chiare. Siamo andati a Es Trenc e Cala Pi. Due luoghi meravigliosi che non avremmo conosciuto senza di loro."',
          name: 'María G.',
          date: 'Agosto 2024 · Google',
        },
        {
          txt: '"Perfetto per la nostra famiglia con bambini. Il briefing molto dettagliato, parti sicuro. L\'acqua è di un altro mondo. Torneremo sicuramente il prossimo anno."',
          name: 'Javier R.',
          date: 'Luglio 2024 · Google',
        },
        {
          txt: '"Assolutamente consigliato. Ottimo servizio, barca in perfette condizioni. Il sud di Maiorca dal mare è un\'esperienza che tutti dovrebbero vivere."',
          name: 'Anna L.',
          date: 'Settembre 2024 · Google',
        },
      ],
    },
    ctaBand: {
      label: 'Prenota la tua giornata',
      heading: 'Pronti a salpare?',
      para: 'Assicurati la tua barca oggi e preparati a vivere un\'esperienza mediterranea indimenticabile.',
      btnAvail: 'Verifica disponibilità',
    },
    contact: {
      label: 'Contatto',
      heading: 'Prenota la tua esperienza',
      chWhatsapp: 'WhatsApp',
      chPhone: 'Telefono',
      chEmail: 'Email',
      chMap: 'Come arrivare',
      fName: 'Nome',
      fNamePh: 'Il tuo nome',
      fEmail: 'Email',
      fPhone: 'Telefono',
      fDate: 'Data preferita',
      fWhat: 'Cosa vuoi prenotare?',
      fWhatPh: 'Seleziona un\'opzione',
      fGeneral: 'Informazioni generali',
      fMessage: 'Messaggio',
      fMessagePh: 'Raccontaci di più...',
      submit: 'Invia richiesta di prenotazione',
    },
    footer: {
      tagline: 'Specialisti del noleggio barche a S\'Estanyol, Maiorca. Stagione Maggio — Ottobre.',
      colFleet: 'La nostra flotta',
      colDest: 'Destinazioni',
      colContact: 'Contatto',
      onlineBooking: 'Prenotazione online',
      howToGet: 'Come arrivare',
    },
  },
} as const;

export type UI = (typeof ui)['es'];

export function useTranslations(locale: Locale): UI {
  return ui[locale] as unknown as UI;
}
