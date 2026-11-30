# Le Cocon d’Uriage : textes français de la landing page

Owner : copywriter. Rédigé le 30/11/2026 à partir de `growth-brief.md`, `seo-report.md`, `design-spec.md`, `local-facts.md`, `listing-facts.md`, des arbitrages PM et des réponses du propriétaire du 30/11/2026 (téléphone, prix « à partir de », pas de numéro d’enregistrement ni de classement, « vue sur les montagnes »).

## 0. Mode d’emploi

- **Clés** : des propositions. Elles reprennent la structure de `src/i18n/fr.ts` quand elle existe ; l’ingénieur peut les renommer.
- **Typographie déjà saisie dans ce fichier, à copier telle quelle** : espace insécable (U+00A0) avant « : », à l’intérieur des guillemets « », entre un nombre et son unité (23 m², 5 min, 6 h 09, 35 €) et dans les numéros de téléphone ; espace fine insécable (U+202F) avant « ; ? ! » ; apostrophe ’ ; ordinal « 4ᵉ » (U+1D49, à remplacer par `4<sup>e</sup>` si la police ne l’a pas). Vérification rapide : `grep -c $'\u00a0' docs/copy-fr.md`.
- **Variables** : `{n}`, `{i}`, `{alt}`, `{année}`.
- **Les lignes qui commencent par « > » sont des notes pour l’équipe**, pas du texte de page.
- **Corrections à reporter ailleurs** :
  - `design-spec.md` : le repère « Thermes, 10 min à pied » du profil et de la liste mobile devient « Thermes d’Uriage · 5 min en voiture ». Le point haut est « Chamrousse 1750 (Roche-Béranger) », et non « 1 650 m ». Au-dessus du pli, « thermes à 10 min » devient « Thermes à 5 min en voiture, bus au pied de la résidence ».
  - Annonces Booking et Airbnb : même correction sur la distance des thermes, et retrait de la cascade de l’Oursière.

## 1. Meta

- `meta.title` · 56 car. : Location Uriage-les-Bains : studio cure & ski | Le Cocon
- `meta.description` · 153 car. : Studio de 23 m² pour 2 à Uriage-les-Bains, dès 35 € la nuit : parking gratuit, ascenseur, vue sur les montagnes. Thermes à 5 min en voiture, bus au pied.
- `meta.ogTitle` · 66 car. : Le Cocon d’Uriage, studio sous les toits pour 2 à Uriage-les-Bains
- `meta.ogDescription` · 149 car. : Studio de 23 m² au dernier étage, avec ascenseur et parking privé gratuit, au pied du golf d’Uriage. Thermes à 5 min en voiture, Chamrousse à 20 min.
- `meta.ogImageAlt` : Vue depuis le studio sur le golf d’Uriage, les maisons de la vallée et les montagnes boisées

> Title : celui du rapport SEO, tel quel. Le nom complet « Le Cocon d’Uriage » s’affiche comme nom de site grâce au schema `WebSite`.
> Meta : le prix « à partir de » donne une raison de cliquer, et Chamrousse est déjà dans le title (« ski »). Si le prix de 35 € n’est plus tenu, utilisez la variante sans prix (154 car.) : « Studio de 23 m² pour 2 à Uriage-les-Bains : parking gratuit, ascenseur, vue sur les montagnes. Thermes à 5 min en voiture, bus au pied. Chamrousse 20 min. »
> og:title reprend le H1 : sur un réseau social, la marque et le lieu comptent plus que le mot-clé.

## 2. Textes de l’interface

### 2.1 Bandeau de langue

Affiché sur les pages étrangères quand le navigateur est en français. Il est rédigé dans la langue proposée.

| Clé | Texte |
|---|---|
| `langSuggest.text` | Cette page existe en français. |
| `langSuggest.action` | Lire en français |
| `langSuggest.dismiss` | Non merci |
| `langSuggest.dismissLabel` | Fermer ce message |

### 2.2 Lien d’évitement, en-tête et navigation

| Clé | Texte |
|---|---|
| `skip` | Aller au contenu principal |
| `nav.home` | Le Cocon d’Uriage, retour en haut de page |
| `nav.label` | Sections de la page |
| `nav.studio` | Le studio |
| `nav.stays` | Séjours |
| `nav.area` | Alentours |
| `nav.reviews` | Avis |
| `nav.faq` | Questions |
| `nav.info` | Infos pratiques |
| `nav.book` | Réserver |
| `nav.phone` | 06 89 71 92 31 |
| `nav.phoneLabel` | Appeler Aurélie au 06 89 71 92 31 |

> `nav.home` est l’`aria-label` du logo. `nav.phone` est un lien `tel:+33689719231` visible dans l’en-tête sur grand écran (recommandation SEO §3.7 pour le public senior) ; `nav.phoneLabel` est son `aria-label`.

### 2.3 Sélecteur de langue

| Clé | Texte |
|---|---|
| `nav.language` | Langue |
| `nav.languageMenu` | Choisir une autre langue |
| `nav.languageCurrent` | langue actuelle |

> Le bouton se lit « Langue : Français » (code actuel). Les noms de langues restent dans leur propre langue (`languageNames`).

### 2.4 Formulaire de réservation

Le même formulaire sert dans le hero, dans le CTA final et dans la feuille mobile.

| Clé | Texte |
|---|---|
| `form.legend` | Vos dates de séjour |
| `form.priceFrom` | À partir de 35 € la nuit |
| `form.arrival` | Arrivée |
| `form.departure` | Départ |
| `form.guests` | Voyageurs |
| `form.guestOne` | 1 voyageur |
| `form.guestTwo` | 2 voyageurs |
| `form.shortcutsLabel` | Durée du séjour |
| `form.week` | 1 semaine |
| `form.cure` | 3 semaines (cure) |
| `form.nightOne` | 1 nuit |
| `form.nights` | {n} nuits |
| `form.pickArrival` | Choisissez d’abord votre date d’arrivée. |
| `form.submit` | Voir les prix et les disponibilités |
| `form.handoff` | Suite sur Booking.com, où vous réservez en paiement sécurisé. |
| `form.airbnbPrefix` | Vous préférez Airbnb ? |
| `form.airbnbLink` | Voir l’annonce sur Airbnb |
| `form.question` | Une question ? Appelez Aurélie au 06 89 71 92 31 |

