import type { Dict } from '.';

// English dictionary (en-GB, readable worldwide), localised from fr.ts. Same shape as fr.ts.
// Adaptations (docs/copy-fr.md §5.1–5.2): ski first in `stays`; FAQ reordered for skiers, with the
// "gîte" question replaced by "apartment or hotel", and two added questions (airport, language).
// The French "cure conventionnée" is presented as a thermal spa stay, with no word on reimbursement.
// Aurélie speaks French only: said wherever the copy invites a call.
// Booking.com label for 9.0: "Superb" (checked by the PM on the en-GB listing).
const en: Dict = {
  meta: {
    title: "Uriage-les-Bains studio: Chamrousse ski & spa | Le Cocon",
    description: "Self-catering studio for 2 in Uriage-les-Bains, from €35 a night: free parking, lift, mountain views. Thermal spa 5 min, Chamrousse and Grenoble 20 min.",
    ogTitle: "Le Cocon d’Uriage, top-floor studio for 2 in Uriage-les-Bains, near Grenoble",
    ogDescription: "23 m² top-floor studio with a lift and free private parking, next to the Uriage-les-Bains golf course. Thermal spa 5 min by car, Chamrousse 20 min.",
    ogImageAlt: "View from the studio over the golf course, the houses in the valley and the wooded mountains",
  },
  skip: "Skip to main content",
  nav: {
    label: "Page sections",
    home: "Le Cocon d’Uriage, back to top",
    studio: "The studio",
    stays: "Stays",
    area: "Location",
    reviews: "Reviews",
    faq: "FAQ",
    info: "Practical info",
    book: "Book",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Call Aurélie on +33 6 89 71 92 31 (she speaks French)",
    language: "Language",
    languageMenu: "Choose another language",
  },
  // Written in English: shown on the other locales' pages to visitors whose browser prefers English.
  langSuggest: {
    text: "This page is available in English.",
    action: "Read in English",
    dismiss: "No thanks",
    dismissLabel: "Close this message",
  },
  hero: {
    h1: "Le Cocon d’Uriage, top-floor studio for 2 in Uriage-les-Bains, near Grenoble",
    lead: "A 23 m² self-catering studio in Uriage-les-Bains, near Grenoble in the French Alps, on the Vaulnaveys-le-Haut side, next to the golf course. It is on the 4th and top floor, with a lift, and faces south towards the mountains. Free private parking. The Thermes d’Uriage thermal spa is 5 min away by car, and the bus to the spa stops outside the building. The Chamrousse ski slopes are 20 min away.",
    keyFact: "Thermal spa 5 min by car, bus stop outside the building",
    rating: {
      word: "Superb",
      count: "3 reviews on Booking.com",
      label: "Booking.com score: 9.0 out of 10, “Superb”, from 3 reviews",
      link: "Read the reviews",
    },
  },
  gallery: {
    open: "See all {n} photos",
    title: "Photos of Le Cocon d’Uriage",
    close: "Close",
    closeLabel: "Close the gallery",
  },
  // Alt texts, also used as captions.
  photos: {
    "cafe-nespresso-bouilloire": "Nespresso machine, kettle and jars of coffee pods on a shelf between two beams",
    "chambre-mezzanine-velux-lit-160": "160 cm bed in the sleeping loft under the wood-panelled roof, with a roof window and two yellow cushions",
    "coin-repas-salon": "Table set for two in front of the living area, with the handrail of the loft stairs on the left",
    "cuisine-equipee-lave-linge": "Kitchenette along an old beam: hob, sink, fridge, microwave and washing machine",
    "residence-avenue-du-golf": "Yellow front of the building on Avenue du Golf, with the top-floor roof windows in the roof",
    "salle-de-bain-baignoire": "Bathroom with a bath and shower screen, washbasin under a lit mirror, toilet and a clothes airer on the ceiling",
    "salle-de-bain-vasque": "Washbasin on a white unit, toilet, chest of drawers and hanging rail with hangers in the bathroom",
    "salon-canape": "Living area under a roof window: grey sofa with yellow cushions, round coffee tables and TV",
    "sejour-poutres-apparentes": "Living room under old exposed beams, with sofa, floor lamp, roof window and the kitchenette at the back",
    "studio-mezzanine-vue-ensemble": "The whole studio: sofa, coffee tables, table for two and wooden stairs up to the sleeping loft",
    "table-a-manger": "Wooden table set for two, with the living area and the kitchenette behind",
    "vue-golf-uriage": "A golfer on the driving range of the Uriage-les-Bains golf course, below wooded hills",
    "vue-montagnes-depuis-le-studio": "View from the studio over the golf course, the houses in the valley and the wooded mountains",
  },
  form: {
    legend: "Your dates",
    priceFrom: "From {price} a night",
    arrival: "Arrival",
    departure: "Departure",
    shortcutsLabel: "Length of stay",
    week: "1 week",
    cure: "3 weeks (spa stay)",
    nightOne: "1 night",
    nights: "{n} nights",
    pickArrival: "Please choose your arrival date first.",
    guests: "Guests",
    guestOne: "1 guest",
    guestTwo: "2 guests",
    submit: "See prices and availability",
    handoff: "You continue on Booking.com, where you book and pay securely.",
    airbnbPrefix: "Prefer Airbnb?",
    airbnbLink: "See the listing on Airbnb",
    question: "Any questions? Call Aurélie on +33 6 89 71 92 31 (she speaks French)",
  },
  contact: {
    // Empty phoneAbroad: the international number is already the visible one.
    name: "Aurélie Conciergerie",
    phone: "+33 6 89 71 92 31",
    phoneLabel: "Call Aurélie on +33 6 89 71 92 31 (she speaks French)",
    phoneAbroad: "",
    question: "Any questions? Call Aurélie",
    scope: "Aurélie speaks French and answers your questions. You can also write to her through Booking.com or Airbnb messaging. Booking and payment are on Booking.com or Airbnb.",
  },
  studio: {
    h2: "The studio: 23 m² on the top floor, 160 cm bed in a sleeping loft",
    paragraphs: [
      "Le Cocon d’Uriage is a 23 m² furnished holiday studio for 2 people. It takes up the 4th and top floor of a quiet building on Avenue du Golf, with a lift. Under the roof you will find old beams, pale wood panelling and light from the roof windows. The windows look out over the golf course and the mountains.",
      "Downstairs are the entrance, the dining area, the living area with its sofa, the kitchenette and the bathroom with a bath. Wooden stairs with a handrail lead up to the sleeping loft, where the 160 × 200 cm bed stands under a roof window. At the sides, the ceiling follows the slope of the roof.",
      "For a stay of several weeks, everything you need is here: a fitted kitchen, a washing machine, wifi, bed linen and towels. Aurélie, your host, has lived in the village for 40 years and is happy to give you tips, in French, on markets, shops and walking trails.",
    ],
    facts: [
      { label: "Size", value: "23 m²" },
      { label: "Guests", value: "2 people" },
      { label: "Bed", value: "1 bed, 160 × 200 cm, in a sleeping loft" },
      { label: "Floor", value: "4th and top floor, with a lift" },
      { label: "Facing", value: "South, with mountain views" },
      { label: "Bathroom", value: "Bath, washbasin and toilet" },
      { label: "Parking", value: "1 free private space" },
      { label: "Internet", value: "Wifi included" },
    ],
    amenitiesTitle: "Amenities: fitted kitchen, washing machine, bath, wifi and free parking",
    // Same order as ROOM_PHOTOS in src/photos.ts: bedroom, kitchen, bathroom, living room.
    rooms: [
      {
        title: "Sleeping loft",
        items: [
          "160 × 200 cm bed under a roof window",
          "Sheets, duvet and pillows provided",
          "Blackout blinds or curtains",
        ],
      },
      {
        title: "Kitchen",
        items: [
          "Hob and fridge",
          "Combination oven: microwave and grill",
          "Nespresso machine, a few pods and a kettle",
          "Toaster and raclette set",
          "Pans, crockery and wine glasses",
          "Oil, salt and pepper",
          "Washing machine, with one dose of detergent",
        ],
      },
      {
        title: "Bathroom",
        items: [
          "Bath with shower screen",
          "Washbasin and toilet",
          "Hairdryer",
          "Towels provided",
          "Hanging rail, hangers and chest of drawers",
          "Clothes airer",
        ],
      },
      {
        title: "Living area and essentials",
        items: [
          "Sofa, coffee tables and table for two",
          "Flat-screen TV",
          "Heating and portable fans",
          "A few books",
          "Self check-in with a key box",
          "Smoke detector",
          "Not provided: air conditioning, tumble dryer, cot",
        ],
      },
    ],
  },
  stays: {
    h2: "Holiday rental in Uriage-les-Bains: skiing, thermal spa or Grenoble",
    intro: "Skiing from December to April, thermal cures from late March to early December, Grenoble all year round.",
    items: [
      {
        title: "Chamrousse ski accommodation, 20 minutes from the slopes",
        figure: "20 min",
        figureLabel: "by car to Chamrousse 1750",
        text: "Avenue du Golf is the road up to Chamrousse. Allow 20 min to Chamrousse 1750 (Roche-Béranger), 22 min to Recoin (1650) and 21 min to the plateau de l’Arselle for cross-country skiing, on a dry road. In snow, allow 25–35 min, with winter tyres or snow chains. In the evening you come back down to sleep in peace, and the car stays in your private parking space. 2026–2027 season: 5 December to 11 April, snow permitting.",
      },
      {
        title: "Thermal spa stay: your 3-week cure at the Thermes d’Uriage",
        figure: "10 min",
        figureLabel: "door to door by bus to the spa",
        text: "A full thermal cure at the Thermes d’Uriage (dermatology, rheumatology, respiratory conditions) means 18 days of treatment, so usually 3 weeks on site. The studio welcomes long stays and has what you need to live as you would at home: a fitted kitchen, a washing machine, a bath and a lift. Bus 23 stops outside the building from 06:09 on weekdays and drops you a 3-minute walk from the spa. By car, allow 5 min. The 2027 season is announced from 29 March to 4 December.",
      },
      {
        title: "Accommodation near Grenoble: Alpexpo and the CHU 20 minutes away, golf on the doorstep",
        figure: "21 min",
        figureLabel: "by car to central Grenoble",
        text: "For a trade fair at Alpexpo (17 min by car), an appointment at CHU Grenoble Alpes, the university hospital (22 min), or a work assignment in town, the studio is a quiet short-term rental with wifi and self check-in. Without a car, bus 23 takes you to the university campus in 22 min. To unwind, the golf course is a 3-minute walk away and the spa park a few minutes away. In summer, the climb up to Chamrousse draws cyclists and walkers.",
      },
    ],
  },
  area: {
    h2: "Where is the studio? In Uriage-les-Bains, on the Vaulnaveys-le-Haut side",
    intro: "The studio is on Avenue du Golf, in the Les Alberges area of Vaulnaveys-le-Haut. The spa resort of Uriage-les-Bains spreads over this village and Saint-Martin-d’Uriage, where the thermal spa is. The avenue is also the road to Chamrousse: the studio is 20 min from Grenoble and 20 min from the slopes.",
    profile: {
      title: "From central Grenoble to the Chamrousse slopes",
      caption: "The studio is halfway: 21 min from central Grenoble, 20 min from the slopes.",
      axisTime: "Driving time from the studio",
      // Altitudes come from ALTITUDE in src/site.ts (measured, rounded).
      altitude: "≈ {n} m",
      points: {
        grenoble: { name: "Grenoble", time: "21 min by car" },
        thermes: { name: "Thermes d’Uriage", time: "5 min by car · 10 min by bus" },
        studio: { name: "Le Cocon", time: "The studio" },
        chamrousse: { name: "Chamrousse 1750", time: "20 min by car" },
      },
    },
    thermesTitle: "Getting to the Thermes d’Uriage by bus, by car or on foot",
    thermesText: "Bus 23 (M réso network) stops at Les Alberges, outside the building. It is the line the spa itself recommends to its patients. Get off at Uriage Gare, 5 min later, then walk for 3 min: about 10 min door to door, not counting the wait. On weekdays the first bus leaves at 06:09, then every 15–30 min. By car, allow 5 min. On foot, allow about 25 min for 1.9 km.",
    busNote: "Timetable checked for December 2026. Please check it on the M réso website before your stay.",
    distancesTitle: "Travel times from the studio",
    distances: [
      { place: "Les Alberges bus stop (line 23)", time: "Outside the building" },
      { place: "Uriage-les-Bains golf course (clubhouse)", time: "3 min on foot" },
      { place: "Nearest bakery (La Tuilerie)", time: "12 min on foot" },
      { place: "Thermes d’Uriage (thermal spa)", time: "5 min by car · 10 min by bus · 25 min on foot" },
      { place: "Shops and chemists in Uriage-les-Bains or Vaulnaveys-le-Haut", time: "3 min by car" },
      { place: "Casino and Maison Aribert (2 Michelin stars) in Uriage-les-Bains", time: "4 min by car" },
      { place: "Saint-Martin-d’Uriage outdoor pool (summer only)", time: "6 min by car" },
      { place: "Domaine de Vizille, Museum of the French Revolution", time: "12 min by car" },
      { place: "Alpexpo", time: "17 min by car" },
      { place: "Chamrousse 1750 (Roche-Béranger)", time: "20 min by car" },
      { place: "Central Grenoble (place Victor-Hugo)", time: "21 min by car" },
      { place: "CHU Grenoble Alpes, university hospital (La Tronche)", time: "22 min by car · 35–45 min by bus and tram" },
      { place: "Grenoble railway station", time: "24 min by car" },
      { place: "Grenoble-Alpes-Isère airport", time: "51 min by car" },
    ],
    note: "Driving times without traffic jams or snow. At rush hour or in winter, allow longer.",
    mapLink: "Open in Google Maps",
    directionsLink: "Get directions",
  },
  reviews: {
    h2: "Guest reviews",
    scoreWord: "Superb",
    scoreLabel: "out of 10 · 3 reviews on Booking.com",
    categoriesScore: "10/10 in every category",
    categoriesLabel: "Staff, facilities, cleanliness, comfort, value for money and location",
    hostLine: "Aurélie, your host, is an Airbnb Superhost: 4.88/5 from 33 reviews across all her listings.",
    allLink: "Read all reviews on Booking.com",
    // `date` and `translated` may be empty: nothing is rendered for them.
    items: [
      {
        name: "Marie-Hélène",
        origin: "France",
        source: "Booking.com",
        date: "",
        text: "“We were guided step by step for our arrival. The studio is well laid out and clean. Very comfortable bed.”",
        translated: "Translated from French",
      },
      {
        name: "Thomas",
        origin: "Germany",
        source: "Booking.com",
        date: "",
        text: "“There’s everything you need! The space in this cosy place is practical and perfectly used. I’ll definitely be back.”",
        translated: "Translated from German",
      },
      {
        name: "Gilles",
        origin: "France",
        source: "Airbnb",
        date: "October 2026",
        text: "“Very nice place, very cosy.”",
        translated: "Translated from French",
      },
    ],
  },
  faq: {
    h2: "Frequently asked questions",
    intro: "Another question? Call Aurélie on +33 6 89 71 92 31. She speaks French, has lived in the village for 40 years and knows the area well.",
    items: [
      {
        q: "How far is the Chamrousse ski resort from Uriage-les-Bains?",
        a: "From the studio, allow 20 min by car to Chamrousse 1750 (Roche-Béranger), 22 min to Chamrousse 1650 (Recoin) and 21 min to the plateau de l’Arselle, on a dry road. In snow, allow 25–35 min, with winter tyres or snow chains. The road to the resort runs past the building: it is Avenue du Golf.",
      },
      {
        q: "Is there a ski bus from Uriage-les-Bains to Chamrousse?",
        a: "Yes, in winter. Line N93 “Destinations Neige” runs from Uriage-les-Bains up to Chamrousse 1650, 1750 and the plateau de l’Arselle in about 30 min. It does not stop outside the studio: first take bus 23 to the centre of Uriage-les-Bains. Its winter timetable is announced from 19 December 2026 to 11 April 2027. Check the stop and times on the Chamrousse website.",
      },
      {
        q: "What is the nearest airport?",
        a: "Grenoble-Alpes-Isère airport, with most of its flights in winter, is 51 min by car. Lyon-Saint-Exupéry airport is about 1 hour 20 minutes by car, and Geneva airport about 2 hours.",
      },
      {
        q: "Is parking free?",
        a: "Yes. A private parking space in the residence is kept for the studio, at no extra cost. You drive in through a barrier with a code, which you receive on the day you arrive. During a spa stay you can leave the car in its space, as the bus to the spa stops outside the building.",
      },
      {
        q: "How does check-in work? Can I arrive late?",
        a: "Check-in is on your own, from 16:00: the keys wait for you in a secure key box, and you receive the instructions before you arrive. Let Aurélie know your arrival time in advance. On Booking.com, check-in is until 22:00; to arrive later, contact Aurélie before booking. Check-out is before 10:00.",
      },
      {
        q: "Do you speak English?",
        a: "Aurélie, your host, speaks French. You can also write to her through Booking.com or Airbnb messaging. Check-in is on your own with a key box, so you do not need to speak French to arrive.",
      },
      {
        q: "Is the studio suitable for older guests or people with reduced mobility?",
        a: "Partly, and it is best to know before you book. A lift serves the 4th floor, but first there are 2 steps, then 3 steps, at the building entrance. The bed is in a sleeping loft, up a straight and fairly steep wooden staircase with a handrail. The bathroom has a bath, not a walk-in shower. The studio is therefore not suitable for wheelchairs.",
      },
      {
        q: "Is the studio suitable for a thermal spa stay in Uriage-les-Bains?",
        a: "Yes. Long stays are welcome, including 28 days or more. You have a fitted kitchen, a washing machine, a bath, the lift and a free parking space. The Thermes d’Uriage are about 1.9 km away: 5 min by car, about 10 min by bus or 25 min on foot. Bus 23 leaves from the Les Alberges stop, outside the building, from 06:09 on weekdays, and stops at Uriage Gare, a 3-minute walk from the spa. If walking is difficult, take the bus or the car. In the booking form, the “3 weeks (spa stay)” button shows the total price for your dates on Booking.com.",
      },
      {
        q: "Is it a private apartment or a hotel?",
        a: "It is a self-catering holiday rental: a whole studio, so the kitchen, bathroom and parking space are yours alone. There is no reception and no breakfast: you check in on your own, and Aurélie can be reached by phone.",
      },
      {
        q: "How do I book? Can I stay for a weekend, a week or a month?",
        a: "Booking and payment are on Booking.com or Airbnb, with secure payment, and you see the exact price for your dates. Enter your dates in the form: Booking.com shows the free nights, the price and, if there is one, the minimum stay for those dates. Weekends, weeks and stays of 28 days or more are possible, depending on availability. Before booking, you can call Aurélie on +33 6 89 71 92 31, in French, with a question about your spa stay, access or length of stay.",
      },
    ],
  },
  info: {
    h2: "Practical information",
    items: [
      { label: "Check-in", value: "From 16:00, on your own, with a key box. Let Aurélie know your arrival time in advance." },
      { label: "Check-out", value: "Before 10:00" },
      { label: "Building entrance", value: "2 steps, then 3 steps before the lift" },
      { label: "Getting to the bed", value: "In a sleeping loft, up wooden stairs with a handrail" },
      { label: "Children", value: "Welcome, up to 2 people in total. No cot or extra bed." },
      { label: "Minimum age", value: "18 for the person booking" },
      { label: "House rules", value: "No smoking. No pets. No parties or events." },
      { label: "Quiet hours", value: "From 19:00 to 08:00" },
      { label: "Your host", value: "Aurélie Conciergerie, +33 6 89 71 92 31. Aurélie speaks French." },
      { label: "Address", value: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains), France" },
    ],
  },
  cta: {
    h2: "Prices and booking",
    price: "From {price} a night",
    text: "The price depends on the season and the length of your stay. Choose your dates: Booking.com shows the exact price and availability, and you book with secure payment. For a thermal cure, book as soon as your treatment dates are known, as the spa advises.",
    question: "Any questions before booking? Call Aurélie on +33 6 89 71 92 31 (she speaks French).",
  },
  mobileBar: {
    book: "See prices and availability",
    bookShort: "Prices and availability",
    priceFrom: "From {price} a night",
    sheetTitle: "Your dates",
    close: "Close",
  },
  footer: {
    name: "Le Cocon d’Uriage",
    tagline: "Self-catering holiday studio for 2 in Uriage-les-Bains, near Grenoble, between the thermal spa and Chamrousse.",
    address: "Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains), France",
    bookingLink: "The studio on Booking.com",
    airbnbLink: "The studio on Airbnb",
    languages: "Other languages",
    legal: "Legal notice (in French)",
    copyright: "© {year} Le Cocon d’Uriage",
  },
};

export default en;
