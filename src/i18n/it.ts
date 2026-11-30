import type { Dict } from '.';

// Italian dictionary. Same shape as fr.ts. Localized from docs/copy-fr.md (notes §5.1 and §5.4)
// and docs/seo-report.md §3.3. Typography: «…» without inner spaces, ’ apostrophe, U+00A0 between
// a number and its unit and inside the phone number, 24-hour times (6:09), ordinal "4°".
// The host speaks French: the copy says so wherever it invites a call.
// FAQ adapted for Italian visitors (same 10 slots): "gîte" question replaced by "apartment or hotel?",
// airport and language questions added, booking + length of stay merged, ski + shuttle merged.
const it: Dict = {
  meta: {
    title: "Monolocale a Uriage-les-Bains: terme e sci a Chamrousse",
    description: "Monolocale di 23 m² per 2 a Uriage-les-Bains, da 35 € a notte: parcheggio gratuito, ascensore, vista sulle montagne. Terme a 5 min in auto, bus sotto casa.",
    ogTitle: "Le Cocon d’Uriage, monolocale mansardato per 2 a Uriage-les-Bains",
    ogDescription: "Monolocale di 23 m² all’ultimo piano, con ascensore e parcheggio privato gratuito, accanto al golf di Uriage. Terme a 5 min in auto, Chamrousse a 20 min.",
    ogImageAlt: "Vista dal monolocale sul golf di Uriage, le case della valle e le montagne boscose",
  },
  skip: "Vai al contenuto principale",
  nav: {
    label: "Sezioni della pagina",
    home: "Le Cocon d’Uriage, torna all’inizio della pagina",
    studio: "Il monolocale",
    stays: "Soggiorni",
    area: "Dintorni",
    reviews: "Recensioni",
    faq: "Domande",
    info: "Info pratiche",
    book: "Prenota",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Chiama Aurélie al +33 6 89 71 92 31 (parla francese)",
    language: "Lingua",
    languageMenu: "Scegli un’altra lingua",
  },
  // Written in Italian: shown on the other locales' pages to visitors whose browser prefers Italian.
  langSuggest: {
    text: "Questa pagina è disponibile in italiano.",
    action: "Leggi in italiano",
    dismiss: "No, grazie",
    dismissLabel: "Chiudi questo messaggio",
  },
  hero: {
    h1: "Le Cocon d’Uriage, monolocale mansardato per 2 a Uriage-les-Bains",
    lead: "Monolocale di 23 m² a Uriage-les-Bains, lato Vaulnaveys-le-Haut, a due passi dal golf di Uriage. Si trova al 4° e ultimo piano, servito da ascensore, ed è esposto a sud, con vista sulle montagne. Parcheggio privato gratuito. Le Terme di Uriage sono a 5 min in auto e il bus per le terme ferma sotto la residenza. Le piste di Chamrousse sono a 20 min.",
    keyFact: "Terme a 5 min in auto, bus sotto la residenza",
    // "Eccellente": label shown by Booking.com in Italian for this 9.0 (checked by the PM).
    rating: {
      word: "Eccellente",
      count: "3 recensioni su Booking.com",
      label: "Punteggio su Booking.com: 9,0 su 10, «Eccellente», in base a 3 recensioni",
      link: "Leggi le recensioni",
    },
  },
  gallery: {
    open: "Vedi le {n} foto",
    title: "Foto di Le Cocon d’Uriage",
    close: "Chiudi",
    closeLabel: "Chiudi la galleria",
  },
  // Alt texts, also used as captions.
  photos: {
    "cafe-nespresso-bouilloire": "Macchina Nespresso, bollitore e barattoli di capsule su una mensola tra due travi",
    "chambre-mezzanine-velux-lit-160": "Letto da 160 cm sul soppalco, sotto il tetto rivestito in legno, con un lucernario e due cuscini gialli",
    "coin-repas-salon": "Tavolo apparecchiato per due davanti al soggiorno, con a sinistra il corrimano della scala del soppalco",
    "cuisine-equipee-lave-linge": "Angolo cottura lungo una vecchia trave: piano cottura, lavello, frigorifero, microonde e lavatrice",
    "residence-avenue-du-golf": "Facciata gialla della residenza, in avenue du Golf, con i lucernari dell’ultimo piano nel tetto",
    "salle-de-bain-baignoire": "Bagno con vasca e paravento doccia, lavabo sotto uno specchio illuminato, WC e stendibiancheria a soffitto",
    "salle-de-bain-vasque": "Lavabo su mobile bianco, WC, cassettiera e armadio con grucce nel bagno",
    "salon-canape": "Soggiorno sotto un lucernario: divano grigio con cuscini gialli, tavolini rotondi e televisore",
    "sejour-poutres-apparentes": "Soggiorno sotto le vecchie travi, con divano, lampada da terra, lucernario e angolo cottura sul fondo",
    "studio-mezzanine-vue-ensemble": "Vista d’insieme del monolocale: divano, tavolini, tavolo per due e scala in legno verso il soppalco",
    "table-a-manger": "Tavolo in legno apparecchiato per due, con il soggiorno e l’angolo cottura sullo sfondo",
    "vue-golf-uriage": "Un golfista al campo pratica del golf di Uriage, ai piedi delle colline boscose",
    "vue-montagnes-depuis-le-studio": "Vista dal monolocale sul golf di Uriage, le case della valle e le montagne boscose",
  },
  form: {
    legend: "Le date del soggiorno",
    priceFrom: "Da {price} a notte",
    arrival: "Arrivo",
    departure: "Partenza",
    shortcutsLabel: "Durata del soggiorno",
    week: "1 settimana",
    cure: "3 settimane (cura termale)",
    nightOne: "1 notte",
    nights: "{n} notti",
    pickArrival: "Scegliete prima la data di arrivo.",
    guests: "Ospiti",
    guestOne: "1 ospite",
    guestTwo: "2 ospiti",
    submit: "Vedi prezzi e disponibilità",
    handoff: "Si prosegue su Booking.com, dove prenotate con pagamento sicuro.",
    airbnbPrefix: "Preferite Airbnb?",
    airbnbLink: "Vedi l’annuncio su Airbnb",
    question: "Una domanda? Aurélie risponde in francese al +33 6 89 71 92 31",
  },
  contact: {
    // Empty phoneAbroad: the international number is already the visible one.
    name: "Aurélie Conciergerie",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Chiama Aurélie al +33 6 89 71 92 31 (parla francese)",
    phoneAbroad: "",
    question: "Una domanda? Contattate Aurélie",
    scope: "Aurélie parla francese e risponde alle vostre domande. Potete anche scriverle con la messaggistica di Booking.com o di Airbnb. Prenotazione e pagamento si fanno su Booking.com o Airbnb.",
  },
  studio: {
    h2: "Il monolocale mansardato: 23 m² all’ultimo piano, letto da 160 sul soppalco",
    paragraphs: [
      "Le Cocon d’Uriage è un appartamento vacanze: un monolocale arredato di 23 m² per 2 persone. Occupa il 4° e ultimo piano di una residenza tranquilla in avenue du Golf, servita da ascensore. Sotto il tetto ci sono vecchie travi, perlinato chiaro e la luce dei lucernari. Le finestre danno sul golf e sulle montagne.",
      "Al piano di sotto ci sono l’ingresso, la zona pranzo, il soggiorno con il divano, l’angolo cottura e il bagno con vasca. Una scala in legno, con corrimano, sale al soppalco. Lì si trova il letto da 160 × 200 cm, sotto un lucernario. Ai lati il soffitto segue la pendenza del tetto.",
      "Per un soggiorno di più settimane trovate sul posto l’essenziale: cucina attrezzata, lavatrice, wifi, lenzuola e asciugamani. Aurélie, che vi ospita, abita nel comune da 40 anni e vi dà volentieri consigli su mercati, negozi e sentieri.",
    ],
    facts: [
      { label: "Superficie", value: "23 m²" },
      { label: "Ospiti", value: "2 persone" },
      { label: "Letto", value: "1 letto da 160 × 200 cm, sul soppalco" },
      { label: "Piano", value: "4° e ultimo, con ascensore" },
      { label: "Esposizione", value: "Sud, vista sulle montagne" },
      { label: "Bagno", value: "Vasca, lavabo e WC" },
      { label: "Parcheggio", value: "1 posto auto privato gratuito" },
      { label: "Internet", value: "Wifi incluso" },
    ],
    amenitiesTitle: "Servizi: cucina attrezzata, lavatrice, vasca da bagno, wifi e parcheggio gratuito",
    // Same order as ROOM_PHOTOS in src/photos.ts: bedroom, kitchen, bathroom, living room.
    rooms: [
      {
        title: "Camera sul soppalco",
        items: [
          "Letto da 160 × 200 cm sotto un lucernario",
          "Lenzuola, piumino e cuscini forniti",
          "Tende oscuranti o a rullo",
        ],
      },
      {
        title: "Cucina",
        items: [
          "Piano cottura e frigorifero",
          "Forno multifunzione: microonde e grill",
          "Macchina Nespresso, qualche capsula e bollitore",
          "Tostapane e apparecchio per raclette",
          "Pentole, padelle, stoviglie e bicchieri da vino",
          "Olio, sale e pepe",
          "Lavatrice, con una dose di detersivo",
        ],
      },
      {
        title: "Bagno",
        items: [
          "Vasca con paravento doccia",
          "Lavabo e WC",
          "Asciugacapelli",
          "Asciugamani forniti",
          "Armadio, grucce e cassettiera",
          "Stendibiancheria",
        ],
      },
      {
        title: "Soggiorno e servizi pratici",
        items: [
          "Divano, tavolini e tavolo per due",
          "Televisore a schermo piatto",
          "Riscaldamento e ventilatori portatili",
          "Qualche libro",
          "Arrivo autonomo con cassetta portachiavi",
          "Rilevatore di fumo",
          "Non disponibili: aria condizionata, asciugatrice, lettino per neonati",
        ],
      },
    ],
  },
  stays: {
    h2: "Appartamento vacanze a Uriage-les-Bains: terme, sci o soggiorno a Grenoble",
    intro: "Le cure termali da fine marzo a inizio dicembre, lo sci da dicembre ad aprile, Grenoble tutto l’anno.",
    items: [
      {
        title: "Alloggio per le Terme di Uriage: il vostro ciclo di cure di 3 settimane",
        figure: "10 min",
        figureLabel: "porta a porta in bus fino alle terme",
        text: "In Francia il ciclo di cure termali classico prevede 18 giorni di trattamenti, cioè in genere 3 settimane sul posto. Alle Terme di Uriage le cure riguardano dermatologia, reumatologia e vie respiratorie. Il monolocale accetta soggiorni lunghi e ha ciò che serve per vivere come a casa: cucina attrezzata, lavatrice, vasca da bagno, ascensore. Il bus 23 passa sotto la residenza dalle 6:09 nei giorni feriali e vi lascia a 3 min a piedi dalle terme. In auto ci vogliono 5 min. La stagione 2027 è prevista dal 29 marzo al 4 dicembre.",
      },
      {
        title: "Sci a Chamrousse: le piste a 20 minuti",
        figure: "20 min",
        figureLabel: "in auto fino a Chamrousse 1750",
        text: "L’avenue du Golf è la strada per Chamrousse. Ci vogliono 20 min fino a Chamrousse 1750 (Roche-Béranger), 22 min fino al Recoin (1650) e 21 min fino al plateau de l’Arselle per lo sci di fondo, con la strada asciutta. Con la neve contate da 25 a 35 min, con pneumatici invernali o catene. La sera tornate giù a dormire in tutta tranquillità, e l’auto resta nel vostro parcheggio privato. Stagione 2026-2027: dal 5 dicembre all’11 aprile, a seconda dell’innevamento.",
      },
      {
        title: "Dove dormire vicino a Grenoble: Alpexpo e ospedale a 20 minuti, il golf a due passi",
        figure: "21 min",
        figureLabel: "in auto fino al centro di Grenoble",
        text: "Cercate dove dormire a Grenoble per una fiera, una visita in ospedale o per lavoro? Alpexpo è a 17 min in auto, il CHU Grenoble Alpes (ospedale universitario) a 22 min. Il monolocale è un affitto breve tranquillo, con wifi e arrivo autonomo. Senza auto, il bus 23 raggiunge il campus universitario in 22 min. Per rilassarvi, il golf di Uriage è a 3 min a piedi e il parco termale a pochi minuti. D’estate la salita di Chamrousse, dove Vincenzo Nibali vinse la tappa del Tour de France 2014, attira ciclisti ed escursionisti.",
      },
    ],
  },
  area: {
    h2: "Dove si trova il monolocale? A Uriage-les-Bains, lato Vaulnaveys-le-Haut",
    intro: "Il monolocale si trova in avenue du Golf, in località Les Alberges, nel comune di Vaulnaveys-le-Haut. La stazione termale di Uriage-les-Bains si estende su questo comune e su quello di Saint-Martin-d’Uriage, dove si trovano le terme. L’avenue è anche la strada per Chamrousse: il monolocale è a 20 min sia da Grenoble sia dalle piste.",
    profile: {
      title: "Dal centro di Grenoble alle piste di Chamrousse",
      caption: "Il monolocale è a metà strada: 21 min dal centro di Grenoble, 20 min dalle piste.",
      axisTime: "Tempo di percorrenza in auto dal monolocale",
      // Altitudes come from ALTITUDE in src/site.ts (measured, rounded).
      altitude: "≈ {n} m",
      points: {
        grenoble: { name: "Grenoble", time: "21 min in auto" },
        thermes: { name: "Terme di Uriage", time: "5 min in auto · 10 min in bus" },
        studio: { name: "Le Cocon", time: "Il monolocale" },
        chamrousse: { name: "Chamrousse 1750", time: "20 min in auto" },
      },
    },
    thermesTitle: "Andare alle Terme di Uriage in bus, in auto o a piedi",
    thermesText: "Il bus 23 (rete M réso) ferma a Les Alberges, sotto la residenza. È la linea che le terme indicano a chi viene per le cure. Scendete a Uriage Gare, 5 min dopo, poi camminate per 3 min: circa 10 min porta a porta, attesa esclusa. Nei giorni feriali il primo bus parte alle 6:09, poi ne passa uno ogni 15–30 min. In auto ci vogliono 5 min. A piedi, circa 25 min per 1,9 km.",
    busNote: "Orari rilevati per dicembre 2026. Verificateli sul sito di M réso prima del soggiorno.",
    distancesTitle: "Tempi di percorrenza dal monolocale",
    distances: [
      { place: "Fermata del bus Les Alberges (linea 23)", time: "Sotto la residenza" },
      { place: "Golf di Uriage (club house)", time: "3 min a piedi" },
      { place: "Panetteria più vicina (La Tuilerie)", time: "12 min a piedi" },
      { place: "Terme di Uriage", time: "5 min in auto · 10 min in bus · 25 min a piedi" },
      { place: "Negozi e farmacie di Uriage-les-Bains o di Vaulnaveys-le-Haut", time: "3 min in auto" },
      { place: "Casinò di Uriage-les-Bains e Maison Aribert (2 stelle Michelin)", time: "4 min in auto" },
      { place: "Piscina all’aperto di Saint-Martin-d’Uriage (in estate)", time: "6 min in auto" },
      { place: "Domaine de Vizille, museo della Rivoluzione francese", time: "12 min in auto" },
      { place: "Alpexpo (centro fieristico)", time: "17 min in auto" },
      { place: "Chamrousse 1750 (Roche-Béranger)", time: "20 min in auto" },
      { place: "Centro di Grenoble (place Victor-Hugo)", time: "21 min in auto" },
      { place: "CHU Grenoble Alpes, ospedale universitario (La Tronche)", time: "22 min in auto · da 35 a 45 min in bus e tram" },
      { place: "Stazione ferroviaria di Grenoble", time: "24 min in auto" },
      { place: "Aeroporto Grenoble-Alpes-Isère", time: "51 min in auto" },
    ],
    note: "Tempi in auto calcolati senza traffico né neve. Nelle ore di punta o in inverno, prevedete più tempo.",
    mapLink: "Apri in Google Maps",
    directionsLink: "Calcola il percorso",
  },
  reviews: {
    h2: "Recensioni degli ospiti",
    scoreWord: "Eccellente",
    scoreLabel: "su 10 · 3 recensioni su Booking.com",
    categoriesScore: "10/10 in ogni categoria",
    categoriesLabel: "Staff, servizi, pulizia, comfort, rapporto qualità-prezzo e posizione",
    hostLine: "Aurélie, che vi ospita, è Superhost su Airbnb: 4,88/5 su 33 recensioni, considerando tutti gli alloggi che gestisce.",
    allLink: "Leggi tutte le recensioni su Booking.com",
    // `date` and `translated` may be empty: nothing is rendered for them.
    items: [
      {
        name: "Marie-Hélène",
        origin: "Francia",
        source: "Booking.com",
        date: "",
        text: "«Ci hanno guidati passo dopo passo per l’arrivo. Il monolocale è ben organizzato e pulito. Letto molto comodo.»",
        translated: "Tradotto dal francese",
      },
      {
        name: "Thomas",
        origin: "Germania",
        source: "Booking.com",
        date: "",
        text: "«C’è tutto quello che serve! In questo alloggio accogliente lo spazio è pratico e sfruttato alla perfezione. Tornerò di sicuro.»",
        translated: "Tradotto dal tedesco",
      },
      {
        name: "Gilles",
        origin: "Francia",
        source: "Airbnb",
        date: "ottobre 2026",
        text: "«Alloggio molto carino, molto accogliente.»",
        translated: "Tradotto dal francese",
      },
    ],
  },
  faq: {
    h2: "Domande frequenti",
    intro: "Un’altra domanda? Chiamate Aurélie al +33 6 89 71 92 31: abita nel comune da 40 anni e conosce bene la zona. Aurélie parla francese. Potete anche scriverle con la messaggistica di Booking.com o di Airbnb.",
    items: [
      {
        q: "Il monolocale va bene per un soggiorno termale di 3 settimane a Uriage-les-Bains?",
        a: "Sì. I soggiorni lunghi sono accettati, anche di 28 giorni e più. Avete a disposizione cucina attrezzata, lavatrice, vasca da bagno, ascensore e un posto auto gratuito. Per le cure del mattino, il bus 23 passa sotto la residenza dalle 6:09 nei giorni feriali. Nel modulo, il pulsante «3 settimane (cura termale)» mostra su Booking.com il prezzo totale per le vostre date.",
      },
      {
        q: "Quanto distano le Terme di Uriage? Ci si può andare a piedi?",
        a: "Le terme sono a circa 1,9 km: 5 min in auto, una decina di minuti in bus, 25 min a piedi. Il bus 23 parte dalla fermata Les Alberges, sotto la residenza, e vi lascia a Uriage Gare, a 3 min a piedi dalle terme. Se camminate poco, scegliete il bus o l’auto.",
      },
      {
        q: "Il monolocale è adatto a persone anziane o con mobilità ridotta?",
        a: "In parte, ed è meglio saperlo prima di prenotare. Un ascensore porta al 4° piano, ma all’ingresso del palazzo bisogna prima salire 2 gradini, poi altri 3. Il letto è sul soppalco, a cui si sale con una scala in legno dritta e piuttosto ripida, con corrimano. Il bagno ha una vasca, senza doccia a filo pavimento. Il monolocale quindi non è adatto a chi usa una sedia a rotelle.",
      },
      {
        q: "Il parcheggio è gratuito?",
        a: "Sì. Nella residenza c’è un posto auto privato riservato al monolocale, senza costi aggiuntivi. Si entra da una sbarra con codice: il codice vi viene comunicato il giorno dell’arrivo. Durante le cure potete lasciare l’auto al suo posto, perché il bus per le terme ferma sotto la residenza.",
      },
      {
        q: "Come funziona l’arrivo? Si può arrivare tardi?",
        a: "L’arrivo è autonomo, dalle 16:00: le chiavi vi aspettano in una cassetta portachiavi sicura e ricevete le istruzioni prima del viaggio. Comunicate in anticipo l’orario di arrivo. Su Booking.com l’arrivo è previsto entro le 22:00. Per arrivare più tardi, chiedete ad Aurélie prima di prenotare, con un messaggio su Booking.com o Airbnb. La partenza è entro le 10:00.",
      },
      {
        q: "Qual è l’aeroporto più vicino?",
        a: "L’aeroporto Grenoble-Alpes-Isère è a 51 min in auto, con voli soprattutto in inverno. L’aeroporto di Lione-Saint-Exupéry è a circa 1 ora e 20 minuti in auto. Sul posto un’auto è utile, ma il bus 23 collega il monolocale alle terme e al campus universitario di Grenoble.",
      },
      {
        q: "Aurélie parla italiano?",
        a: "No, Aurélie parla francese. Potete anche scriverle con la messaggistica di Booking.com o di Airbnb. Per una telefonata al +33 6 89 71 92 31 è meglio parlare francese, o farsi aiutare da qualcuno che lo parla.",
      },
      {
        q: "È un appartamento privato o un hotel?",
        a: "È un appartamento vacanze privato: un monolocale affittato per intero, con cucina, bagno e posto auto solo per voi. Non ci sono reception né colazione. Arrivate in autonomia e Aurélie resta raggiungibile per telefono o per messaggio.",
      },
      {
        q: "Come si prenota? Si può affittare per un weekend, una settimana o un mese?",
        a: "Non si prenota direttamente dal proprietario: prenotazione e pagamento si fanno su Booking.com o Airbnb, con pagamento sicuro, e lì vedete il prezzo esatto per le vostre date. Secondo disponibilità, si può affittare per un weekend, una settimana o più a lungo: sono accettati anche soggiorni di 28 giorni e più, per un ciclo di cure, un mese di lavoro a Grenoble o qualche settimana di sci. Inserite le date nel modulo: Booking.com mostra subito le notti libere, il prezzo e, se c’è, la durata minima richiesta.",
      },
      {
        q: "Quanto ci vuole per sciare a Chamrousse? C’è una navetta?",
        a: "In auto ci vogliono 20 min fino a Chamrousse 1750 (Roche-Béranger), 22 min fino a Chamrousse 1650 (Recoin) e 21 min fino al plateau de l’Arselle, con la strada asciutta. Con la neve contate da 25 a 35 min, con pneumatici invernali o catene. In inverno c’è anche la linea N93 «Destinations Neige», che sale dal centro di Uriage-les-Bains a Chamrousse 1650, 1750 e al plateau de l’Arselle in circa 30 min, con orari invernali dal 19 dicembre 2026 all’11 aprile 2027. Non passa davanti al monolocale: prendete prima il bus 23 fino al centro. Verificate fermata e orari sul sito di Chamrousse.",
      },
    ],
  },
  info: {
    h2: "Info pratiche",
    items: [
      { label: "Arrivo", value: "Dalle 16:00, in autonomia, con una cassetta portachiavi. Comunicate in anticipo l’orario di arrivo." },
      { label: "Partenza", value: "Entro le 10:00" },
      { label: "Ingresso del palazzo", value: "2 gradini, poi altri 3 prima dell’ascensore" },
      { label: "Accesso al letto", value: "Sul soppalco, con una scala in legno con corrimano" },
      { label: "Bambini", value: "Benvenuti, nel limite di 2 persone in tutto. Niente lettino per neonati né letto aggiuntivo." },
      { label: "Età minima", value: "18 anni per chi prenota" },
      { label: "Regole della casa", value: "Vietato fumare. Animali non ammessi. Niente feste né eventi." },
      { label: "Silenzio", value: "Richiesto dalle 19:00 alle 8:00" },
      { label: "Chi vi ospita", value: "Aurélie Conciergerie, +33 6 89 71 92 31. Aurélie parla francese. Potete anche scriverle su Booking.com o Airbnb." },
      { label: "Indirizzo", value: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains)" },
    ],
  },
  cta: {
    h2: "Prezzi e prenotazione",
    price: "Da {price} a notte",
    text: "Il prezzo dipende dalla stagione e dalla durata del soggiorno. Scegliete le date: Booking.com mostra la tariffa esatta e le disponibilità, e prenotate con pagamento sicuro. Per un ciclo di cure, prenotate appena conoscete le date dei trattamenti, come consigliano le terme.",
    question: "Una domanda prima di prenotare? Aurélie risponde in francese al +33 6 89 71 92 31.",
  },
  mobileBar: {
    book: "Vedi prezzi e disponibilità",
    bookShort: "Prezzi e disponibilità",
    priceFrom: "Da {price} a notte",
    sheetTitle: "Le date del soggiorno",
    close: "Chiudi",
  },
  footer: {
    name: "Le Cocon d’Uriage",
    tagline: "Monolocale arredato per 2 persone a Uriage-les-Bains, nelle Alpi francesi, tra le terme e Chamrousse.",
    address: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains)",
    bookingLink: "Il monolocale su Booking.com",
    airbnbLink: "Il monolocale su Airbnb",
    languages: "Altre lingue",
    legal: "Note legali (in francese)",
    copyright: "© {year} Le Cocon d’Uriage",
  },
};

export default it;