> `form.nightOne` / `form.nights` : singulier à 1 nuit, pluriel au-delà, annoncé en `aria-live`. `form.pickArrival` s’affiche si l’on touche un raccourci sans date d’arrivée. `form.question` est un lien texte sous le lien Airbnb, à garder seulement si le panneau reste lisible.

### 2.5 Galerie

| Clé | Texte |
|---|---|
| `gallery.open` | Voir les {n} photos |
| `gallery.title` | Photos du Cocon d’Uriage |
| `gallery.close` | Fermer |
| `gallery.closeLabel` | Fermer la galerie |
| `gallery.previous` | Photo précédente |
| `gallery.next` | Photo suivante |
| `gallery.counter` | Photo {i} sur {n} |
| `gallery.enlarge` | Agrandir la photo : {alt} |

### 2.6 Barre mobile

| Clé | Texte |
|---|---|
| `mobileBar.book` | Voir les prix et les disponibilités |
| `mobileBar.bookShort` | Prix et disponibilités |
| `mobileBar.priceFrom` | Dès 35 € la nuit |
| `mobileBar.sheetTitle` | Vos dates de séjour |
| `mobileBar.close` | Fermer |

> `mobileBar.bookShort` sert seulement si le libellé long ne tient pas sur une ligne à 375 px.

### 2.7 Contact (bloc réutilisable)

| Clé | Texte |
|---|---|
| `contact.question` | Une question ? Appelez Aurélie |
| `contact.phone` | 06 89 71 92 31 |
| `contact.phoneAbroad` | Depuis l’étranger : +33 6 89 71 92 31 |
| `contact.phoneLabel` | Appeler Aurélie au 06 89 71 92 31 |
| `contact.name` | Aurélie Conciergerie |
| `contact.scope` | Aurélie répond à vos questions. La réservation et le paiement se font sur Booking.com ou Airbnb. |

> Lien unique pour toutes les langues : `tel:+33689719231`.

### 2.8 Pied de page

| Clé | Texte |
|---|---|
| `footer.name` | Le Cocon d’Uriage |
| `footer.tagline` | Studio meublé de tourisme pour 2 personnes à Uriage-les-Bains, entre les thermes et Chamrousse. |
| `footer.address` | Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains) |
| `footer.bookingLink` | Le studio sur Booking.com |
| `footer.airbnbLink` | Le studio sur Airbnb |
| `footer.languages` | Autres langues |
| `footer.legal` | Mentions légales |
| `footer.copyright` | © {année} Le Cocon d’Uriage |

> L’adresse doit être identique, caractère pour caractère, à celle de l’annonce Booking (voir le placeholder sur le numéro de rue, §6).

### 2.9 Mentions légales

| Clé | Texte |
|---|---|
| `legal.title` | Mentions légales |
| `legal.metaTitle` | Mentions légales · Le Cocon d’Uriage |

## 3. Textes alternatifs des photos

Ce que l’on voit, sans « photo de », avec au plus un nom de lieu par texte. Ces textes servent aussi de légende dans la galerie.

| Clé | Texte alternatif |
|---|---|
| `photos.vue-montagnes-depuis-le-studio` | Vue depuis le studio sur le golf d’Uriage, les maisons de la vallée et les montagnes boisées |
| `photos.chambre-mezzanine-velux-lit-160` | Lit de 160 cm en mezzanine sous le toit lambrissé, avec un velux et deux coussins jaunes |
| `photos.studio-mezzanine-vue-ensemble` | Vue d’ensemble du studio : canapé, tables basses, table pour deux et escalier en bois vers la mezzanine |
| `photos.sejour-poutres-apparentes` | Séjour sous les poutres anciennes, avec canapé, lampadaire, velux et coin cuisine au fond |
| `photos.salon-canape` | Salon sous un velux : canapé gris à coussins jaunes, tables basses rondes et télévision |
| `photos.coin-repas-salon` | Table dressée pour deux devant le salon, avec la rampe de l’escalier de la mezzanine à gauche |
| `photos.cuisine-equipee-lave-linge` | Coin cuisine le long d’une poutre ancienne : plaques, évier, réfrigérateur, micro-ondes et lave-linge |
| `photos.table-a-manger` | Table en bois dressée pour deux, avec le salon et le coin cuisine en arrière-plan |
| `photos.salle-de-bain-baignoire` | Salle de bain avec baignoire et pare-douche, vasque sous un miroir éclairé, WC et étendoir au plafond |
| `photos.salle-de-bain-vasque` | Vasque sur meuble blanc, WC, commode et penderie avec cintres dans la salle de bain |
| `photos.vue-golf-uriage` | Un golfeur au practice du golf d’Uriage, au pied des collines boisées |
| `photos.residence-avenue-du-golf` | Façade jaune de la résidence, avenue du Golf, avec les velux du dernier étage dans le toit |
| `photos.cafe-nespresso-bouilloire` | Machine Nespresso, bouilloire et bocaux de capsules sur une étagère entre deux poutres |

## 4. Contenu des sections

### 4.0 Plan des titres

Le plan H2 du rapport SEO (11 titres) est replié sur les 8 sections du design. Les questions de la FAQ restent du texte dans `<summary>`, pas des titres.

