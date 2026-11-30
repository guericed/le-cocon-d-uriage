import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/photos/*.jpg', { eager: true });

// Display order (design spec): the first two fill the hero, the next four illustrate the rooms.
export const PHOTO_ORDER = [
  'sejour-poutres-apparentes',
  'vue-montagnes-depuis-le-studio',
  'chambre-mezzanine-velux-lit-160',
  'studio-mezzanine-vue-ensemble',
  'cuisine-equipee-lave-linge',
  'salle-de-bain-baignoire',
  'salon-canape',
  'coin-repas-salon',
  'table-a-manger',
  'salle-de-bain-vasque',
  'vue-golf-uriage',
  'residence-avenue-du-golf',
  'cafe-nespresso-bouilloire',
] as const;

export type PhotoId = (typeof PHOTO_ORDER)[number];

export const photoSrc = (id: PhotoId) => {
  const mod = files[`./assets/photos/${id}.jpg`];
  if (!mod) throw new Error(`Missing photo ${id}`);
  return mod.default;
};

export const photos = PHOTO_ORDER.map((id) => ({ id, src: photoSrc(id) }));

// Hero photo boxes. Rendered boxes: phones 82% of (100vw - 32px), sm 45% of (100vw - 48px), both 3:4; lg a fixed
// 28rem (448px) height in 3fr / 4fr columns (about 301 and 402px wide). object-cover fills the box
// by height when the box is narrower than the photo: a 3:4 photo then needs 448 × 3/4 = 336px, a
// 4:3 photo 448 × 4/3 ≈ 600px (HeroLandscape.astro, which serves phones a 3:4 crop instead).
/** `sizes` of the hero photos (Gallery.astro). */
export const HERO_SIZES = {
  portrait: '(min-width: 1024px) 336px, (min-width: 640px) calc(45vw - 22px), calc(82vw - 27px)',
};

/** One width ladder per orientation, shared by every <Photo> so the same files are reused. */
export const photoWidths = (src: ImageMetadata) =>
  src.width > src.height ? [640, 960, 1280, 1600] : [320, 640, 960, 1280];

/**
 * AVIF srcset of a photo, identical to the one <Photo> emits (same transform options, so the same
 * URLs): used to preload the desktop LCP image.
 */
export const avifSrcset = async (id: PhotoId) => {
  const src = photoSrc(id);
  const widths = photoWidths(src);
  const img = await getImage({ src, widths, width: widths[widths.length - 1], format: 'avif' });
  return img.srcSet.attribute;
};

/**
 * Photos of the rooms, in the order of `studio.rooms` in the dictionary: bedroom, kitchen,
 * bathroom, living room. The living room uses the overall view because it shows the mezzanine
 * stairs, which matter to senior guests.
 */
export const ROOM_PHOTOS: PhotoId[] = [
  'chambre-mezzanine-velux-lit-160',
  'cuisine-equipee-lave-linge',
  'salle-de-bain-baignoire',
  'studio-mezzanine-vue-ensemble',
];

/** Photos listed in the VacationRental JSON-LD (bedroom, bathroom and living area included). */
export const SCHEMA_PHOTOS: PhotoId[] = [
  'sejour-poutres-apparentes',
  'chambre-mezzanine-velux-lit-160',
  'studio-mezzanine-vue-ensemble',
  'salle-de-bain-baignoire',
  'cuisine-equipee-lave-linge',
  'salon-canape',
  'vue-montagnes-depuis-le-studio',
  'vue-golf-uriage',
  'residence-avenue-du-golf',
];
