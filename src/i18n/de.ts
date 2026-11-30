import type { Dict } from '.';

// German dictionary (de-DE, also read in Austria and Switzerland): same shape as fr.ts.
// Typography: U+00A0 between number and unit (23 m², 20 Min., 6:09 Uhr) and in phone numbers,
// „…“ quotes, ’ apostrophe. German keeps ß (Swiss readers understand it).
// Adaptations from docs/copy-fr.md §5.3: ski first in "stays", FAQ reordered, "gîte" question replaced
// by "Privatwohnung oder Hotel?", airport and language questions added (week/month and thermes-distance
// answers folded into the booking and thermal-stay answers). Host speaks French only: said where we invite calls.
const de: Dict = {
  meta: {
    title: "Ferienwohnung Uriage-les-Bains nahe Chamrousse & Grenoble",
    description: "Studio mit 23 m² für 2 in Uriage-les-Bains, ab 35 € pro Nacht: kostenloser Parkplatz, Aufzug, Bergblick. Skigebiet Chamrousse 20 Min., Thermalbad 5 Min.",
    ogTitle: "Le Cocon d’Uriage, Studio unterm Dach für 2 in Uriage-les-Bains bei Grenoble",
    ogDescription: "Studio mit 23 m² im obersten Stock, mit Aufzug und kostenlosem Privatparkplatz, direkt am Golfplatz. Thermen 5 Min. mit dem Auto, Chamrousse 20 Min.",
    ogImageAlt: "Blick vom Studio auf den Golfplatz von Uriage-les-Bains, die Häuser im Tal und die bewaldeten Berge",
  },
  skip: "Zum Hauptinhalt springen",
  nav: {
    label: "Abschnitte der Seite",
    home: "Le Cocon d’Uriage, zurück zum Seitenanfang",
    studio: "Das Studio",
    stays: "Aufenthalte",
    area: "Umgebung",
    reviews: "Bewertungen",
    faq: "Fragen",
    info: "Praktische Infos",
    book: "Buchen",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Aurélie unter +33 6 89 71 92 31 anrufen (sie spricht Französisch)",
    language: "Sprache",
    languageMenu: "Andere Sprache wählen",
  },
  // Written in German: shown to German-speaking visitors on the other locales' pages.
  langSuggest: {
    text: "Diese Seite gibt es auch auf Deutsch.",
    action: "Auf Deutsch lesen",
    dismiss: "Nein, danke",
    dismissLabel: "Hinweis schließen",
  },
  hero: {
    h1: "Le Cocon d’Uriage, Studio unterm Dach für 2 in Uriage-les-Bains bei Grenoble",
    lead: "Studio mit 23 m² in Uriage-les-Bains bei Grenoble (Gemeinde Vaulnaveys-le-Haut), direkt am Golfplatz. Es liegt im 4. und obersten Stock, mit Aufzug, nach Süden ausgerichtet, mit Blick auf die Berge. Kostenloser Privatparkplatz. Zu den Pisten von Chamrousse fahren Sie 20 Min., zu den Thermen (Thermes d’Uriage) 5 Min. Der Bus zu den Thermen hält direkt vor dem Haus.",
    keyFact: "Chamrousse 20 Min. mit dem Auto, Bus zu den Thermen vor der Tür",
    rating: {
      word: "Hervorragend",
      count: "3 Bewertungen auf Booking.com",
      label: "Booking.com-Bewertung: 9,0 von 10, „Hervorragend“, aus 3 Bewertungen",
      link: "Bewertungen lesen",
    },
  },
  gallery: {
    open: "Alle {n} Fotos ansehen",
    title: "Fotos von Le Cocon d’Uriage",
    close: "Schließen",
    closeLabel: "Galerie schließen",
  },
  // Alt texts, also used as captions.
  photos: {
    "cafe-nespresso-bouilloire": "Nespresso-Maschine, Wasserkocher und Gläser mit Kapseln auf einem Regal zwischen zwei Balken",
    "chambre-mezzanine-velux-lit-160": "Bett (160 cm) auf der Schlafgalerie unter der holzverkleideten Dachschräge, mit Dachfenster und zwei gelben Kissen",
    "coin-repas-salon": "Für zwei gedeckter Tisch vor der Sitzecke, links das Geländer der Treppe zur Schlafgalerie",
    "cuisine-equipee-lave-linge": "Küchenzeile entlang eines alten Balkens: Kochfeld, Spüle, Kühlschrank, Mikrowelle und Waschmaschine",
    "residence-avenue-du-golf": "Gelbe Fassade des Wohnhauses an der Avenue du Golf, mit den Dachfenstern des obersten Stocks",
    "salle-de-bain-baignoire": "Bad mit Badewanne und Duschwand, Waschbecken unter beleuchtetem Spiegel, WC und Wäscheständer an der Decke",
    "salle-de-bain-vasque": "Waschbecken auf weißem Unterschrank, WC, Kommode und Kleiderstange mit Bügeln im Bad",
    "salon-canape": "Sitzecke unter einem Dachfenster: graues Sofa mit gelben Kissen, runde Couchtische und Fernseher",
    "sejour-poutres-apparentes": "Wohnraum unter alten Balken, mit Sofa, Stehlampe, Dachfenster und Küchenzeile im Hintergrund",
    "studio-mezzanine-vue-ensemble": "Gesamtansicht des Studios: Sofa, Couchtische, Tisch für zwei und Holztreppe zur Schlafgalerie",
    "table-a-manger": "Für zwei gedeckter Holztisch, dahinter die Sitzecke und die Küchenzeile",
    "vue-golf-uriage": "Ein Golfer auf der Driving Range des Golf d’Uriage, vor bewaldeten Hügeln",
    "vue-montagnes-depuis-le-studio": "Blick vom Studio auf den Golfplatz von Uriage-les-Bains, die Häuser im Tal und die bewaldeten Berge",
  },
  form: {
    legend: "Ihre Reisedaten",
    priceFrom: "Ab {price} pro Nacht",
    arrival: "Anreise",
    departure: "Abreise",
    shortcutsLabel: "Aufenthaltsdauer",
    week: "1 Woche",
    cure: "3 Wochen (Kur)",
    nightOne: "1 Nacht",
    nights: "{n} Nächte",
    pickArrival: "Wählen Sie zuerst Ihr Anreisedatum.",
    guests: "Gäste",
    guestOne: "1 Gast",
    guestTwo: "2 Gäste",
    submit: "Preise und Verfügbarkeit ansehen",
    handoff: "Weiter auf Booking.com, wo Sie mit sicherer Zahlung buchen.",
    airbnbPrefix: "Lieber Airbnb?",
    airbnbLink: "Unterkunft auf Airbnb ansehen",
    question: "Eine Frage? Rufen Sie Aurélie an (auf Französisch): +33 6 89 71 92 31",
  },
  contact: {
    // Empty phoneAbroad: the international number is already the visible one.
    name: "Aurélie Conciergerie",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Aurélie unter +33 6 89 71 92 31 anrufen (sie spricht Französisch)",
    phoneAbroad: "",
    question: "Eine Frage? Rufen Sie Aurélie an",
    scope: "Aurélie beantwortet Ihre Fragen auf Französisch. Sie können ihr auch über Booking.com oder Airbnb schreiben. Gebucht und bezahlt wird über Booking.com oder Airbnb.",
  },
  studio: {
    h2: "Das Studio: 23 m² im obersten Stock, Doppelbett auf der Schlafgalerie",
    paragraphs: [
      "Le Cocon d’Uriage ist ein möbliertes Ferienstudio mit 23 m² für 2 Personen. Es liegt im 4. und obersten Stock eines ruhigen Wohnhauses an der Avenue du Golf, mit Aufzug. Unter dem Dachstuhl: alte Holzbalken, helle Holzverkleidung und Licht durch die Dachfenster. Von den Fenstern sehen Sie den Golfplatz und die Berge.",
      "Unten liegen der Eingang, der Essplatz, die Sitzecke mit Sofa, die Küchenzeile und das Bad mit Badewanne. Eine Holztreppe mit Geländer führt hinauf zur Schlafgalerie. Dort steht das Bett (160 × 200 cm) unter einem Dachfenster. An den Seiten folgt die Decke der Dachschräge.",
      "Für einen Aufenthalt von mehreren Wochen ist alles Nötige da: ausgestattete Küche, Waschmaschine, WLAN, Bettwäsche und Handtücher. Ihre Gastgeberin Aurélie lebt seit 40 Jahren im Ort. Sie spricht Französisch und gibt Ihnen gern Tipps zu Märkten, Geschäften und Wanderwegen.",
    ],
    facts: [
      { label: "Fläche", value: "23 m²" },
      { label: "Gäste", value: "2 Personen" },
      { label: "Schlafen", value: "1 Bett 160 × 200 cm, auf der Schlafgalerie" },
      { label: "Etage", value: "4. und oberster Stock, mit Aufzug" },
      { label: "Ausrichtung", value: "Nach Süden, mit Blick auf die Berge" },
      { label: "Bad", value: "Badewanne, Waschbecken und WC" },
      { label: "Parken", value: "1 kostenloser Privatparkplatz" },
      { label: "Internet", value: "WLAN inklusive" },
    ],
    amenitiesTitle: "Ausstattung: Küche, Waschmaschine, Badewanne, WLAN und kostenloser Parkplatz",
    // Same order as ROOM_PHOTOS in src/photos.ts: bedroom, kitchen, bathroom, living room.
    rooms: [
      {
        title: "Schlafgalerie",
        items: [
          "Bett 160 × 200 cm unter einem Dachfenster",
          "Bettwäsche, Bettdecke und Kopfkissen inklusive",
          "Verdunkelnde Rollos oder Vorhänge",
        ],
      },
      {
        title: "Küche",
        items: [
          "Kochfeld und Kühlschrank",
          "Mikrowelle mit Grillfunktion",
          "Nespresso-Maschine, einige Kapseln und Wasserkocher",
          "Toaster und Raclette-Gerät",
          "Töpfe, Pfannen, Geschirr und Weingläser",
          "Öl, Salz und Pfeffer",
          "Waschmaschine, mit einer Portion Waschmittel",
        ],
      },
      {
        title: "Bad",
        items: [
          "Badewanne mit Duschwand",
          "Waschbecken und WC",
          "Haartrockner",
          "Handtücher inklusive",
          "Kleiderstange, Kleiderbügel und Kommode",
          "Wäscheständer",
        ],
      },
      {
        title: "Wohnen und Praktisches",
        items: [
          "Sofa, Couchtische und Esstisch für zwei",
          "Flachbildfernseher",
          "Heizung und mobile Ventilatoren",
          "Einige Bücher",
          "Selbstständige Anreise mit Schlüsselbox",
          "Rauchmelder",
          "Nicht vorhanden: Klimaanlage, Wäschetrockner, Babybett",
        ],
      },
    ],
  },
  stays: {
    h2: "Unterkunft in Uriage-les-Bains: Skiurlaub, Thermalkur oder Grenoble",
    intro: "Ski von Dezember bis April, Thermalkur von Ende März bis Anfang Dezember, Grenoble das ganze Jahr.",
    // German order: ski first (docs/copy-fr.md §5.3).
    items: [
      {
        title: "Unterkunft nahe Chamrousse: in 20 Minuten auf der Piste",
        figure: "20 Min.",
        figureLabel: "mit dem Auto bis Chamrousse 1750",
        text: "Eine Ferienwohnung im Tal, nah am Skigebiet: Die Avenue du Golf ist die Straße nach Chamrousse. Bei trockener Straße fahren Sie 20 Min. bis Chamrousse 1750 (Roche-Béranger), 22 Min. bis Recoin (1650) und 21 Min. bis zum Plateau de l’Arselle zum Langlaufen. Bei Schnee rechnen Sie eher mit 25 bis 35 Min., mit Winterreifen oder Schneeketten. Abends fahren Sie zurück ins ruhige Tal, und das Auto steht auf Ihrem eigenen Parkplatz. Saison 2026/27: vom 5. Dezember bis 11. April, je nach Schneelage.",
      },
      {
        title: "Ihr Kuraufenthalt: 3 Wochen im Thermalbad Uriage-les-Bains",
        figure: "10 Min.",
        figureLabel: "mit dem Bus von Tür zu Tür bis zu den Thermen",
        text: "Eine Thermalkur in den Thermes d’Uriage (Dermatologie, Rheumatologie, Atemwege) umfasst 18 Behandlungstage, also meist 3 Wochen vor Ort. Das Studio nimmt lange Aufenthalte an und hat alles für den Alltag: ausgestattete Küche, Waschmaschine, Badewanne, Aufzug. Der Bus 23 hält direkt vor dem Haus, werktags ab 6:09 Uhr. Von der Haltestelle Uriage Gare gehen Sie noch 3 Min. zu Fuß bis zu den Thermen. Mit dem Auto sind es 5 Min. Die Kursaison 2027 ist vom 29. März bis 4. Dezember angekündigt.",
      },
      {
        title: "Ferienwohnung bei Grenoble: Alpexpo und Uniklinik in 20 Minuten",
        figure: "21 Min.",
        figureLabel: "mit dem Auto bis ins Zentrum von Grenoble",
        text: "Für eine Messe im Messezentrum Alpexpo (17 Min. mit dem Auto), einen Termin im Universitätsklinikum CHU Grenoble Alpes (22 Min.) oder einen Arbeitseinsatz in der Stadt ist das Studio eine ruhige Unterkunft, mit WLAN und selbstständiger Anreise. Ohne Auto bringt Sie der Bus 23 in 22 Min. zum Universitätscampus. Zum Durchatmen: Der Golfplatz (Golf d’Uriage) liegt 3 Min. zu Fuß entfernt, der Kurpark wenige Minuten. Im Sommer zieht die Auffahrt nach Chamrousse Radfahrer und Wanderer an.",
      },
    ],
  },
  area: {
    h2: "Lage und Anreise: Uriage-les-Bains bei Grenoble, Französische Alpen",
    intro: "Das Studio liegt an der Avenue du Golf, im Ortsteil Les Alberges der Gemeinde Vaulnaveys-le-Haut. Der Kurort Uriage-les-Bains erstreckt sich über diese Gemeinde und über Saint-Martin-d’Uriage, wo die Thermen liegen. Die Avenue du Golf ist zugleich die Straße nach Chamrousse: Grenoble und die Pisten sind jeweils rund 20 Min. entfernt.",
    profile: {
      title: "Vom Zentrum von Grenoble zu den Pisten von Chamrousse",
      caption: "Das Studio liegt auf halbem Weg: 21 Min. bis ins Zentrum von Grenoble, 20 Min. bis zu den Pisten.",
      axisTime: "Fahrzeit mit dem Auto ab dem Studio",
      // Altitudes come from ALTITUDE in src/site.ts (measured, rounded).
      altitude: "≈ {n} m",
      points: {
        grenoble: { name: "Grenoble", time: "21 Min. mit dem Auto" },
        thermes: { name: "Thermes d’Uriage", time: "5 Min. mit dem Auto · 10 Min. mit dem Bus" },
        studio: { name: "Le Cocon", time: "Das Studio" },
        chamrousse: { name: "Chamrousse 1750", time: "20 Min. mit dem Auto" },
      },
    },
    thermesTitle: "Zum Thermalbad Uriage-les-Bains: mit dem Bus, dem Auto oder zu Fuß",
    thermesText: "Die Buslinie 23 (Netz M réso) hält an der Haltestelle Les Alberges, direkt vor dem Haus. Diese Linie empfehlen auch die Thermen ihren Kurgästen. Steigen Sie nach 5 Min. an der Haltestelle Uriage Gare aus und gehen Sie 3 Min. zu Fuß: etwa 10 Min. von Tür zu Tür, ohne Wartezeit. Werktags fährt der erste Bus um 6:09 Uhr, danach alle 15 bis 30 Min. Mit dem Auto sind es 5 Min. Zu Fuß brauchen Sie für 1,9 km etwa 25 Min.",
    busNote: "Fahrplan für Dezember 2026. Bitte prüfen Sie ihn vor Ihrer Reise auf der Website von M réso.",
    distancesTitle: "Fahr- und Gehzeiten ab dem Studio",
    distances: [
      { place: "Bushaltestelle Les Alberges (Linie 23)", time: "Direkt vor dem Haus" },
      { place: "Golf d’Uriage (Clubhaus)", time: "3 Min. zu Fuß" },
      { place: "Nächste Bäckerei (La Tuilerie)", time: "12 Min. zu Fuß" },
      { place: "Thermes d’Uriage (Thermalbad)", time: "5 Min. mit dem Auto · 10 Min. mit dem Bus · 25 Min. zu Fuß" },
      { place: "Geschäfte und Apotheken in Uriage-les-Bains oder Vaulnaveys-le-Haut", time: "3 Min. mit dem Auto" },
      { place: "Casino d’Uriage und Restaurant Maison Aribert (2 Michelin-Sterne)", time: "4 Min. mit dem Auto" },
      { place: "Freibad Saint-Martin-d’Uriage (im Sommer)", time: "6 Min. mit dem Auto" },
      { place: "Domaine de Vizille, Museum der Französischen Revolution", time: "12 Min. mit dem Auto" },
      { place: "Alpexpo (Messegelände)", time: "17 Min. mit dem Auto" },
      { place: "Chamrousse 1750 (Roche-Béranger)", time: "20 Min. mit dem Auto" },
      { place: "Zentrum von Grenoble (Place Victor-Hugo)", time: "21 Min. mit dem Auto" },
      { place: "CHU Grenoble Alpes, Universitätsklinikum (La Tronche)", time: "22 Min. mit dem Auto · 35 bis 45 Min. mit Bus und Straßenbahn" },
      { place: "Bahnhof Grenoble", time: "24 Min. mit dem Auto" },
      { place: "Flughafen Grenoble-Alpes-Isère", time: "51 Min. mit dem Auto" },
    ],
    note: "Fahrzeiten mit dem Auto ohne Stau und ohne Schnee berechnet. Im Berufsverkehr oder im Winter planen Sie mehr Zeit ein.",
    mapLink: "In Google Maps öffnen",
    directionsLink: "Route berechnen",
  },
  reviews: {
    h2: "Gästebewertungen",
    scoreWord: "Hervorragend",
    scoreLabel: "von 10 · 3 Bewertungen auf Booking.com",
    categoriesScore: "10/10 in jeder Kategorie",
    categoriesLabel: "Personal, Ausstattung, Sauberkeit, Komfort, Preis-Leistungs-Verhältnis und Lage",
    hostLine: "Ihre Gastgeberin Aurélie ist Superhost bei Airbnb: 4,88/5 aus 33 Bewertungen, über alle ihre Unterkünfte.",
    allLink: "Alle Bewertungen auf Booking.com lesen",
    // `date` and `translated` may be empty: nothing is rendered for them.
    items: [
      {
        name: "Marie-Hélène",
        origin: "Frankreich",
        source: "Booking.com",
        date: "",
        text: "„Wir wurden Schritt für Schritt durch die Anreise geführt. Das Studio ist gut eingerichtet und sauber. Sehr gutes Bett.“",
        translated: "Aus dem Französischen übersetzt",
      },
      {
        // Original German text (Booking.com), spelling only corrected.
        name: "Thomas",
        origin: "Deutschland",
        source: "Booking.com",
        date: "",
        text: "„Es gibt alles, was man braucht! Der Platz in dieser gemütlichen Unterkunft ist zweckmäßig und perfekt genutzt. Ich komme auf jeden Fall wieder.“",
        translated: "",
      },
      {
        name: "Gilles",
        origin: "Frankreich",
        source: "Airbnb",
        date: "Oktober 2026",
        text: "„Sehr nette Unterkunft, sehr gemütlich.“",
        translated: "Aus dem Französischen übersetzt",
      },
    ],
  },
  faq: {
    h2: "Häufige Fragen",
    intro: "Noch eine Frage? Rufen Sie Aurélie unter +33 6 89 71 92 31 an. Sie spricht Französisch, lebt seit 40 Jahren im Ort und kennt die Gegend gut. Sie können ihr auch eine Nachricht über Booking.com oder Airbnb schreiben.",
    // German order (docs/copy-fr.md §5.2–5.3): ski, ski bus, airport, parking, arrival, language,
    // accessibility, thermal stay, flat or hotel, booking.
    items: [
      {
        q: "Wie lange fahre ich von Uriage-les-Bains ins Skigebiet Chamrousse?",
        a: "Vom Studio aus fahren Sie bei trockener Straße 20 Min. bis Chamrousse 1750 (Roche-Béranger), 22 Min. bis Chamrousse 1650 (Recoin) und 21 Min. bis zum Plateau de l’Arselle. Bei Schnee rechnen Sie eher mit 25 bis 35 Min., mit Winterreifen oder Schneeketten. Die Straße ins Skigebiet führt direkt am Haus vorbei: Es ist die Avenue du Golf.",
      },
      {
        q: "Gibt es einen Skibus von Uriage-les-Bains nach Chamrousse?",
        a: "Ja, im Winter. Die Linie N93 „Destinations Neige“ fährt von Uriage-les-Bains nach Chamrousse 1650, 1750 und zum Plateau de l’Arselle, in etwa 30 Min. Sie hält nicht vor dem Studio: Nehmen Sie zuerst den Bus 23 bis ins Zentrum von Uriage-les-Bains. Der Winterfahrplan ist vom 19. Dezember 2026 bis 11. April 2027 angekündigt. Bitte prüfen Sie Haltestelle und Abfahrtszeiten auf der Website von Chamrousse.",
      },
      {
        q: "Welcher Flughafen liegt am nächsten?",
        a: "Am nächsten liegt der Flughafen Grenoble-Alpes-Isère, 51 Min. mit dem Auto, mit Flügen vor allem im Winter. Den Flughafen Lyon-Saint-Exupéry erreichen Sie in etwa 1 Std. 20 Min., Genf in etwa 2 Std. Vom Bahnhof Grenoble sind es 24 Min. Alle Zeiten gelten mit dem Auto und ohne Stau.",
      },
      {
        q: "Ist der Parkplatz kostenlos?",
        a: "Ja. Zum Studio gehört ein privater Stellplatz in der Wohnanlage, ohne Aufpreis. Die Einfahrt hat eine Schranke mit Code: Den Code erhalten Sie am Anreisetag. Während einer Kur kann das Auto stehen bleiben, denn der Bus zu den Thermen hält direkt vor dem Haus.",
      },
      {
        q: "Wie läuft die Anreise ab? Kann ich spät ankommen?",
        a: "Sie reisen selbstständig an, ab 16 Uhr: Die Schlüssel liegen in einer gesicherten Schlüsselbox, und Sie erhalten die Anleitung vor Ihrer Ankunft. Teilen Sie Ihre Ankunftszeit bitte vorher mit. Auf Booking.com ist die Anreise bis 22 Uhr vorgesehen. Wenn Sie später ankommen möchten, fragen Sie vor der Buchung nach: per Nachricht über Booking.com oder Airbnb oder telefonisch auf Französisch unter +33 6 89 71 92 31. Die Abreise ist vor 10 Uhr.",
      },
      {
        q: "Spricht die Gastgeberin Deutsch?",
        a: "Nein, Aurélie spricht Französisch. Sie können ihr auch eine Nachricht über Booking.com oder Airbnb schreiben. Am Telefon, unter +33 6 89 71 92 31, spricht sie Französisch. Für die Anreise mit Schlüsselbox brauchen Sie kein Telefonat: Die Anleitung erhalten Sie vor Ihrer Ankunft.",
      },
      {
        q: "Ist das Studio für ältere Menschen oder Menschen mit eingeschränkter Mobilität geeignet?",
        a: "Nur zum Teil, und das sollten Sie vor der Buchung wissen. Ein Aufzug fährt in den 4. Stock, doch am Hauseingang steigen Sie zuerst 2 Stufen und dann 3 Stufen. Das Bett steht auf der Schlafgalerie und ist über eine gerade, recht steile Holztreppe mit Geländer erreichbar. Das Bad hat eine Badewanne, keine ebenerdige Dusche. Für einen Rollstuhl ist das Studio daher nicht geeignet.",
      },
      {
        q: "Eignet sich das Studio für eine Kur im Thermalbad Uriage-les-Bains?",
        a: "Ja. Lange Aufenthalte sind möglich, auch ab 28 Tagen. Sie haben eine ausgestattete Küche, eine Waschmaschine, eine Badewanne, den Aufzug und einen kostenlosen Parkplatz. Die Thermen liegen etwa 1,9 km entfernt: 5 Min. mit dem Auto, etwa 10 Min. mit dem Bus, 25 Min. zu Fuß. Der Bus 23 fährt an der Haltestelle Les Alberges direkt vor dem Haus ab, werktags ab 6:09 Uhr, und hält an der Haltestelle Uriage Gare, 3 Min. zu Fuß von den Thermen. Wer nicht gut zu Fuß ist, nimmt besser Bus oder Auto. Im Formular zeigt die Schaltfläche „3 Wochen (Kur)“ den Gesamtpreis für Ihre Reisedaten auf Booking.com.",
      },
      {
        q: "Ist das eine Privatwohnung oder ein Hotel?",
        a: "Es ist eine Ferienwohnung: Sie mieten das ganze Studio, Küche, Bad und Parkplatz haben Sie für sich allein. Es gibt keine Rezeption und kein Frühstück. Sie reisen selbstständig mit der Schlüsselbox an, und Aurélie ist telefonisch erreichbar, auf Französisch.",
      },
      {
        q: "Kann ich direkt beim Eigentümer buchen?",
        a: "Gebucht und bezahlt wird über Booking.com oder Airbnb, mit sicherer Zahlung: Dort sehen Sie den genauen Preis für Ihre Reisedaten. Ob Wochenende, Woche oder Monat: Geben Sie Ihre Daten im Formular ein. Booking.com zeigt sofort die freien Nächte, den Preis und, falls es eine gibt, die Mindestaufenthaltsdauer. Aufenthalte ab 28 Tagen sind möglich. Für Fragen vor der Buchung erreichen Sie Aurélie unter +33 6 89 71 92 31, auf Französisch.",
      },
    ],
  },
  info: {
    h2: "Praktische Infos",
    items: [
      { label: "Anreise", value: "Ab 16 Uhr, selbstständig, mit Schlüsselbox. Teilen Sie Ihre Ankunftszeit bitte vorher mit." },
      { label: "Abreise", value: "Vor 10 Uhr" },
      { label: "Hauseingang", value: "2 Stufen, dann 3 Stufen bis zum Aufzug" },
      { label: "Zugang zum Bett", value: "Auf der Schlafgalerie, über eine Holztreppe mit Geländer" },
      { label: "Kinder", value: "Willkommen, mit höchstens 2 Personen insgesamt. Kein Babybett und kein Zustellbett." },
      { label: "Mindestalter", value: "18 Jahre für die buchende Person" },
      { label: "Hausregeln", value: "Nichtraucher. Keine Haustiere. Keine Partys oder Veranstaltungen." },
      { label: "Ruhezeiten", value: "Bitte Ruhe von 19 bis 8 Uhr" },
      { label: "Ihre Gastgeberin", value: "Aurélie Conciergerie, +33 6 89 71 92 31. Aurélie spricht Französisch. Sie können ihr auch über Booking.com oder Airbnb schreiben." },
      { label: "Adresse", value: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains)" },
    ],
  },
  cta: {
    h2: "Preise und Buchung",
    price: "Ab {price} pro Nacht",
    text: "Der Preis hängt von der Saison und der Aufenthaltsdauer ab. Wählen Sie Ihre Reisedaten: Booking.com zeigt den genauen Preis und die Verfügbarkeit, und Sie buchen mit sicherer Zahlung. Für eine Kur buchen Sie am besten, sobald Ihre Behandlungstermine feststehen, so wie es auch die Thermen empfehlen.",
    question: "Noch eine Frage vor der Buchung? Rufen Sie Aurélie an (auf Französisch): +33 6 89 71 92 31.",
  },
  mobileBar: {
    book: "Preise und Verfügbarkeit ansehen",
    bookShort: "Preise und Verfügbarkeit",
    priceFrom: "Ab {price} pro Nacht",
    sheetTitle: "Ihre Reisedaten",
    close: "Schließen",
  },
  footer: {
    name: "Le Cocon d’Uriage",
    tagline: "Ferienwohnung für 2 Personen in Uriage-les-Bains bei Grenoble, zwischen dem Thermalbad und dem Skigebiet Chamrousse.",
    address: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains)",
    bookingLink: "Das Studio auf Booking.com",
    airbnbLink: "Das Studio auf Airbnb",
    languages: "Andere Sprachen",
    legal: "Impressum",
    copyright: "© {year} Le Cocon d’Uriage",
  },
};

export default de;