| Section (ancre) | Niveau | Clé | Texte | Plan SEO couvert |
|---|---|---|---|---|
| Hero | H1 | `hero.h1` | Le Cocon d’Uriage, studio sous les toits pour 2 à Uriage-les-Bains | H1 |
| Studio (`#studio`) | H2 | `studio.h2` | Le studio : 23 m² au dernier étage, lit 160 en mezzanine | n° 1 |
| Studio | H3 | `studio.amenitiesTitle` | Équipements : cuisine équipée, lave-linge, baignoire, wifi et parking gratuit | n° 2 |
| Studio | H4 ×4 | `studio.rooms[i].title` | Chambre en mezzanine · Cuisine · Salle de bain · Séjour et pratique | |
| Séjours (`#sejours`) | H2 | `stays.h2` | Location à Uriage-les-Bains : cure, ski ou séjour à Grenoble | cluster B |
| Séjours | H3 | `stays.items[0].title` | Location curiste : votre cure de 3 semaines aux Thermes d’Uriage | n° 3 |
| Séjours | H3 | `stays.items[1].title` | Logement proche de Chamrousse : les pistes à 20 minutes | n° 5 |
| Séjours | H3 | `stays.items[2].title` | Grenoble, Alpexpo et CHU à 20 minutes, le golf au pied de la résidence | n° 6 et 7 |
| Alentours (`#alentours`) | H2 | `area.h2` | Où se trouve le studio ? À Uriage-les-Bains, côté Vaulnaveys-le-Haut | n° 8 |
| Alentours | H3 | `area.thermesTitle` | Aller aux Thermes d’Uriage en bus, en voiture ou à pied | n° 4 |
| Alentours | H3 | `area.distancesTitle` | Temps de trajet depuis le studio | n° 8 |
| Avis (`#avis`) | H2 | `reviews.h2` | Avis des voyageurs | n° 9 |
| FAQ (`#questions`) | H2 | `faq.h2` | Questions fréquentes | n° 11 |
| Infos (`#infos`) | H2 | `info.h2` | Infos pratiques | |
| CTA final (`#reserver`) | H2 | `cta.h2` | Tarifs et réservation | n° 10 |

> Les titres de pièces sont des H4 pour une imbrication correcte (H2 > H3 > H4), stylés comme le « H3 Sans 600 » du design.

### 4.1 Hero

- `hero.h1` : Le Cocon d’Uriage, studio sous les toits pour 2 à Uriage-les-Bains
- `hero.lead` : Studio de 23 m² à Uriage-les-Bains, côté Vaulnaveys-le-Haut, au pied du golf d’Uriage. Au 4ᵉ et dernier étage, avec ascenseur, il est exposé plein sud, face aux montagnes. Parking privé gratuit. Les Thermes d’Uriage sont à 5 min en voiture, et le bus pour les thermes s’arrête au pied de la résidence. Les pistes de Chamrousse sont à 20 min.
- `hero.rating.score` : 9,0
- `hero.rating.word` : Fabuleux
- `hero.rating.count` : 3 avis sur Booking.com
- `hero.rating.label` : Note Booking.com : 9,0 sur 10, « Fabuleux », d’après 3 avis
- `hero.rating.link` : Lire les avis
- `hero.keyFact` : Thermes à 5 min en voiture, bus au pied de la résidence

> `hero.rating.label` est le texte lu par les lecteurs d’écran pour le bloc de note. « Fabuleux » est le libellé affiché par Booking.com pour 9,0 (relevé le 30/11/2026). `hero.keyFact` est la ligne courte sous la note, au-dessus du pli.

### 4.2 Studio

- `studio.h2` : Le studio : 23 m² au dernier étage, lit 160 en mezzanine
- `studio.paragraphs[0]` : Le Cocon d’Uriage est un studio meublé de tourisme de 23 m², pour 2 personnes. Le logement occupe le 4ᵉ et dernier étage d’une résidence calme de l’avenue du Golf, desservie par un ascenseur. Sous la charpente : poutres anciennes, lambris clair et lumière des velux. Les fenêtres donnent sur le golf et les montagnes.
- `studio.paragraphs[1]` : En bas se trouvent l’entrée, le coin repas, le salon et son canapé, le coin cuisine et la salle de bain avec baignoire. Un escalier en bois, avec une rampe, monte à la mezzanine. Le lit de 160 × 200 cm y est installé sous un velux. Sur les côtés, le plafond suit la pente du toit.
- `studio.paragraphs[2]` : Pour un séjour de plusieurs semaines, l’essentiel est sur place : cuisine équipée, lave-linge, wifi, linge de lit et de toilette. Aurélie, votre hôte, habite la commune depuis 40 ans et vous renseigne volontiers sur les marchés, les commerces et les sentiers.

**Faits** (liste libellé / valeur)

| Clé | Libellé | Valeur |
|---|---|---|
| `studio.facts[0]` | Surface | 23 m² |
| `studio.facts[1]` | Voyageurs | 2 personnes |
| `studio.facts[2]` | Couchage | 1 lit 160 × 200 cm, en mezzanine |
| `studio.facts[3]` | Étage | 4ᵉ et dernier, avec ascenseur |
| `studio.facts[4]` | Exposition | Plein sud, vue sur les montagnes |
| `studio.facts[5]` | Salle de bain | Baignoire, vasque et WC |
| `studio.facts[6]` | Parking | 1 place privée gratuite |
| `studio.facts[7]` | Internet | Wifi inclus |

**Équipements par pièce**

- `studio.amenitiesTitle` : Équipements : cuisine équipée, lave-linge, baignoire, wifi et parking gratuit
- `studio.rooms[0].title` : Chambre en mezzanine
- `studio.rooms[0].items` :
  - Lit de 160 × 200 cm sous un velux
  - Draps, couette et oreillers fournis
  - Stores ou rideaux occultants
- `studio.rooms[1].title` : Cuisine
- `studio.rooms[1].items` :
  - Plaques de cuisson et réfrigérateur
  - Four multifonction : micro-ondes et grill
  - Machine Nespresso, quelques capsules et bouilloire
  - Grille-pain et appareil à raclette
  - Casseroles, poêles, vaisselle et verres à vin
  - Huile, sel et poivre
  - Lave-linge, avec une dose de lessive
- `studio.rooms[2].title` : Salle de bain
- `studio.rooms[2].items` :
  - Baignoire avec pare-douche
  - Vasque et WC
  - Sèche-cheveux
  - Serviettes de toilette fournies
  - Penderie, cintres et commode
  - Étendoir à linge
