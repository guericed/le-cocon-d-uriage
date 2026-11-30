// Single source of truth for facts shared by every language.
// Distances and times: docs/local-facts.md (OSRM without traffic, GTFS M réso), not the listings.
export const SITE_URL = 'https://lecoconduriage.fr';

export const LOCALES = ['fr', 'en', 'de', 'it', 'es', 'nl'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fr';

/** Typographic wordmark shown in the header and footer (never translated). */
export const WORDMARK = 'Le Cocon d’Uriage';

export const PROPERTY = {
  name: "Le Cocon d'Uriage",
  /** Stable id shared by every language in the JSON-LD. */
  identifier: 'cocon-uriage-1',
  surface: 23,
  guests: 2,
  floor: 4,
  geo: { lat: 45.1314071, lng: 5.8195689 },
  address: {
    street: 'Avenue du Golf',
    hamlet: 'Les Alberges',
    postalCode: '38410',
    locality: 'Vaulnaveys-le-Haut',
    region: 'Isère',
    country: 'FR',
  },
  checkIn: '16:00',
  checkInUntil: '22:00',
  checkOut: '10:00',
  booking: { score: 9.0, reviews: 3 },
  host: { superhost: true, rating: 4.88, reviews: 33 },
  /** Host contact (Aurélie Conciergerie). Empty `tel`: no phone is rendered anywhere. */
  phone: {
    tel: '+33689719231',
    national: '06 89 71 92 31',
    international: '+33 6 89 71 92 31',
  },
  /** Nightly price in euros shown in the booking panel. null: nothing is rendered. */
  priceFrom: 35 as number | null,
  /** Furnished-tourism registration number. Empty: nothing is rendered. */
  licenseNum: '',
};

/** Publisher of the site, for the legal notice. Empty fields are not rendered. */
export const LEGAL = {
  publisher: 'GUERIMMO',
  legalForm: 'SCI (société civile immobilière)',
  capital: '2 000 €',
  siren: '980 100 077',
  rcs: 'RCS Grenoble',
  // The client does not want the street address published: city only.
  city: "Saint-Martin-d'Uriage (38410)",
  address: '',
  director: 'Cédric Guérin, gérant',
  email: '',
};

export const HOSTING = {
  name: 'Vercel Inc.',
  address: '440 N Barranca Ave #4133, Covina, CA 91723, USA',
  url: 'https://vercel.com',
};

/**
 * Verified driving times in minutes, used to scale the altitude profile. The times shown to visitors
 * are written in the dictionary (docs/copy-fr.md), from the same source.
 */
export const TRAVEL = {
  grenoble: { car: 21 },
  roche: { car: 20 },
} as const;

/**
 * Altitudes in metres, Open-Meteo elevation API (Copernicus DEM, 90 m), measured 30/11/2026.
 * Raw values: studio 419, Thermes 414, place Victor-Hugo 215, Roche-Béranger 1753, Recoin 1684.
 */
export const ALTITUDE = {
  studio: 420,
  thermes: 415,
  grenoble: 215,
  roche: 1750,
  recoin: 1680,
} as const;

const BOOKING_URL = 'https://www.booking.com/hotel/fr/le-cocon-d-uriage';
const AIRBNB_ROOM = '1760817082226430149';

// Booking.com and Airbnb both open in the visitor's language when we pick the right page/domain.
const bookingLang: Record<Locale, string> = { fr: 'fr', en: 'en-gb', de: 'de', it: 'it', es: 'es', nl: 'nl' };
const airbnbHost: Record<Locale, string> = {
  fr: 'www.airbnb.fr',
  en: 'www.airbnb.com',
  de: 'www.airbnb.de',
  it: 'www.airbnb.it',
  es: 'www.airbnb.es',
  nl: 'www.airbnb.nl',
};

/** Language-neutral listing URLs, used as `sameAs` in the JSON-LD. */
export const BOOKING_CANONICAL = `${BOOKING_URL}.html`;
export const AIRBNB_CANONICAL = `https://www.airbnb.com/rooms/${AIRBNB_ROOM}`;

export const bookingUrl = (lang: Locale) => `${BOOKING_URL}.${bookingLang[lang]}.html`;
export const airbnbUrl = (lang: Locale) => `https://${airbnbHost[lang]}/rooms/${AIRBNB_ROOM}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${PROPERTY.geo.lat},${PROPERTY.geo.lng}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${PROPERTY.geo.lat},${PROPERTY.geo.lng}`;
export const telUrl = `tel:${PROPERTY.phone.tel}`;
