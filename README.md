# Le Cocon d'Uriage

The website of a 23 m² top-floor holiday studio for two in Uriage-les-Bains, French Alps: six languages, fully static, written for older guests, with every distance on it checked.

*Le site du Cocon d'Uriage, studio de vacances de 23 m² sous les toits pour 2 personnes à Uriage-les-Bains, entre Grenoble et les pistes de Chamrousse.*

<p align="center">
  <img src="docs/screenshots/desktop.jpg" alt="Home page on desktop: serif headline, two photos of the studio and the booking panel with arrival and departure dates" width="75%">
  <img src="docs/screenshots/mobile.jpg" alt="Home page on a phone: headline, Booking.com score, photo carousel and the fixed booking bar" width="21.6%">
</p>

Production domain: [lecoconduriage.fr](https://lecoconduriage.fr) · Astro 7 · Tailwind CSS 4.3 · Vercel

## What it does

A one-page landing site that turns local search traffic into bookings for a single holiday rental.

- **The place.** A 23 m² studio on the 4th and top floor (with a lift), a 160 cm bed on a mezzanine, free private parking, at the foot of the Uriage golf course. The Thermes d'Uriage are 5 min away by car, the Chamrousse ski slopes 20 min, central Grenoble 21 min.
- **The audience.** In order of priority: guests on a three-week thermal *cure* (often seniors, March to November), skiers (December to April), couples on a weekend, people working in or visiting Grenoble, and visitors from Germany, Italy, the Netherlands, Belgium, Switzerland, the UK and Spain.
- **The job.** Rank for local searches ("location curiste Uriage", "gîte Uriage-les-Bains", "Chamrousse accommodation"…) and hand visitors over to a booking platform. Booking.com is the one primary action: the form sends the visitor to the listing in their language with their dates already filled in. Airbnb is a secondary link that carries the same dates. The site has no booking engine and takes no payment.
- **Six languages.** French at `/`, then `/en/`, `/de/`, `/it/`, `/es/` and `/nl/`, plus a French legal notice.

## Highlights

**Honest copy, fact-checked.** The listings said "10 minutes' walk to the thermal baths". A fact-check against OSRM walking routes and the official M réso bus timetable (GTFS) found 1.9 km, about 25 minutes on foot. The site says what is true: 5 min by car, about 10 min door to door on bus 23 (the stop is at the foot of the building), 25 min walking. The same check dropped a waterfall whose path is closed by municipal order and caught Chamrousse 1650 and 1750 swapped in the internal brief. Access is spelled out (2 then 3 steps before the lift, a staircase up to the bed). Third-party scores always show their review count and source, and are not marked up as `aggregateRating`.

**Accessible for older guests.** 18 px body text with a 16 px floor (footer included), 18 px form fields (no zoom on iOS), touch targets of at least 48 px and a 56 px main button. No text colour lighter than `olive-700`, which is 8.5:1 on the page background (WCAG AAA asks for 7:1). Native date pickers, one-tap "1 week" and "3 weeks (cure)" shortcuts, and the number of nights announced in a live region. Skip link, 3 px focus ring, motion only when the visitor has not asked for reduced motion.

**Booking that works without JavaScript.** The booking panel is a plain `GET` form whose action is the Booking.com listing: `checkin`, `checkout` and `group_adults` travel in the URL, so the visitor lands on prices for their dates even with scripts off. JavaScript only adds the duration shortcuts, the nights count and the dates on the Airbnb link. On phones, a fixed bar opens the same form in a native `<dialog>` sheet and hides itself while a form is on screen; without JavaScript it links to the form.

**A real altitude profile.** The road from central Grenoble (≈ 215 m) to Chamrousse 1750 (≈ 1,750 m), with the studio in between at ≈ 420 m. The geometry is the OSRM driving route sampled about every 0.9 minutes, the elevations come from the Open-Meteo API (Copernicus 90 m DEM), and the x axis is driving time. It is plain SVG generated at build time from `src/profile.ts`; phones and screen readers get the same data as an ordered list. [See it below.](#screenshots)

**Cookieless analytics, no consent banner.** Umami Cloud, which sets no cookies, is loaded only when `PUBLIC_UMAMI_WEBSITE_ID` is set at build time. Clicks to Booking.com, Airbnb, the phone, Maps and the language banner carry `data-umami-event` attributes tagged with the page language and, for the booking, Airbnb and phone links, their position on the page. Vercel Speed Insights is added on Vercel builds only.

**Search-ready in six languages.** `hreflang` alternates for the six pages plus `x-default`, a sitemap with language alternates (the legal notice is `noindex` and left out), canonical URLs, Open Graph per locale, and one JSON-LD graph per page with a `WebSite` and a `VacationRental` (address, coordinates, photos, occupancy, floor size, amenities, check-in and check-out times). A banner suggests the page in the browser's language and never redirects. Booking.com and Airbnb open in the visitor's language. Keywords were researched per language from Google autocomplete ([docs/seo-report.md](docs/seo-report.md)).

**No client framework.** No React, Vue or Svelte: Astro renders HTML at build time, about 5 kB of inline JavaScript adds behaviour, and the CSS (about 7.5 kB gzipped) is inlined in the page, so analytics aside, the home page loads no script or stylesheet file. Photos are AVIF with a WebP fallback, on one width ladder per orientation shared by every component; only the first photo loads eagerly, and the desktop LCP image is preloaded behind a media query so phones never fetch it early. Instrument Serif and Instrument Sans are self-hosted through Astro's Fonts API.

## Screenshots

<p align="center">
  <img src="docs/screenshots/altitude-profile.jpg" alt="Altitude profile from central Grenoble at about 215 m to Chamrousse 1750, with Le Cocon at about 420 m in the middle and the Thermes d'Uriage marked beside it; the x axis is driving time from the studio" width="100%">
</p>

The altitude profile of the "Alentours" section on desktop. The images above show the French home page at 1440×900 and 375×812, captured from the local production build after the photos had decoded; the host's phone number is hidden in the desktop header.

## Tech stack

- **[Astro 7](https://astro.build)**, static output: i18n routing, `astro:assets` with sharp for responsive images, the Fonts API (Fontsource provider), `astro:env` for typed environment variables.
- **[Tailwind CSS 4.3](https://tailwindcss.com)** through `@tailwindcss/vite`, with its built-in `olive` palette and a few tokens in `src/styles/global.css`.
- **`@astrojs/sitemap`** with i18n alternates.
- **TypeScript** in strict mode, checked by `astro check`.
- **Vercel** for hosting (no adapter needed), with optional **Vercel Speed Insights** and **Umami Cloud**.
- **Research data**, used while writing the site and not at runtime: OSRM, the Open-Meteo Elevation API, the M réso GTFS feed from transport.data.gouv.fr, OpenStreetMap (Nominatim, Overpass).

## Project structure

```text
.
├── astro.config.mjs          site URL, i18n, sitemap, fonts, env schema
├── vercel.json               trailing slashes, immutable cache on /_astro/*
├── public/                   favicon, touch icon, select chevron
├── src/
│   ├── site.ts               facts shared by every language: price, scores, phone, address,
│   │                         check-in times, travel times, altitudes, Booking.com/Airbnb URLs
│   ├── photos.ts             photo order, hero/room/JSON-LD selections, responsive widths
│   ├── profile.ts            road elevation profiles (OSRM + Open-Meteo)
│   ├── schema.ts             JSON-LD: WebSite + VacationRental
│   ├── i18n/
│   │   ├── index.ts          dictionaries, paths, language codes, formatting helpers
│   │   ├── fr.ts             French copy, the reference shape for every language
│   │   ├── en.ts de.ts it.ts es.ts nl.ts
│   │   └── legal-fr.ts       legal notice labels (French only)
│   ├── assets/photos/        the 13 source photos
│   ├── layouts/Layout.astro  <head>: meta, hreflang, Open Graph, fonts, JSON-LD, analytics
│   ├── components/           one component per section (Header, Hero, Studio, Stays, Area,
│   │                         Reviews, Faq, Info, FinalCta, Footer) plus BookingForm,
│   │                         MobileBar, LangBanner, Gallery, Photo, RichText
│   ├── pages/
│   │   ├── index.astro               French landing page at /
│   │   ├── [lang]/index.astro        /en/ /de/ /it/ /es/ /nl/
│   │   ├── mentions-legales.astro    legal notice (noindex, not in the sitemap)
│   │   └── robots.txt.ts
│   └── styles/global.css     theme tokens, base styles, focus ring
└── docs/                     briefs, specs, reports and checklist (in French), screenshots
```

## Editing content

Numbers shared by every language live in `src/site.ts`. Everything visitors read lives in one dictionary per language in `src/i18n/`, and numbers that sit inside sentences are written there too, so a change often touches `src/site.ts` and the six dictionaries. Run `npm run check` afterwards: the five translations are typed against `fr.ts`, so a missing key fails the check.

| To change | Edit | Also update |
|---|---|---|
| Price "from … a night" | `PROPERTY.priceFrom` in `src/site.ts` (`null` hides it in the booking panel and the mobile bar) | `meta.description` in each dictionary, which quotes the price |
| Booking.com score | `PROPERTY.booking` in `src/site.ts` (the large number in the hero and the reviews) | The review count and the screen-reader label: `hero.rating` and `reviews.scoreLabel` in each dictionary |
| Phone number | `PROPERTY.phone` in `src/site.ts` (the `tel:` link; an empty `tel` hides the header, footer and booking-panel phone blocks) | The number as written in sentences (`nav`, `contact`, `form`, `info`, `faq`, `cta`) in each dictionary, with non-breaking spaces in French. `RichText.astro` turns any occurrence of it into a link |
| Texts | `src/i18n/fr.ts`, then `en.ts`, `de.ts`, `it.ts`, `es.ts`, `nl.ts` | The reasoning behind the French copy and the rules for translators: [docs/copy-fr.md](docs/copy-fr.md) |
| Photos and their order | Files in `src/assets/photos/`, order in `PHOTO_ORDER` (`src/photos.ts`): the first two fill the desktop hero | `ROOM_PHOTOS` and `SCHEMA_PHOTOS` in the same file; the alt text and caption of each photo under `photos` in every dictionary, keyed by file name |
| Travel times | The visible times in each dictionary: `area.distances`, `area.profile.points`, and the sentences of `meta`, `hero`, `stays` and `faq` | `TRAVEL` and `ALTITUDE` in `src/site.ts` (they scale the profile), `src/profile.ts` for the road profile. The source of truth is [docs/local-facts.md](docs/local-facts.md) |
| Legal notice | `LEGAL` and `HOSTING` in `src/site.ts` | Labels in `src/i18n/legal-fr.ts`. Empty fields are not rendered |

Some facts expire: the bus timetable (checked for December 2026), the 2027 cure dates and the ski season dates. The list is in section 7 of [docs/launch-checklist.md](docs/launch-checklist.md).

## Run locally

Requires Node.js 22.23.4 or later (the minimum for Astro 7) and npm.

```sh
npm install
npm run dev        # dev server on http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serves dist/ on http://localhost:4321
npm run check      # type-checks the .astro and .ts files
```

Analytics are optional. To include the Umami script, set the website ID at build time, for example in a git-ignored `.env` file:

```sh
PUBLIC_UMAMI_WEBSITE_ID=00000000-0000-0000-0000-000000000000
```

Without it, the pages contain no analytics script.

## Deploy on Vercel

1. Import the repository in Vercel. It detects Astro (build command `astro build`, output `dist`); there is nothing else to configure. `vercel.json` only enforces trailing slashes, matching `trailingSlash: 'always'` in Astro, and sets a one-year immutable cache on the hashed files in `/_astro/`.
2. Under Settings → Domains, add `lecoconduriage.fr` as the primary domain and redirect `www.lecoconduriage.fr` to it. If `lecoconduriage.com` is registered, redirect it (and its `www`) to the `.fr`.
3. Enable Speed Insights in the project. The script is already in the pages: it is added whenever Vercel builds the site (Vercel sets `VERCEL=1`).
4. For analytics, add `PUBLIC_UMAMI_WEBSITE_ID` under Settings → Environment Variables, then redeploy.

Forking for another place? Change `SITE_URL` in `src/site.ts` first: canonical URLs, hreflang, the sitemap, JSON-LD and Open Graph all derive from it.

The full launch list (domain purchase, DNS records, Search Console, corrections to the listings, local visibility, monthly KPIs) is in [docs/launch-checklist.md](docs/launch-checklist.md), in French.

## How it was built

The site was built by a team of specialised AI agents, piloted by a growth product manager agent who set the brief, arbitrated between the specialists and collected the owner's decisions:

- a local-SEO expert
- a local fact-checker
- a senior UI/UX designer
- a conversion copywriter
- a senior front-end engineer
- five native translators (English, German, Italian, Spanish, Dutch), who localised rather than translated: keywords, section order and FAQ differ per market
- a QA engineer

The `docs/` folder is the paper trail of that process, in French. When the fact-check or an owner decision overturned an earlier document, the PM added a dated erratum at its top instead of rewriting it, so the history of each decision stays readable.

- [growth-brief.md](docs/growth-brief.md): goal, KPIs, why Booking.com is primary and Airbnb secondary, priority segments, non-negotiable rules, owner decisions.
- [seo-report.md](docs/seo-report.md): keyword research in six languages from about 450 autocomplete queries, SERP analysis, on-page specification, structured data, domain choice, off-page actions.
- [local-facts.md](docs/local-facts.md): every distance and travel time from the studio with its source and confidence level, and a table checking each claim of the listings.
- [listing-facts.md](docs/listing-facts.md): what the Booking.com and Airbnb listings declare (rooms, amenities, rules, reviews); not trusted for distances.
- [design-spec.md](docs/design-spec.md): critique of the first draft, the design system (colours with contrast ratios, type scale, spacing), section patterns with wireframes, accessibility checklist.
- [tailwind-plus-references.md](docs/tailwind-plus-references.md): tokens read from the Oatmeal kit preview and the Tailwind Plus blocks used as layout patterns.
- [copy-fr.md](docs/copy-fr.md): every French string of the site, the alt texts, and per-language rules for the translators.
- [launch-checklist.md](docs/launch-checklist.md): domain, Vercel, Search Console, listing fixes, local visibility, KPI follow-up, scheduled content updates.

## Performance & accessibility

| Lighthouse (lab) | Mobile | Desktop |
|---|---|---|
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 2.0 s | 0.5 s |
| Cumulative Layout Shift | 0 | 0 |
| Transferred | ≈ 350 KB | ≈ 197 KB |

axe-core reports 0 violations on all 7 pages (the six landing pages and the legal notice).

How these were measured: Lighthouse lab runs on the production build (`npm run build`). The mobile column and the axe-core check come from the final QA pass, with Lighthouse's default mobile emulation. The desktop column was measured on 30 November 2026 with Lighthouse 13.6.0, `--preset=desktop`, in headless Chrome, against `astro preview` on localhost. These are lab numbers, not field data: the mobile LCP sits right at the 2.0 s target of the growth brief, and real-user Core Web Vitals will come from Vercel Speed Insights once the site is live.

To reproduce the desktop run:

```sh
npm run build
npx astro preview --port 4330
npx lighthouse http://localhost:4330/ --preset=desktop --chrome-flags="--headless=new" --view
```

Astro 7 runs one preview server per project: if one is already running, `astro preview` prints its URL instead of starting another, so point Lighthouse at that URL.

## Design credits

The visual direction (olive palette, Instrument Serif headlines, pill buttons, hairline dividers) is inspired by the Oatmeal kit from [Tailwind Plus](https://tailwindcss.com/plus), and several sections follow the layout of Tailwind Plus UI blocks, named in a comment at the top of each component. No Tailwind Plus source code is included: the components are written with standard Tailwind CSS utilities, and the project does not use Tailwind Plus Elements or Headless UI.

## License

The source code is released under the [MIT license](LICENSE).

The photographs, the texts in `src/i18n/` and `docs/`, and the name "Le Cocon d'Uriage" are not covered by the MIT license: all rights reserved. To reuse the code for another place, replace them with your own.