- `studio.rooms[3].title` : Séjour et pratique
- `studio.rooms[3].items` :
  - Canapé, tables basses et table pour deux
  - Télévision à écran plat
  - Chauffage et ventilateurs d’appoint
  - Quelques livres
  - Arrivée autonome avec boîte à clés
  - Détecteur de fumée
  - Non fournis : climatisation, sèche-linge, lit bébé

> Photos suggérées par pièce : `chambre-mezzanine-velux-lit-160`, `cuisine-equipee-lave-linge`, `salle-de-bain-baignoire`, `salon-canape`.
> Le wifi et le linge figurent déjà dans les faits et le 3ᵉ paragraphe : on ne les répète pas dans les infos pratiques.

### 4.3 Séjours

- `stays.h2` : Location à Uriage-les-Bains : cure, ski ou séjour à Grenoble
- `stays.intro` : La cure de fin mars à début décembre, le ski de décembre à avril, Grenoble toute l’année.

**Rangée 1 : cure**

- `stays.items[0].title` : Location curiste : votre cure de 3 semaines aux Thermes d’Uriage
- `stays.items[0].figure` : 10 min
- `stays.items[0].figureLabel` : porte à porte en bus jusqu’aux thermes
- `stays.items[0].text` : Une cure conventionnée aux Thermes d’Uriage (dermatologie, rhumatologie, voies respiratoires) compte 18 jours de soins, soit en général 3 semaines sur place. Le studio accepte les longs séjours et réunit ce qu’il faut pour vivre comme chez vous : cuisine équipée, lave-linge, baignoire, ascenseur. Le bus 23 passe au pied de la résidence dès 6 h 09 en semaine et vous dépose à 3 min à pied des thermes. En voiture, comptez 5 min. La saison 2027 est annoncée du 29 mars au 4 décembre.

**Rangée 2 : ski**

- `stays.items[1].title` : Logement proche de Chamrousse : les pistes à 20 minutes
- `stays.items[1].figure` : 20 min
- `stays.items[1].figureLabel` : en voiture jusqu’à Chamrousse 1750
- `stays.items[1].text` : L’avenue du Golf est la route de Chamrousse. Comptez 20 min jusqu’à Chamrousse 1750 (Roche-Béranger), 22 min jusqu’au Recoin (1650) et 21 min jusqu’au plateau de l’Arselle pour le ski de fond, sur route sèche. Par neige, prévoyez plutôt 25 à 35 min, avec pneus neige ou chaînes. Le soir, vous redescendez dormir au calme, et la voiture reste sur votre place privée. Saison 2026-2027 : du 5 décembre au 11 avril, selon l’enneigement.

**Rangée 3 : Grenoble et loisirs**

- `stays.items[2].title` : Grenoble, Alpexpo et CHU à 20 minutes, le golf au pied de la résidence
- `stays.items[2].figure` : 21 min
- `stays.items[2].figureLabel` : en voiture jusqu’au centre de Grenoble
- `stays.items[2].text` : Pour un salon à Alpexpo (17 min en voiture), un rendez-vous au CHU Grenoble Alpes (22 min) ou une mission en ville, le studio est une location courte durée au calme, avec wifi et arrivée autonome. Sans voiture, le bus 23 rejoint le campus universitaire en 22 min. Pour souffler, le golf d’Uriage est à 3 min à pied et le parc thermal à quelques minutes. L’été, la montée de Chamrousse attire cyclistes et randonneurs.

> Chiffre de la rangée 1 : « 10 min » en bus plutôt que « 5 min » en voiture, parce que le bus est l’argument décisif des curistes (pas de voiture à garer, premier départ compatible avec des soins à 7 h). Le libellé dit « en bus » pour qu’on ne le lise jamais comme un temps à pied. Si le PM préfère : « 5 min » / « en voiture jusqu’aux thermes ».
> Saison de cure 2027 : source Apidae, confiance moyenne, d’où « annoncée ». À mettre à jour quand le bulletin 2027 des thermes sera publié.

### 4.4 Alentours

- `area.h2` : Où se trouve le studio ? À Uriage-les-Bains, côté Vaulnaveys-le-Haut
- `area.intro` : Le studio est avenue du Golf, au lieu-dit Les Alberges, à Vaulnaveys-le-Haut. La station thermale d’Uriage-les-Bains s’étend sur cette commune et sur Saint-Martin-d’Uriage, où se trouvent les thermes. L’avenue est aussi la route de Chamrousse : le studio est à 20 min de Grenoble comme des pistes.

**Profil d’altitude**

- `area.profile.title` : Du centre de Grenoble aux pistes de Chamrousse
- `area.profile.caption` : Le studio est à mi-chemin : 21 min du centre de Grenoble, 20 min des pistes.
- `area.profile.desc` : Profil d’altitude de la route : Grenoble (214 m) à 21 min, les Thermes d’Uriage à 5 min, le studio, puis Chamrousse 1750 à 20 min en voiture.
- `area.profile.axisTime` : Temps de trajet en voiture depuis le studio
- `area.profile.axisAltitude` : Altitude

| Clé | Nom | Altitude | Trajet depuis le studio |
|---|---|---|---|
| `area.profile.points[0]` | Grenoble | 214 m | 21 min en voiture |
| `area.profile.points[1]` | Thermes d’Uriage | [altitude des thermes] | 5 min en voiture · 10 min en bus |
| `area.profile.points[2]` | Le Cocon | [altitude du studio] | Le studio |
| `area.profile.points[3]` | Chamrousse 1750 | Roche-Béranger | 20 min en voiture |

> Positions sur l’axe des minutes : Grenoble −21, Thermes −5, Le Cocon 0, Chamrousse +20. `area.profile.desc` va dans le `<desc>` du SVG. Tant que les deux altitudes manquent, le libellé n’affiche que le nom et le trajet (le tracé peut utiliser une valeur provisoire, non affichée). Sur mobile, la liste verticale reprend ces quatre lignes.

**Aller aux thermes**

