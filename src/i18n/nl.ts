import type { Dict } from '.';

// Dutch dictionary (Netherlands Dutch, also natural for Flemish readers; u-vorm).
// Same shape as fr.ts. Localised per docs/copy-fr.md §5.1 and §5.6:
// - "Séjours": ski first, then the thermal stay, then Grenoble.
// - FAQ in the English order; "gîte ou meublé ?" becomes "vakantiewoning of hotel?" (with the
//   weekend/week/month answer), the walking question is merged into the thermal-stay answer,
//   and two questions are added: nearest airport and the host's language.
// - Phone always in international format, no "from abroad" line. Aurélie speaks French only.
// - Times as "6.09 uur"; quotes as “…”; no-break space between a number and its unit.
const nl: Dict = {
  meta: {
    title: "Studio Uriage-les-Bains: wintersport Chamrousse | Le Cocon",
    description: "Vakantiewoning voor 2 in Uriage-les-Bains, vanaf € 35 per nacht: studio van 23 m², lift, gratis parkeren, uitzicht op de bergen. Chamrousse op 20 min.",
    ogTitle: "Le Cocon d’Uriage, studio onder het dak voor 2 in Uriage-les-Bains bij Grenoble",
    ogDescription: "Studio van 23 m² op de bovenste verdieping, met lift en gratis privéparkeerplaats, naast de golfbaan. Thermen op 5 min met de auto, Chamrousse op 20 min.",
    ogImageAlt: "Uitzicht vanuit de studio op de golfbaan van Uriage-les-Bains, de huizen in het dal en de beboste bergen",
  },
  skip: "Naar de hoofdinhoud",
  nav: {
    label: "Onderdelen van de pagina",
    home: "Le Cocon d’Uriage, terug naar boven",
    studio: "De studio",
    stays: "Uw verblijf",
    area: "Omgeving",
    reviews: "Beoordelingen",
    faq: "Vragen",
    info: "Praktisch",
    book: "Reserveren",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Bel Aurélie op +33 6 89 71 92 31 (zij spreekt Frans)",
    language: "Taal",
    languageMenu: "Kies een andere taal",
  },
  // Written in Dutch: shown to visitors whose browser prefers Dutch while on another page.
  langSuggest: {
    text: "Deze pagina is er ook in het Nederlands.",
    action: "Lees in het Nederlands",
    dismiss: "Nee, bedankt",
    dismissLabel: "Dit bericht sluiten",
  },
  hero: {
    h1: "Le Cocon d’Uriage, studio onder het dak voor 2 in Uriage-les-Bains bij Grenoble",
    lead: "Studio van 23 m² in het kuuroord Uriage-les-Bains, aan de kant van Vaulnaveys-le-Haut, naast de golfbaan. Hij ligt op de 4e en bovenste verdieping, met lift, op het zuiden en met uitzicht op de bergen. Gratis privéparkeerplaats. De thermen liggen op 5 min met de auto, en de bus naar de thermen stopt voor de deur. De pistes van Chamrousse liggen op 20 min.",
    keyFact: "Thermen op 5 min met de auto, bushalte voor de deur",
    rating: {
      word: "Fantastisch",
      count: "3 beoordelingen op Booking.com",
      label: "Booking.com-score: 9,0 van 10, “Fantastisch”, op basis van 3 beoordelingen",
      link: "Lees de beoordelingen",
    },
  },
  gallery: {
    open: "Bekijk de {n} foto’s",
    title: "Foto’s van Le Cocon d’Uriage",
    close: "Sluiten",
    closeLabel: "Fotogalerij sluiten",
  },
  // Alt texts, also used as captions.
  photos: {
    "cafe-nespresso-bouilloire": "Nespresso-apparaat, waterkoker en potten met cups op een plank tussen twee balken",
    "chambre-mezzanine-velux-lit-160": "Bed van 160 cm op de mezzanine onder het houten schuine dak, met een dakraam en twee gele kussens",
    "coin-repas-salon": "Tafel gedekt voor twee voor de zithoek, links de leuning van de trap naar de mezzanine",
    "cuisine-equipee-lave-linge": "Kitchenette langs een oude balk: kookplaat, gootsteen, koelkast, magnetron en wasmachine",
    "residence-avenue-du-golf": "Gele gevel van het appartementengebouw aan de Avenue du Golf, met de dakramen van de bovenste verdieping",
    "salle-de-bain-baignoire": "Badkamer met bad en douchescherm, wastafel onder een verlichte spiegel, wc en droogrek aan het plafond",
    "salle-de-bain-vasque": "Wastafel op een wit kastje, wc, ladekast en hangruimte met kleerhangers in de badkamer",
    "salon-canape": "Zithoek onder een dakraam: grijze bank met gele kussens, ronde salontafels en televisie",
    "sejour-poutres-apparentes": "Woonkamer onder de oude balken, met bank, staande lamp, dakraam en kitchenette achterin",
    "studio-mezzanine-vue-ensemble": "Overzicht van de studio: bank, salontafels, tafel voor twee en houten trap naar de mezzanine",
    "table-a-manger": "Houten tafel gedekt voor twee, met de zithoek en de kitchenette op de achtergrond",
    "vue-golf-uriage": "Een golfer op de oefenbaan van de golfbaan van Uriage-les-Bains, aan de voet van de beboste heuvels",
    "vue-montagnes-depuis-le-studio": "Uitzicht vanuit de studio op de golfbaan van Uriage-les-Bains, de huizen in het dal en de beboste bergen",
  },
  form: {
    legend: "Uw reisdata",
    priceFrom: "Vanaf {price} per nacht",
    arrival: "Aankomst",
    departure: "Vertrek",
    shortcutsLabel: "Duur van het verblijf",
    week: "1 week",
    cure: "3 weken (kuur)",
    nightOne: "1 nacht",
    nights: "{n} nachten",
    pickArrival: "Kies eerst uw aankomstdatum.",
    guests: "Gasten",
    guestOne: "1 gast",
    guestTwo: "2 gasten",
    submit: "Bekijk prijzen en beschikbaarheid",
    handoff: "U gaat verder op Booking.com, waar u veilig reserveert en betaalt.",
    airbnbPrefix: "Liever Airbnb?",
    airbnbLink: "Bekijk de advertentie op Airbnb",
    question: "Een vraag? Bel Aurélie op +33 6 89 71 92 31 (zij spreekt Frans)",
  },
  contact: {
    // Empty phoneAbroad: the visible number is already international.
    name: "Aurélie Conciergerie",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Bel Aurélie op +33 6 89 71 92 31 (zij spreekt Frans)",
    phoneAbroad: "",
    question: "Een vraag? Bel Aurélie",
    scope: "Aurélie spreekt Frans en helpt u graag met uw vragen. U kunt haar ook schrijven via de berichtenfunctie van Booking.com of Airbnb. Reserveren en betalen doet u via Booking.com of Airbnb.",
  },
  studio: {
    h2: "De studio: 23 m² op de bovenste verdieping, bed van 160 cm op de mezzanine",
    paragraphs: [
      "Le Cocon d’Uriage is een gemeubileerde vakantiestudio van 23 m² voor 2 personen. Hij ligt op de 4e en bovenste verdieping van een rustig appartementengebouw aan de Avenue du Golf, met lift. Onder het dak: oude houten balken, lichte houten lambrisering en daglicht door de dakramen. De ramen kijken uit op de golfbaan en de bergen.",
      "Beneden vindt u de entree, de eethoek, de zithoek met bank, de kitchenette en de badkamer met bad. Een houten trap met leuning gaat naar de mezzanine. Daar staat het bed van 160 × 200 cm, onder een dakraam. Aan de zijkanten loopt het plafond schuin mee met het dak.",
      "Voor een verblijf van enkele weken is alles aanwezig: ingerichte keuken, wasmachine, wifi, bedlinnen en handdoeken. Aurélie, uw gastvrouw, woont al 40 jaar in de gemeente en geeft u graag tips (in het Frans) over de markten, de winkels en de wandelpaden.",
    ],
    facts: [
      { label: "Oppervlakte", value: "23 m²" },
      { label: "Gasten", value: "2 personen" },
      { label: "Bed", value: "1 bed van 160 × 200 cm, op de mezzanine" },
      { label: "Verdieping", value: "4e en bovenste, met lift" },
      { label: "Ligging", value: "Op het zuiden, uitzicht op de bergen" },
      { label: "Badkamer", value: "Bad, wastafel en wc" },
      { label: "Parkeren", value: "1 gratis privéparkeerplaats" },
      { label: "Internet", value: "Wifi inbegrepen" },
    ],
    amenitiesTitle: "Voorzieningen: ingerichte keuken, wasmachine, bad, wifi en gratis parkeren",
    // Same order as ROOM_PHOTOS in src/photos.ts: bedroom, kitchen, bathroom, living room.
    rooms: [
      {
        title: "Slaapkamer op de mezzanine",
        items: [
          "Bed van 160 × 200 cm onder een dakraam",
          "Lakens, dekbed en kussens aanwezig",
          "Verduisterende rolgordijnen of gordijnen",
        ],
      },
      {
        title: "Keuken",
        items: [
          "Kookplaat en koelkast",
          "Combi-oven: magnetron en grill",
          "Nespresso-apparaat, een paar cups en waterkoker",
          "Broodrooster en raclettestel",
          "Kookpannen, koekenpannen, servies en wijnglazen",
          "Olie, zout en peper",
          "Wasmachine, met één portie wasmiddel",
        ],
      },
      {
        title: "Badkamer",
        items: [
          "Bad met douchescherm",
          "Wastafel en wc",
          "Föhn",
          "Handdoeken aanwezig",
          "Hangruimte, kleerhangers en ladekast",
          "Droogrek",
        ],
      },
      {
        title: "Woonkamer en praktisch",
        items: [
          "Bank, salontafels en tafel voor twee",
          "Flatscreen-tv",
          "Verwarming en losse ventilatoren",
          "Een paar boeken",
          "Zelfstandig inchecken met sleutelkluisje",
          "Rookmelder",
          "Niet aanwezig: airconditioning, droger, babybedje",
        ],
      },
    ],
  },
  stays: {
    h2: "Vakantiewoning in Uriage-les-Bains: wintersport, kuur of Grenoble",
    intro: "Wintersport van december tot april, kuren van eind maart tot begin december, Grenoble het hele jaar door.",
    // Dutch order: ski first (docs/copy-fr.md §5.6).
    items: [
      {
        title: "Appartement bij Chamrousse: de pistes op 20 minuten",
        figure: "20 min",
        figureLabel: "met de auto naar Chamrousse 1750",
        text: "Voor een skivakantie in Chamrousse ligt de studio aan de goede weg: de Avenue du Golf gaat rechtstreeks naar het skigebied. Bij droog weer rijdt u in 20 min naar Chamrousse 1750 (Roche-Béranger), in 22 min naar Recoin (1650) en in 21 min naar het plateau de l’Arselle om te langlaufen. Bij sneeuw rekent u op 25 tot 35 min, met winterbanden of sneeuwkettingen. ’s Avonds slaapt u rustig in het dal, en de auto staat op uw eigen parkeerplaats. Skiseizoen 2026-2027: van 5 december tot 11 april, afhankelijk van de sneeuw.",
      },
      {
        title: "Kuuroord Uriage-les-Bains: uw kuur van 3 weken in de thermen",
        figure: "10 min",
        figureLabel: "van deur tot deur met de bus naar de thermen",
        text: "Een kuur in de thermen van Uriage-les-Bains (bij huidaandoeningen, reuma en gewrichtsklachten of luchtwegklachten) telt 18 behandeldagen. Meestal verblijft u dus 3 weken ter plaatse. Lange verblijven zijn welkom in de studio, en u hebt alles om te leven als thuis: ingerichte keuken, wasmachine, bad, lift. Bus 23 stopt voor de deur, op werkdagen vanaf 6.09 uur, en zet u af op 3 min lopen van de thermen. Met de auto bent u er in 5 min. Het kuurseizoen 2027 is aangekondigd van 29 maart tot 4 december. Het thermale spa is het hele jaar open, ook als u geen kuur volgt.",
      },
      {
        title: "Overnachten bij Grenoble: Alpexpo en ziekenhuis op 20 minuten, golf voor de deur",
        figure: "21 min",
        figureLabel: "met de auto naar het centrum van Grenoble",
        text: "Voor een beurs in Alpexpo (17 min met de auto), een afspraak in het academisch ziekenhuis CHU Grenoble Alpes (22 min) of een werkopdracht in de stad is de studio een rustige plek voor een kort verblijf, met wifi en zelfstandige aankomst. Zonder auto brengt bus 23 u in 22 min naar de universiteitscampus. Om tot rust te komen ligt de golfbaan van Uriage-les-Bains op 3 min lopen en het kuurpark op een paar minuten. In de zomer trekt de klim naar Chamrousse wielrenners en wandelaars.",
      },
    ],
  },
  area: {
    h2: "Waar ligt de studio? In Uriage-les-Bains, aan de kant van Vaulnaveys-le-Haut",
    intro: "De studio ligt aan de Avenue du Golf, in het gehucht Les Alberges, in de gemeente Vaulnaveys-le-Haut. Het kuuroord Uriage-les-Bains ligt op het grondgebied van deze gemeente en van Saint-Martin-d’Uriage, waar de thermen staan. De Avenue du Golf is ook de weg naar Chamrousse: vanaf de studio zijn Grenoble en de pistes allebei 20 min rijden.",
    profile: {
      title: "Van het centrum van Grenoble naar de pistes van Chamrousse",
      caption: "De studio ligt halverwege: 21 min van het centrum van Grenoble, 20 min van de pistes.",
      axisTime: "Reistijd met de auto vanaf de studio",
      // Altitudes come from ALTITUDE in src/site.ts (measured, rounded).
      altitude: "≈ {n} m",
      points: {
        grenoble: { name: "Grenoble", time: "21 min met de auto" },
        thermes: { name: "Thermen van Uriage-les-Bains", time: "5 min met de auto · 10 min met de bus" },
        studio: { name: "Le Cocon", time: "De studio" },
        chamrousse: { name: "Chamrousse 1750", time: "20 min met de auto" },
      },
    },
    thermesTitle: "Met de bus, de auto of te voet naar de thermen van Uriage-les-Bains",
    thermesText: "Bus 23 (vervoersnet M réso) stopt bij halte Les Alberges, voor de deur van het gebouw. Dit is de lijn die de thermen (Thermes d’Uriage) hun kuurgasten aanraden. Stap na 5 min uit bij Uriage Gare en loop nog 3 min: ongeveer 10 min van deur tot deur, zonder wachttijd. Op werkdagen vertrekt de eerste bus om 6.09 uur, daarna elke 15 tot 30 min. Met de auto bent u er in 5 min. Te voet doet u ongeveer 25 min over 1,9 km.",
    busNote: "Dienstregeling van december 2026. Controleer de tijden vóór uw verblijf op de website van M réso.",
    distancesTitle: "Reistijden vanaf de studio",
    distances: [
      { place: "Bushalte Les Alberges (lijn 23)", time: "Voor de deur" },
      { place: "Golfbaan van Uriage-les-Bains (clubhuis)", time: "3 min lopen" },
      { place: "Dichtstbijzijnde bakker (La Tuilerie)", time: "12 min lopen" },
      { place: "Thermen van Uriage-les-Bains", time: "5 min met de auto · 10 min met de bus · 25 min lopen" },
      { place: "Winkels en apotheken in Uriage-les-Bains of Vaulnaveys-le-Haut", time: "3 min met de auto" },
      { place: "Casino van Uriage-les-Bains en restaurant Maison Aribert (2 Michelinsterren)", time: "4 min met de auto" },
      { place: "Openluchtzwembad van Saint-Martin-d’Uriage (alleen in de zomer)", time: "6 min met de auto" },
      { place: "Domaine de Vizille, museum van de Franse Revolutie", time: "12 min met de auto" },
      { place: "Alpexpo (beurs- en congrescentrum)", time: "17 min met de auto" },
      { place: "Chamrousse 1750 (Roche-Béranger)", time: "20 min met de auto" },
      { place: "Centrum van Grenoble (place Victor-Hugo)", time: "21 min met de auto" },
      { place: "CHU Grenoble Alpes, academisch ziekenhuis (La Tronche)", time: "22 min met de auto · 35 tot 45 min met bus en tram" },
      { place: "Treinstation van Grenoble", time: "24 min met de auto" },
      { place: "Luchthaven Grenoble-Alpes-Isère", time: "51 min met de auto" },
    ],
    note: "Reistijden met de auto zonder files of sneeuw. In de spits of in de winter rekent u beter wat ruimer.",
    mapLink: "Openen in Google Maps",
    directionsLink: "Route plannen",
  },
  reviews: {
    h2: "Beoordelingen van gasten",
    scoreWord: "Fantastisch",
    scoreLabel: "van 10 · 3 beoordelingen op Booking.com",
    categoriesScore: "10/10 in elke categorie",
    categoriesLabel: "Personeel, faciliteiten, netheid, comfort, prijs-kwaliteitverhouding en locatie",
    hostLine: "Aurélie, uw gastvrouw, is Superhost op Airbnb: 4,88/5 uit 33 beoordelingen, voor al haar accommodaties samen.",
    allLink: "Lees alle beoordelingen op Booking.com",
    // `date` and `translated` may be empty: nothing is rendered for them.
    items: [
      {
        name: "Marie-Hélène",
        origin: "Frankrijk",
        source: "Booking.com",
        date: "",
        text: "“We werden stap voor stap begeleid bij onze aankomst. De studio is goed ingericht en schoon. Heel goed bed.”",
        translated: "Vertaald uit het Frans",
      },
      {
        name: "Thomas",
        origin: "Duitsland",
        source: "Booking.com",
        date: "",
        text: "“Er is alles wat je nodig hebt! De ruimte in deze gezellige accommodatie is praktisch en perfect benut. Ik kom zeker terug.”",
        translated: "Vertaald uit het Duits",
      },
      {
        name: "Gilles",
        origin: "Frankrijk",
        source: "Airbnb",
        date: "oktober 2026",
        text: "“Heel leuk verblijf, erg knus.”",
        translated: "Vertaald uit het Frans",
      },
    ],
  },
  faq: {
    h2: "Veelgestelde vragen",
    intro: "Nog een andere vraag? Bel Aurélie op +33 6 89 71 92 31. Zij woont al 40 jaar in de gemeente en kent de omgeving goed. Aurélie spreekt Frans; u kunt haar ook een bericht sturen via Booking.com of Airbnb.",
    // Dutch order (docs/copy-fr.md §5.6): ski, ski bus, airport, parking, arrival, language,
    // accessibility, thermal stay, holiday home or hotel, direct booking.
    items: [
      {
        q: "Hoe ver is het van de studio naar het skigebied Chamrousse?",
        a: "Bij droog weer rijdt u in 20 min naar Chamrousse 1750 (Roche-Béranger), in 22 min naar Chamrousse 1650 (Recoin) en in 21 min naar het plateau de l’Arselle. Bij sneeuw rekent u op 25 tot 35 min, met winterbanden of sneeuwkettingen. De weg naar het skigebied loopt langs het gebouw: dat is de Avenue du Golf.",
      },
      {
        q: "Rijdt er een skibus tussen Uriage-les-Bains en Chamrousse?",
        a: "Ja, in de winter. Lijn N93 “Destinations Neige” rijdt van Uriage-les-Bains naar Chamrousse 1650, 1750 en het plateau de l’Arselle, in ongeveer 30 min. Deze bus stopt niet bij de studio: neem eerst bus 23 naar het centrum van Uriage-les-Bains. De winterdienstregeling loopt van 19 december 2026 tot 11 april 2027. Controleer de halte en de tijden op de website van Chamrousse.",
      },
      {
        q: "Wat is het dichtstbijzijnde vliegveld?",
        a: "Luchthaven Grenoble-Alpes-Isère ligt op 51 min met de auto, Lyon-Saint-Exupéry op ongeveer 1 uur en 20 min en Genève op ruim 2 uur. Het treinstation van Grenoble ligt op 24 min. Deze tijden gelden zonder files of sneeuw.",
      },
      {
        q: "Is parkeren gratis?",
        a: "Ja. Bij het gebouw hoort een eigen parkeerplaats voor de studio, zonder extra kosten. U rijdt binnen via een slagboom met code; die code krijgt u op de dag van aankomst. Tijdens een kuur kunt u de auto laten staan, want de bus naar de thermen stopt voor de deur.",
      },
      {
        q: "Hoe gaat de aankomst? Kan ik laat aankomen?",
        a: "U checkt zelfstandig in, vanaf 16.00 uur: de sleutels liggen in een beveiligd sleutelkluisje en u krijgt de instructies vóór uw komst. Laat vooraf weten hoe laat u aankomt. Op Booking.com is aankomst mogelijk tot 22.00 uur. Komt u later, bijvoorbeeld na een lange autorit? Vraag het dan vóór het boeken aan Aurélie, met een bericht via Booking.com of Airbnb, of telefonisch in het Frans op +33 6 89 71 92 31. Vertrek vóór 10.00 uur.",
      },
      {
        q: "Spreekt de gastvrouw Nederlands of Engels?",
        a: "Aurélie spreekt alleen Frans. U kunt haar ook schrijven via de berichtenfunctie van Booking.com of Airbnb. De instructies voor uw aankomst krijgt u vóór uw komst.",
      },
      {
        q: "Is de studio geschikt voor ouderen of voor wie minder goed ter been is?",
        a: "Gedeeltelijk, en dat weet u het best vóór het boeken. Een lift gaat naar de 4e verdieping, maar bij de ingang van het gebouw zijn eerst 2 treden en daarna 3 treden. Het bed staat op de mezzanine, bereikbaar via een rechte, vrij steile houten trap met leuning. De badkamer heeft een bad, geen inloopdouche. De studio is dus niet geschikt voor een rolstoel.",
      },
      {
        q: "Is de studio geschikt voor een kuur van 3 weken in de thermen van Uriage-les-Bains?",
        a: "Ja. Lange verblijven zijn welkom, ook van 28 dagen of langer. U hebt een ingerichte keuken, een wasmachine, een bad, de lift en een gratis parkeerplaats. De thermen liggen op 1,9 km: 5 min met de auto, ongeveer 10 min met de bus, 25 min lopen. Bus 23 stopt voor de deur, op werkdagen vanaf 6.09 uur, en zet u af bij Uriage Gare, op 3 min lopen van de thermen. Loopt u niet graag ver, neem dan de bus of de auto. In het formulier toont de knop “3 weken (kuur)” de totaalprijs voor uw data op Booking.com.",
      },
      {
        q: "Is het een vakantiewoning of een hotel?",
        a: "Het is een vakantiewoning: u huurt de hele studio, en de keuken, de badkamer en de parkeerplaats zijn alleen voor u. Er is geen receptie en geen ontbijt. U checkt zelfstandig in en Aurélie is telefonisch bereikbaar, in het Frans. U kunt een weekend, een week of een maand huren, als de studio vrij is. Vul uw data in het formulier in: Booking.com toont meteen de vrije nachten, de prijs en, als dat geldt, het minimumaantal nachten voor die data.",
      },
      {
        q: "Kan ik rechtstreeks bij de eigenaar boeken?",
        a: "Reserveren en betalen gaat via Booking.com of Airbnb, met een beveiligde betaling. Daar ziet u ook de exacte prijs voor uw data. Vóór het boeken kunt u Aurélie bellen op +33 6 89 71 92 31 met een vraag over uw skivakantie, uw kuur, de toegang of de duur van uw verblijf. Zij spreekt Frans; u kunt haar ook schrijven via Booking.com of Airbnb.",
      },
    ],
  },
  info: {
    h2: "Praktische informatie",
    items: [
      { label: "Aankomst", value: "Vanaf 16.00 uur, zelfstandig, met een sleutelkluisje. Laat vooraf weten hoe laat u aankomt." },
      { label: "Vertrek", value: "Vóór 10.00 uur" },
      { label: "Ingang van het gebouw", value: "2 treden, daarna 3 treden vóór de lift" },
      { label: "Naar het bed", value: "Op de mezzanine, via een houten trap met leuning" },
      { label: "Kinderen", value: "Welkom, met maximaal 2 personen in totaal. Geen babybedje of extra bed." },
      { label: "Minimumleeftijd", value: "18 jaar voor wie boekt" },
      { label: "Huisregels", value: "Niet roken. Geen huisdieren. Geen feesten of evenementen." },
      { label: "Rust", value: "Stilte gevraagd van 19.00 tot 8.00 uur" },
      { label: "Uw gastvrouw", value: "Aurélie Conciergerie, +33 6 89 71 92 31. Aurélie spreekt Frans." },
      { label: "Adres", value: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains), Frankrijk" },
    ],
  },
  cta: {
    h2: "Prijzen en reserveren",
    price: "Vanaf {price} per nacht",
    text: "De prijs hangt af van het seizoen en de duur van uw verblijf. Kies uw data: Booking.com toont de exacte prijs en de beschikbaarheid, en u reserveert met een beveiligde betaling. Voor een kuur reserveert u het best zodra uw behandeldata bekend zijn, zoals de thermen aanraden.",
    question: "Een vraag vóór het boeken? Bel Aurélie op +33 6 89 71 92 31 (zij spreekt Frans).",
  },
  mobileBar: {
    book: "Bekijk prijzen en beschikbaarheid",
    bookShort: "Bekijk beschikbaarheid",
    priceFrom: "Vanaf {price} per nacht",
    sheetTitle: "Uw reisdata",
    close: "Sluiten",
  },
  footer: {
    name: "Le Cocon d’Uriage",
    tagline: "Gemeubileerde vakantiestudio voor 2 personen in Uriage-les-Bains, tussen de thermen en Chamrousse.",
    address: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains), Frankrijk",
    bookingLink: "De studio op Booking.com",
    airbnbLink: "De studio op Airbnb",
    languages: "Andere talen",
    legal: "Juridische informatie (in het Frans)",
    copyright: "© {year} Le Cocon d’Uriage",
  },
};

export default nl;
