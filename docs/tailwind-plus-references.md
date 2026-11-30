# Tailwind Plus references (captured from the client's licensed account)

## Oatmeal kit (template), theme "olive / instrument"
- Public preview: https://cdn.tailwindplus.com/kit-previews/oatmeal/olive-instrument/home-01.html
- Tokens read from the preview: `--font-display: "Instrument Serif"`, `--font-sans: "Inter"`, H1 80px / line-height 80px / letter-spacing -2px / weight 400; palette `olive-100 … olive-950` (now native in Tailwind 4.3); radius-lg .5rem, radius-xl .75rem.
- Sections seen: centered wordmark header with black pill CTA; left-aligned serif H1 + short lead + pill buttons; logo strip; feature cards on olive-200 tinted surfaces; testimonials grid; "Questions & Answers" FAQ with title left / accordion right; pricing; simple CTA; multi-column footer.

## UI Blocks used as patterns
- Ecommerce › Product overviews › With image grid : une grille photo de 3 colonnes sur 2 rangées (une grande photo portrait, deux paysages empilés, une autre portrait), puis une zone d'informations sur 2/3 de la largeur, séparée par un filet vertical, avec la colonne d'action à droite. Le code source du bloc n'est pas reproduit ici : il est soumis à la licence Tailwind Plus, qui interdit de le redistribuer.
- Ecommerce › Reviews: variants "Multi-column", "With summary chart", "Avatars with separate description", "Simple with avatars". Multi-column = rows divided by hairlines: name + date | stars + score | title + text.
- Application UI › Data display › Description lists: "Left-aligned", "Left-aligned in card", "Left-aligned striped", "Two-column", "Left-aligned with inline actions", "Narrow with hidden labels". Left-aligned = `dl` with `divide-y`, `dt` left column, `dd` right.
- Application UI categories available: Forms (Input groups, Select menus…), Data display (Calendars…), Navigation, Overlays (Modal dialogs, Drawers), Elements (Dropdowns, Buttons, Badges), Lists (Feeds…).