- `area.thermesTitle` : Aller aux Thermes d’Uriage en bus, en voiture ou à pied
- `area.thermesText` : Le bus 23 (réseau M réso) s’arrête aux Alberges, au pied de la résidence. C’est la ligne que les thermes indiquent à leurs curistes. Descendez à Uriage Gare, 5 min plus loin, puis marchez 3 min : environ 10 min porte à porte, hors attente. En semaine, le premier bus part à 6 h 09, puis toutes les 15 à 30 min. En voiture, comptez 5 min. À pied, comptez environ 25 min pour 1,9 km.
- `area.busNote` : Horaires relevés pour décembre 2026. Vérifiez-les sur le site de M réso avant votre séjour.

**Temps de trajet**

- `area.distancesTitle` : Temps de trajet depuis le studio

| Clé | Lieu | Temps |
|---|---|---|
| `area.distances[0]` | Arrêt de bus Les Alberges (ligne 23) | Au pied de la résidence |
| `area.distances[1]` | Golf d’Uriage (club-house) | 3 min à pied |
| `area.distances[2]` | Boulangerie la plus proche (La Tuilerie) | 12 min à pied |
| `area.distances[3]` | Thermes d’Uriage | 5 min en voiture · 10 min en bus · 25 min à pied |
| `area.distances[4]` | Commerces et pharmacies d’Uriage ou de Vaulnaveys-le-Haut | 3 min en voiture |
| `area.distances[5]` | Casino d’Uriage et Maison Aribert (2 étoiles Michelin) | 4 min en voiture |
| `area.distances[6]` | Piscine de plein air de Saint-Martin-d’Uriage (l’été) | 6 min en voiture |
| `area.distances[7]` | Domaine de Vizille, musée de la Révolution française | 12 min en voiture |
| `area.distances[8]` | Alpexpo | 17 min en voiture |
| `area.distances[9]` | Chamrousse 1750 (Roche-Béranger) | 20 min en voiture |
| `area.distances[10]` | Centre de Grenoble (place Victor-Hugo) | 21 min en voiture |
| `area.distances[11]` | CHU Grenoble Alpes (La Tronche) | 22 min en voiture · 35 à 45 min en bus et tram |
| `area.distances[12]` | Gare SNCF de Grenoble | 24 min en voiture |
| `area.distances[13]` | Aéroport Grenoble-Alpes-Isère | 51 min en voiture |

- `area.note` : Temps en voiture calculés sans bouchons ni neige. Aux heures de pointe ou en hiver, prévoyez plus.
- `area.mapLink` : Ouvrir dans Google Maps
- `area.directionsLink` : Calculer l’itinéraire
- `area.newTab` : (s’ouvre dans un nouvel onglet)

> `area.newTab` est ajouté au nom accessible des deux liens seulement s’ils ouvrent un nouvel onglet.

### 4.5 Avis

- `reviews.h2` : Avis des voyageurs
- `reviews.score` : 9,0
- `reviews.scoreWord` : Fabuleux
- `reviews.scoreLabel` : sur 10 · 3 avis sur Booking.com
- `reviews.categoriesLabel` : Personnel, équipements, propreté, confort, rapport qualité/prix et situation géographique
- `reviews.categoriesScore` : 10/10 dans chaque catégorie
- `reviews.hostLine` : Aurélie, votre hôte, est Superhôte sur Airbnb : 4,88/5 sur 33 évaluations, tous logements confondus.
- `reviews.translated` : Traduit de l’allemand
- `reviews.allLink` : Lire tous les avis sur Booking.com

| Clé | Prénom | Pays | Source | Mois | Citation |
|---|---|---|---|---|---|
| `reviews.items[0]` | Marie-Hélène | France | Booking.com | [mois et année] | « Nous avons été guidés pas à pas pour notre arrivée. Le studio est bien aménagé et propre. Très bonne literie. » |
| `reviews.items[1]` | Thomas | Allemagne | Booking.com | [mois et année] | « Il y a tout ce qu’il faut ! Dans ce logement douillet, l’espace est fonctionnel et parfaitement utilisé. Je reviendrai, c’est certain. » |
| `reviews.items[2]` | Gilles | France | Airbnb | Octobre 2026 | « Logement très sympa, très cosy. » |

> `reviews.translated` s’affiche sous la citation de Thomas. Citation de Marie-Hélène : accord corrigé (« guidé » devient « guidés ») et majuscule rétablie au prénom, sans toucher au sens.
> « Tous logements confondus » : la note Superhôte couvre toutes les annonces d’Aurélie, alors que ce studio n’a encore qu’un avis sur Airbnb. Le dire évite qu’on nous reproche un chiffre gonflé.
> « Cosy » reste dans la citation de Gilles : ce sont ses mots.

### 4.6 FAQ

- `faq.h2` : Questions fréquentes
- `faq.intro` : Une autre question ? Appelez Aurélie au 06 89 71 92 31. Elle habite la commune depuis 40 ans et connaît bien le secteur.

**Q1 · Cure**

- `faq.items[0].q` : Le studio convient-il pour une cure thermale de 3 semaines à Uriage ?
- `faq.items[0].a` : Oui. Les longs séjours sont acceptés, y compris de 28 jours et plus. Vous disposez d’une cuisine équipée, d’un lave-linge, d’une baignoire, de l’ascenseur et d’une place de parking gratuite. Pour les soins du matin, le bus 23 passe au pied de la résidence dès 6 h 09 en semaine. Dans le formulaire, le bouton « 3 semaines (cure) » affiche le prix total de vos dates sur Booking.com.

**Q2 · Distance des thermes**

- `faq.items[1].q` : À quelle distance sont les Thermes d’Uriage ? Peut-on y aller à pied ?
- `faq.items[1].a` : Les thermes sont à environ 1,9 km : 5 min en voiture, une dizaine de minutes en bus, 25 min à pied. Le bus 23 part de l’arrêt Les Alberges, au pied de la résidence, et dépose à Uriage Gare, à 3 min à pied des thermes. Si vous marchez peu, préférez le bus ou la voiture.

