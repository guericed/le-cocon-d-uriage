// JSON-LD for the landing page (docs/seo-report.md §3.4). Same identifier in every language.
// No aggregateRating / review: Google forbids marking up scores collected on other sites.
import { getImage } from 'astro:assets';
import { AIRBNB_CANONICAL, BOOKING_CANONICAL, PROPERTY, SITE_URL, type Locale } from './site';
import { pathFor, type Dict } from './i18n';
import { SCHEMA_PHOTOS, photoSrc } from './photos';

const feature = (name: string, value: boolean | string) => ({
  '@type': 'LocationFeatureSpecification',
  name,
  value,
});

export async function landingJsonLd(lang: Locale, t: Dict): Promise<object[]> {
  const root = new URL('/', SITE_URL).href;
  const url = new URL(pathFor(lang), SITE_URL).href;
  // Stable, hashed JPG URLs (same source + options = same file name on every build).
  const images = await Promise.all(
    SCHEMA_PHOTOS.map(async (id) => {
      const img = await getImage({ src: photoSrc(id), width: 1200, format: 'jpg' });
      return new URL(img.src, SITE_URL).href;
    }),
  );
  const { address, geo } = PROPERTY;

  return [
    {
      '@type': 'WebSite',
      '@id': `${root}#website`,
      name: PROPERTY.name,
      alternateName: "Le Cocon d'Uriage – Uriage-les-Bains",
      url: root,
    },
    {
      '@type': 'VacationRental',
      '@id': `${root}#logement`,
      additionalType: 'Apartment',
      identifier: PROPERTY.identifier,
      name: PROPERTY.name,
      description: t.meta.description,
      url,
      image: images,
      latitude: geo.lat,
      longitude: geo.lng,
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.street,
        addressLocality: address.locality,
        postalCode: address.postalCode,
        addressRegion: address.region,
        addressCountry: address.country,
      },
      containedInPlace: { '@type': 'Place', name: 'Uriage-les-Bains' },
      checkinTime: PROPERTY.checkIn,
      checkoutTime: PROPERTY.checkOut,
      knowsLanguage: ['fr'],
      sameAs: [BOOKING_CANONICAL, AIRBNB_CANONICAL],
      containsPlace: {
        '@type': 'Accommodation',
        additionalType: 'EntirePlace',
        occupancy: { '@type': 'QuantitativeValue', value: PROPERTY.guests },
        floorSize: { '@type': 'QuantitativeValue', value: PROPERTY.surface, unitCode: 'MTK' },
        numberOfRooms: 1,
        numberOfBathroomsTotal: 1,
        bed: { '@type': 'BedDetails', numberOfBeds: 1, typeOfBed: 'Queen' },
        amenityFeature: [
          feature('wifi', true),
          feature('kitchen', true),
          feature('washerDryer', true),
          feature('elevator', true),
          feature('selfCheckinCheckout', true),
          feature('heating', true),
          feature('parkingType', 'Free'),
          ...(PROPERTY.licenseNum ? [feature('licenseNum', PROPERTY.licenseNum)] : []),
        ],
      },
    },
  ];
}