**Q3 · Accessibilité**

- `faq.items[2].q` : Le studio est-il adapté aux personnes âgées ou à mobilité réduite ?
- `faq.items[2].a` : En partie, et mieux vaut le savoir avant de réserver. Un ascenseur dessert le 4ᵉ étage, mais il faut d’abord monter 2 marches, puis 3 marches, à l’entrée de l’immeuble. Le lit est en mezzanine, par un escalier en bois droit et assez raide, avec une rampe. La salle de bain a une baignoire, sans douche de plain-pied. Le studio ne convient donc pas à un fauteuil roulant.

**Q4 · Parking**

- `faq.items[3].q` : Le parking est-il gratuit ?
- `faq.items[3].a` : Oui. Une place de parking privée est réservée au studio dans la résidence, sans supplément. L’entrée se fait par une barrière à code : le code vous est transmis le jour de votre arrivée. Pendant une cure, vous pouvez laisser la voiture à sa place, puisque le bus pour les thermes s’arrête au pied de la résidence.

**Q5 · Arrivée**

- `faq.items[4].q` : Comment se passe l’arrivée ? Peut-on arriver tard ?
- `faq.items[4].a` : L’arrivée est autonome, à partir de 16 h : les clés vous attendent dans une boîte à clés sécurisée, et vous recevez les instructions avant votre venue. Indiquez votre heure d’arrivée à l’avance. Sur Booking.com, l’arrivée est prévue jusqu’à 22 h ; pour arriver plus tard, appelez Aurélie avant de réserver. Le départ se fait avant 10 h.

**Q6 · Durée du séjour**

- `faq.items[5].q` : Peut-on louer pour un week-end, à la semaine ou au mois ?
- `faq.items[5].a` : Oui, selon les disponibilités. Les séjours de 28 jours et plus sont acceptés : une cure, un mois de mission à Grenoble ou plusieurs semaines de ski. Pour un week-end ou une semaine, saisissez vos dates dans le formulaire. Booking.com affiche aussitôt les nuits libres, le prix et, s’il y en a une, la durée minimale demandée pour ces dates.

**Q7 · Gîte ou meublé**

- `faq.items[6].q` : Est-ce un gîte ou un meublé de tourisme ?
- `faq.items[6].a` : C’est un studio meublé de tourisme, loué en entier : la cuisine, la salle de bain et le parking sont pour vous seuls. À Uriage, à Vaulnaveys-le-Haut ou à Saint-Martin-d’Uriage, beaucoup de curistes appellent « gîte » ce type de location. Il n’y a ni petit-déjeuner ni accueil en personne : vous arrivez en autonomie, et Aurélie reste joignable par téléphone.

**Q8 · Réserver en direct**

- `faq.items[7].q` : Peut-on réserver en direct auprès du propriétaire ?
- `faq.items[7].a` : La réservation et le paiement se font sur Booking.com ou Airbnb, en paiement sécurisé : vous y voyez le prix exact de vos dates. Avant de réserver, vous pouvez appeler Aurélie au 06 89 71 92 31 (depuis l’étranger : +33 6 89 71 92 31) pour une question sur votre cure, l’accès ou la durée du séjour.

**Q9 · Temps jusqu’aux pistes**

- `faq.items[8].q` : Combien de temps pour aller skier à Chamrousse depuis Uriage ?
- `faq.items[8].a` : Depuis le studio, comptez 20 min en voiture jusqu’à Chamrousse 1750 (Roche-Béranger), 22 min jusqu’à Chamrousse 1650 (Recoin) et 21 min jusqu’au plateau de l’Arselle, sur route sèche. Par neige, prévoyez plutôt 25 à 35 min, avec pneus neige ou chaînes. La route de la station passe devant la résidence : c’est l’avenue du Golf.

**Q10 · Navette**

- `faq.items[9].q` : Y a-t-il une navette entre Uriage et Chamrousse ?
- `faq.items[9].a` : Oui, en hiver. La ligne N93 « Destinations Neige » monte d’Uriage à Chamrousse 1650, 1750 et au plateau de l’Arselle, en 30 min environ. Elle ne passe pas devant le studio : prenez d’abord le bus 23 jusqu’au centre d’Uriage. Ses horaires d’hiver sont annoncés du 19 décembre 2026 au 11 avril 2027. Vérifiez l’arrêt et les horaires sur le site de Chamrousse.

> Ordre FR : d’abord les questions des curistes (cluster n° 1), puis la réservation, puis le ski. Les questions 9 et 10 visent « uriage chamrousse distance » et « navette uriage chamrousse ».
> Question 3 : « assez raide » vient des photos ; à confirmer par le propriétaire (§6). Honnêteté d’abord : mieux vaut perdre un clic qu’un avis.

### 4.7 Infos pratiques

- `info.h2` : Infos pratiques

| Clé | Libellé | Valeur |
|---|---|---|
| `info.items[0]` | Arrivée | À partir de 16 h, en autonomie, avec une boîte à clés. Indiquez votre heure d’arrivée à l’avance. |
| `info.items[1]` | Départ | Avant 10 h |
| `info.items[2]` | Entrée de l’immeuble | 2 marches, puis 3 marches avant l’ascenseur |
| `info.items[3]` | Accès au lit | En mezzanine, par un escalier en bois avec rampe |
| `info.items[4]` | Enfants | Bienvenus, dans la limite de 2 personnes. Pas de lit bébé ni de lit d’appoint. |
| `info.items[5]` | Âge minimum | 18 ans pour la personne qui réserve |
| `info.items[6]` | Règles de la maison | Non-fumeur. Animaux non admis. Ni fêtes ni événements. |
| `info.items[7]` | Calme | Silence demandé de 19 h à 8 h |
| `info.items[8]` | Votre hôte | Aurélie Conciergerie, 06 89 71 92 31. Aurélie parle français. |
| `info.items[9]` | Adresse | Avenue du Golf, Les Alberges, 38410 Vaulnaveys-le-Haut (Uriage-les-Bains) |

> Aucun montant de dépôt de garantie ni de frais propres à une plateforme : ils sont affichés par Booking.com et Airbnb au moment de réserver.

### 4.8 CTA final

- `cta.h2` : Tarifs et réservation
- `cta.price` : À partir de 35 € la nuit
- `cta.text` : Le prix dépend de la saison et de la durée du séjour. Choisissez vos dates : Booking.com affiche le tarif exact et les disponibilités, et vous réservez en paiement sécurisé. Pour une cure, réservez dès que vos dates de soins sont connues, comme le conseillent les thermes.
- `cta.question` : Une question avant de réserver ? Appelez Aurélie au 06 89 71 92 31.

> Boutons : le formulaire reprend `form.submit` (bouton plein) et `form.airbnbLink` (lien). La ligne « Depuis l’étranger » reprend `contact.phoneAbroad`.
> Le prix « à partir de » doit rester vrai sur Booking.com toute l’année : à revoir à chaque changement de grille.

## 5. Notes pour les traducteurs

### 5.1 Règles communes aux cinq langues

- **Marque** : « Le Cocon d’Uriage » ne se traduit pas et ne se raccourcit jamais en « Cocon Uriage » (une résidence voisine loue un « Appartement Cocon l’Europe »). « Le Cocon » seul est admis dans le profil d’altitude.
- **Lieu** : toujours « Uriage-les-Bains », avec les tirets. Hors de France, « Uriage » seul évoque la marque de cosmétiques. Ajoutez un repère : Grenoble, Chamrousse, Alpes françaises.
- **Distances** : mêmes chiffres qu’en français (`local-facts.md`). Jamais « 10 minutes à pied » des thermes. Les thermes sont à 5 min en voiture, à environ 10 min porte à porte en bus 23 et à 25 min à pied.
- **Vue** : uniquement l’équivalent de « vue sur les montagnes » (mountain views, Bergblick, vista sulle montagne, vistas a la montaña, uitzicht op de bergen). Ne nommez aucun massif pour la vue, y compris dans les title et meta proposés au §3.3 du rapport SEO, qui sont à corriger sur ce point.
- **Pas de « cosy » ni d’équivalent dans le H1** (cosy, gemütlich, accogliente, acogedor, knus). Traduisez l’idée de « sous les toits ». Les citations de voyageurs gardent leurs mots.
- **Noms propres à garder tels quels** : Les Alberges, Uriage Gare, M réso, N93 « Destinations Neige », Roche-Béranger, Recoin, plateau de l’Arselle, Maison Aribert, Alpexpo, CHU Grenoble Alpes (avec une glose : university hospital, Universitätsklinikum, ospedale universitario, hospital universitario, academisch ziekenhuis). Chamrousse 1650 = Recoin, Chamrousse 1750 = Roche-Béranger : ne pas inverser.
- **Notes et plateformes** : recopiez le libellé exact que Booking.com affiche pour 9,0 sur la page de l’annonce dans votre langue ; ne traduisez pas « Fabuleux ». Pour « Superhôte », reprenez le terme d’Airbnb dans votre langue. Format décimal : 9.0 en anglais, 9,0 ailleurs.
- **Avis** : sur la page DE, Thomas est cité dans l’original allemand, sans mention de traduction ; Marie-Hélène et Gilles portent « traduit du français ». Dans les autres langues, les trois avis sont traduits et signalés.
- **Téléphone** : uniquement « +33 6 89 71 92 31 », lien `tel:+33689719231`. Pas de ligne « depuis l’étranger ».
- **Langue de l’hôte** : Aurélie parle français. N’annoncez aucune autre langue tant que le propriétaire ne l’a pas confirmé (§6).
- **Prix** : « à partir de 35 € la nuit » au format local (EN « From €35 a night », DE « ab 35 € pro Nacht », IT « da 35 € a notte », ES « desde 35 € la noche », NL « vanaf € 35 per nacht »).
- **Concepts français sans équivalent** :
  - « cure conventionnée » et « curiste » relèvent de la Sécurité sociale française. À l’étranger, parlez de séjour thermal et de thermes (voir chaque langue). La question 1 de la FAQ devient « Le studio convient-il pour un séjour thermal à Uriage-les-Bains ? ».
  - « gîte » et « meublé de tourisme » : la question 7 de la FAQ ne se traduit pas. Remplacez-la par « Est-ce un appartement privé ou un hôtel ? » (studio entier en location de vacances, sans réception ni petit-déjeuner, arrivée autonome). N’employez pas « licensed » ni d’équivalent : le studio n’a ni numéro d’enregistrement ni classement à citer.
  - « pneus neige » : pneus hiver ou chaînes, selon l’usage local.
- **Raccourcis du formulaire** : « 1 semaine » et « 3 semaines (cure) ». Gardez la mention de la cure, adaptée : EN « 3 weeks (spa stay) », DE « 3 Wochen (Kur) », IT « 3 settimane (cura termale) », ES « 3 semanas (cura termal) », NL « 3 weken (kuur) ».
- **Heures** : 24 h partout sauf en anglais britannique, où « 6.09am » est l’usage. Unités : « Min. » en allemand, « min » ailleurs.
- **Questions à ajouter** dans toutes les langues : « Quel est l’aéroport le plus proche ? » (Grenoble-Alpes-Isère à 51 min en voiture, Lyon-Saint-Exupéry à 1 h 20) et « Parlez-vous ma langue ? » (réponse honnête : Aurélie parle français).

### 5.2 Anglais (en-GB)

- **Mots-clés à placer** (§1.3, §3.3) : self-catering studio, Uriage-les-Bains, near Grenoble, Chamrousse accommodation, Chamrousse ski resort, ski resorts near Grenoble / closest ski resort to Grenoble, Uriage-les-Bains thermal spa, Uriage-les-Bains golf.
- **À ne pas traduire mot à mot** : « gîte » donne self-catering ou holiday let ; « cure » donne thermal spa stay ; « ascenseur » donne lift ; « velux » donne roof window ou skylight ; « mezzanine » peut devenir sleeping loft ; « Superhôte » donne Superhost.
- **H1 suggéré**, sans « cosy » : Le Cocon d’Uriage, top-floor studio for 2 in Uriage-les-Bains, near Grenoble.
- **Ordre des sections** : la rangée Ski passe en premier dans « Séjours », puis Studio, Location & getting there (avec les aéroports), l’été (randonnée, montée de Chamrousse à vélo, golf), Thermal spa, Grenoble, FAQ.
- **Ordre de la FAQ** : temps jusqu’aux pistes, navette (« ski bus to Chamrousse »), aéroport, parking, arrivée, langue, accessibilité, séjour thermal, appartement ou hôtel, réservation directe.

### 5.3 Allemand

- **Mots-clés à placer** : Ferienwohnung Uriage-les-Bains, Unterkunft, Skigebiet Chamrousse, Skiurlaub Chamrousse, Chamrousse Ferienwohnung, bei Grenoble, Ferienwohnung Grenoble Umgebung, Thermalbad Uriage-les-Bains.
- **À ne pas traduire mot à mot** : « cure » donne Thermalbad ou Thermalaufenthalt dans les titres ; « Kur » seulement en passant, car c’est un système allemand distinct. « Studio » et « Ferienwohnung » coexistent : Ferienwohnung dans le title, Studio dans le texte. « Ascenseur » donne Aufzug ; « place privée » donne Privatparkplatz.
- **H1 suggéré**, sans « gemütlich » : Le Cocon d’Uriage, Studio unterm Dach für 2 in Uriage-les-Bains bei Grenoble.
- **Ordre des sections et de la FAQ** : comme en anglais (Ski en premier, puis Lage & Anreise avec « Anreise mit dem Auto » et les aéroports).
- Public allemand, autrichien et suisse : allemand standard, avec ß.

### 5.4 Italien

- **Mots-clés à placer** : monolocale, monolocale mansardato, terme di Uriage-les-Bains, sciare a Chamrousse, dove dormire vicino a Grenoble.
- **À ne pas traduire mot à mot** : « gîte » donne casa vacanze ; « cure » donne soggiorno termale ou cure termali, notion connue en Italie ; « Superhôte » donne Superhost.
- **H1 suggéré**, sans « accogliente » : Le Cocon d’Uriage, monolocale mansardato per 2 a Uriage-les-Bains.
- **Ordre des sections** : Terme en premier dans « Séjours » (comme en français), puis Sciare a Chamrousse, puis Dove dormire vicino a Grenoble.
- **Ordre de la FAQ** : séjour thermal et distance des thermes d’abord, puis accessibilité, parking, arrivée, aéroport, langue, ski.

### 5.5 Espagnol

- **Mots-clés à placer** : estudio, apartamento, balneario de Uriage-les-Bains, estación de esquí de Chamrousse, alojamiento cerca de Grenoble, dónde alojarse en Grenoble.
- **À ne pas traduire mot à mot** : « thermes » donne balneario ; « gîte » donne apartamento turístico ; « parking » donne aparcamiento (parking est aussi compris) ; « Superhôte » donne Superanfitrión ; « pneus neige » donne neumáticos de invierno o cadenas.
- **H1 suggéré**, sans « acogedor » : Le Cocon d’Uriage, estudio abuhardillado para 2 en Uriage-les-Bains.
- **Ordre des sections et de la FAQ** : comme en italien (Balneario en premier).

### 5.6 Néerlandais

- **Mots-clés à placer** : studio, appartement, wintersport Chamrousse, skivakantie Chamrousse, skigebied Chamrousse, bij Grenoble, vakantiehuis Grenoble.
- **À ne pas traduire mot à mot** : « gîte » donne vakantiewoning ; « ascenseur » donne lift ; « place privée gratuite » donne gratis privéparkeerplaats ; « pneus neige » donne winterbanden of sneeuwkettingen.
- **H1 suggéré**, sans « knus » : Le Cocon d’Uriage, studio onder het dak voor 2 in Uriage-les-Bains bij Grenoble.
- **Ordre des sections et de la FAQ** : comme en anglais (Wintersport en premier).
- Les Belges francophones cherchent en français et arrivent sur la page FR : le bandeau de langue ne doit pas les rediriger.

## 6. Placeholders et points à confirmer

**Placeholders à fournir par le propriétaire.** Aucun ne bloque la mise en ligne : les textes tiennent sans eux.

1. **[mois et année]** des avis de Marie-Hélène et de Thomas sur Booking.com (§4.5).
2. **[altitude du studio]** et **[altitude des thermes]** pour le profil (§4.4). Le design-spec propose ≈ 430 m et 414 m, sans source dans `local-facts.md`.
3. **Numéro dans l’avenue du Golf**, si l’adresse de l’annonce Booking en comporte un (OpenStreetMap indique le 39), pour que le pied de page et les infos pratiques soient identiques à l’annonce.
4. **Langues parlées par Aurélie** en plus du français, pour les pages étrangères (§5.1).

**Points à confirmer avant publication** (déjà rédigés, à valider) :

- L’escalier de la mezzanine est « droit et assez raide, avec une rampe » (FAQ, question 3) : déduit des photos.
- Boulangerie de La Tuilerie à 12 min à pied : donnée OpenStreetMap.
- Arrivée après 22 h : possible ou non ? La FAQ invite à appeler Aurélie avant de réserver.
- Quelques capsules Nespresso et une dose de lessive toujours fournies.
- « À partir de 35 € la nuit » visible sur Booking.com pour au moins une date de l’année.
- Horaires de la ligne 23 après le 31/12/2026, saison de cure 2027 (bulletin des thermes) et arrêt de la N93 à Uriage : à revérifier au début de 2027.
- Numéro d’enregistrement : aucun aujourd’hui, d’après le propriétaire. Le rapport SEO (§5) rappelle que l’enregistrement des meublés se généralise. S’il devient obligatoire à Vaulnaveys-le-Haut, il faudra l’ajouter au pied de page.
