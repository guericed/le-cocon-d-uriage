# Le Cocon d'Uriage : rapport SEO local

> **Erratum PM (30/11/2026)** : le propriétaire a demandé de retirer toute mention du **Vercors**. On écrit « vue sur les montagnes » dans les titles, metas, H2 et alt recommandés ci-dessous. Le site implémenté est correct ; voir [growth-brief.md](growth-brief.md), section « Décisions du propriétaire ».

*Recherche faite le 30/11/2026. Données brutes d'autocomplétion : (conservées hors du dépôt) (≈ 450 requêtes Google Suggest, en FR, EN, DE, IT, ES et NL).*

---

## 0. Décisions clés (TL;DR)

| Sujet | Décision |
|---|---|
| Domaine | **`lecoconduriage.fr`**, libre et vérifié deux fois (RDAP 404 + whois AFNIC « NOT FOUND », 30/11/2026 18:18 UTC). Redirection optionnelle : `lecoconduriage.com`, libre (RDAP 404 + whois Verisign « No match »). Registrar : **Infomaniak** ou **OVHcloud**. Ni Vercel ni Cloudflare ne vendent le .fr. |
| Nom de lieu | **« Uriage-les-Bains »** dans le title, le H1 et la meta. **« Vaulnaveys-le-Haut »** dans l'adresse et le schema. Ce n'est pas trompeur : Uriage-les-Bains est un lieu-dit rattaché à *deux* communes, Saint-Martin-d'Uriage **et** Vaulnaveys-le-Haut (Wikipédia). L'OT, Airbnb et plusieurs concurrents font déjà de même. |
| Cluster n°1 | **Curistes** : « location curiste / cure uriage les bains », « logement / hébergement cure uriage ». C'est la demande la plus forte, la plus rentable (3 semaines) et la plus gagnable. |
| Title FR | `Location Uriage-les-Bains : studio cure & ski \| Le Cocon` (56 car.) |
| Off-page n°1 | **Fiche Apidae via l'Office de Tourisme Grenoble Alpes.** Elle est diffusée sur uriage-les-bains.com, alpes-isere.com et grenoble-tourisme.com, c'est-à-dire **les sites qui occupent 60 à 80 % des SERP « curiste »**. |
| Schema | `VacationRental` (+ `Accommodation`) et `WebSite` (nom du site). Pas de rich result à attendre : la fonctionnalité est réservée aux partenaires Hotel Center. Ne pas baliser la note Booking en `aggregateRating`. |
| Google Business Profile | **Ne pas en créer.** Les « vacation homes » figurent explicitement parmi les activités non éligibles, et l'arrivée en boîte à clés exclut tout contact en personne. Le studio apparaît déjà dans Google Maps et Hotels via Booking. |
| ⚠️ Alerte factuelle | « 10 min à pied des thermes » est **faux** (vérifié : OSRM piéton + GTFS M réso). À pied, c'est **1,8–1,9 km, ≈ 24–25 min**. Mais le **bus 23 (M réso), arrêt « Les Alberges » à 40–70 m de la porte**, rejoint Uriage Gare en 5 min, + 3 min à pied, soit **≈ 10 min porte à porte** (premier bus 06:09, toutes les 15–30 min en semaine). En voiture : **≈ 5 min**. Formulation honnête : « thermes à 5 min en voiture, bus pour les thermes au pied de la résidence ». À corriger partout : site, Booking et Airbnb. |

---

## 1. Recherche de mots-clés

### 1.1 Méthode et limites
- J'ai interrogé l'endpoint `suggestqueries.google.com` (client=firefox) en hl/gl fr/fr, en/gb, de/de, de/ch, it/it, es/es, nl/nl et nl/be. J'ai croisé 13 « seeds » (gîte, location, appartement, studio, logement, meublé, curiste, cure thermale, location saisonnière, chambre d'hôte, hébergement, airbnb, hôtel) avec 6 localités, puis étendu l'alphabet sur 5 bases.
- L'autocomplétion signale une demande réelle et récurrente, **pas un volume**. Les priorités ci-dessous combinent présence ou absence de suggestion, intention et concurrence observée. **Je n'ai pas de volume chiffré** : à vérifier avec Search Console après 2 à 3 mois, ou avec Keyword Planner.

### 1.2 Clusters FR (par ordre de priorité)

| Prio | Cluster | Requêtes réelles (suggérées par Google) | Intention | Gagnabilité |
|---|---|---|---|---|
| **P1** | **A. Cure / curiste** | location curiste uriage les bains · location cure uriage (les bains) · location cure thermale uriage-les-bains · cure thermale location meublé uriage les bains · hebergement cure (thermale) uriage · logement cure uriage · cure thermale uriage logement · cure thermale uriage 2026 / 2027 | Transactionnelle, séjour de 3 semaines, forte valeur | **Élevée** : SERP remplie de fiches Apidae pauvres en contenu, presque aucun site indépendant |
| **P1** | **B. Location Uriage-les-Bains (tête)** | location uriage (les bains) · location vacances uriage les bains · location saisonnière uriage · location uriage(-les-bains) particulier · location studio uriage (les bains) · location appartement uriage les bains · location meublée uriage les bains · airbnb uriage (les bains) · location airbnb uriage les bains · séjour uriage location | Transactionnelle | Moyenne : OT, Airbnb (page lieu), Gîtes de France, Clévacances |
| **P1** | **C. Gîte / hébergement** | gite uriage (les bains) · hébergement uriage (les bains) · logement uriage les bains · gite vaulnaveys le haut · gite saint martin d'uriage · hebergement saint martin d'uriage · gites saint martin d uriage | Transactionnelle, vocabulaire des seniors | Moyenne |
| **P2** | **D. Proximité de Chamrousse** | location chamrousse pas cher · logement chamrousse pas cher · location chamrousse 2 personnes · location chamrousse derniere minute · chamrousse location week end · location chamrousse ski · **uriage chamrousse distance · navette uriage chamrousse · horaire bus uriage chamrousse** | Ski, budget | Faible sur la tête (Ski-Planet, Travelski, agences). **Bonne** sur « navette / bus / distance Uriage–Chamrousse » (informationnel, FAQ) |
| **P2** | **E. Localités secondaires** | airbnb vaulnaveys le haut · **airbnb près de uriage les bains vaulnaveys le haut** (requête réelle) · location vacances saint martin d uriage · hotel vaulnaveys le haut | Transactionnelle | **Très élevée** (faible concurrence) |
| **P3** | **F. Pro / médical à Grenoble** | location courte durée grenoble (particulier) · logement courte durée grenoble · location alpexpo grenoble · appart hotel grenoble alpexpo · hôtel proche chu grenoble · location saisonnière grenoble | Déplacement pro | Faible : concurrence urbaine. À traiter dans une section, pas dans le title |
| **P3** | **G. Loisirs** | golf d'uriage (+ tarif, réservation) · montée de chamrousse vélo / cyclisme · location velo uriage · uriage les bains que faire · week end uriage · randonnée uriage chamrousse | Informationnelle ou navigationnelle | Contenu de soutien (pertinence sémantique, maillage) |

**À exclure** (mauvaise intention) : « location à l'année », « le bon coin » (intention de canal, voir off-page), « foyer logement », « logement social », « à vendre », « appartement château uriage », « chambre d'hôtes » (le studio n'en est pas une : il faudrait un hôte présent et un petit-déjeuner), « studio zen coiffure ».

**Enseignements notables**
1. **« Uriage » seul n'est jamais une localité pour Google hors de France** : en DE, NL, ES et EN, « Uriage » est suggéré avec *eau thermale, xemose, roseliane, crème…* (la marque de cosmétiques). Il faut **toujours écrire « Uriage-les-Bains »** et ajouter un contexte (Grenoble, Chamrousse, Alpes).
2. Les seniors français tapent « location curiste », « location cure », « hébergement cure » et « meublé », pas « appartement de vacances ». « Gîte » sert de terme générique.
3. « location uriage le bon coin » et « location appartement uriage le bon coin » sont suggérés : les curistes cherchent sur Leboncoin.
4. Les requêtes datées « cure thermale uriage 2026 / 2027 » existent : prévoir un bloc « Saison 2027 ».

### 1.3 Clusters par langue étrangère

Constat commun : **aucune suggestion** pour « Ferienwohnung Uriage », « holiday rental Uriage », « Uriage accommodation », « appartamento Uriage », « apartamento Uriage » ou « vakantiehuis Uriage ». La demande étrangère porte sur **Chamrousse, Grenoble et les thermes**. Les pages étrangères servent donc d'abord à **convertir** (visiteurs venant de Booking, liens, marque) et à capter la longue traîne. Ne pas en attendre de gros volumes.

| Langue | Clusters suggérés par Google | Mots-clés à porter |
|---|---|---|
| **EN** (gb) | chamrousse accommodation · chamrousse ski accommodation · chamrousse apartments · accommodation near grenoble · places to stay near grenoble · ski resorts near grenoble · grenoble nearest/closest ski resort · uriage les bains spa / thermal / hotel spa · uriage les bains golf | « self-catering studio » (UK), « Uriage-les-Bains », « near Grenoble », « Chamrousse ski resort », « thermal spa » |
| **DE** (de/ch) | chamrousse ferienwohnung · chamrousse unterkunft · skiurlaub chamrousse · chamrousse skigebiet · ferienwohnung grenoble (umgebung) · grenoble unterkunft · ferienwohnung vercors · uriage les bains thermes / spa | « Ferienwohnung », « Unterkunft », « Skigebiet Chamrousse », « bei Grenoble », « Thermalbad Uriage-les-Bains », « Vercors » |
| **IT** | terme uriage (les bains) · thermes uriage hotel/spa · dove dormire a grenoble · chamrousse (forfait, meteo, plan des pistes) | « monolocale », « terme di Uriage-les-Bains », « sciare a Chamrousse », « dove dormire vicino a Grenoble » |
| **ES** | alojamiento grenoble · apartamento grenoble · donde alojarse en grenoble · estacion esqui chamrousse · balneario uriage | « estudio / apartamento », « balneario de Uriage-les-Bains », « estación de esquí de Chamrousse », « alojamiento cerca de Grenoble » |
| **NL** (nl/be) | chamrousse appartement · chamrousse skigebied · wintersport chamrousse · skivakantie chamrousse · vakantiehuis grenoble · uriage les bains hotel | « studio / appartement », « wintersport Chamrousse », « skivakantie », « bij Grenoble ». Les Belges francophones tapent les requêtes FR (vérifié en nl/be). |

---

## 2. Analyse des SERP

*Limite : l'outil WebSearch interroge depuis les États-Unis et ne reproduit pas l'ordre exact de google.fr. Les **acteurs présents** sont fiables, les **positions exactes ne sont pas vérifiées**.*

### 2.1 Qui se positionne

| Requête | Acteurs dominants |
|---|---|
| location uriage les bains | grenoble-tourisme.com (fiches FR/EN/DE/ES), gites-de-france.com, alpes-isere.com (fiches « Thermotel »), Booking/Expedia (Grand Hôtel), chamrousse.com (pages Uriage) |
| location curiste uriage les bains | **alpes-isere.com à ~70 %** (Studio Thermotel n°206, Appartement Rippa, Les Terrasses, Studio Hôtel des Alpes n°304, Le Globe…), clevacances.com, gites-de-france.com, grenoble-tourisme.com |
| gite uriage les bains | gites-de-france.com (L'Orée du Parc 38G422114, Le Clos Fleuri 38G529105, Le Bon Temps, L'Elgia, La Combette), grenoble-tourisme.com, alpes-isere.com |
| hébergement cure thermale uriage | PDF du centre thermal (brochures, bons de réservation), alpes-isere.com, guide-piscine.fr |
| hébergement uriage les bains | Grand Hôtel & Spa (OTA, myboutiquehotel), alpes-isere, auvergnerhonealpes-tourisme, chambres-hotes.fr |
| location studio uriage les bains | Airbnb (annonces), alpes-isere (L'Orée du Parc), Gîtes de France, Clévacances, **sites.google.com/view/studio-vieux-tilleul** (indépendant), Travelocity/Vrbo, squarehabitat et nestoria (location longue durée, hors intention) |
| location meublée uriage les bains cure 3 semaines | alpes-isere.com sur presque toute la page |
| location vacances saint martin d'uriage | clevacances.com (page thématique 4628), Airbnb (pages lieu), toploc, holidu, cybevasion, pap |
| gite vaulnaveys le haut | gites-de-france (38G529101 « Gîte à Uriage, vue exceptionnelle sur Vercors »), clevacances.com (page thématique 4649), gites.fr (La Bastide), alpes-isere, Expedia |
| logement chamrousse pas cher | ski-planet.com, travelski.com |
| location vacances uriage les bains airbnb abritel | **Airbnb, page lieu « Uriage-les-Bains, Vaulnaveys-le-Haut »**, Expedia/Vrbo, Clévacances, mediavacances |
| Ferienwohnung Chamrousse | airbnb.de, ferienhausmiete.de, traum-ferienwohnungen.de, fewo-direkt.de (Vrbo), holidu.de, ab-in-den-urlaub.de |

**Lecture.** Les SERP « Uriage » sont tenues par **les bases Apidae des offices de tourisme** (alpes-isere.com, grenoble-tourisme.com, uriage-les-bains.com, auvergnerhonealpes-tourisme.com, booking.allevard-les-bains.com, francevelotourisme.com), par **deux labels** (Gîtes de France, Clévacances) et par les OTA. Ces sites se positionnent grâce à l'autorité de leur domaine et à des **centaines de fiches au nom exact** (« Studio … Uriage »), pas grâce à leur contenu : une fiche Apidae compte 150 à 300 mots, en grande partie des données.

### 2.2 Sites indépendants trouvés
- **Studio Vieux Tilleul** (`sites.google.com/view/studio-vieux-tilleul`, Saint-Martin-d'Uriage) : c'est le seul site indépendant qui ressort. Title « Studio Vieux Tilleul Uriage – English », un seul H1, **aucun H2**, des H3 dont certains vides, un bloc dupliqué, environ 900 à 1 000 mots, FR/EN, pas de données structurées visibles (Google Sites). Il ranke grâce à un nom exact, à des mots-clés locaux cohérents et à des citations : alpes-isere, Airbnb, Abritel, OT. Bref, **la barre est basse**.
- **Serenity Suite Uriage** (2815 av. d'Uriage, Vaulnaveys-le-Haut) : la fiche OT renvoie vers « son site », mais aucun site propre n'est trouvable. La réservation passe par la place de marché de l'OT.
- **`location-uriage.fr` / `.com`** : enregistrés chez Gandi en 2023 et **parkés** (page Gandi). Aucun concurrent n'exploite un domaine-clé.
- Presque tous les domaines-clés « uriage » sont libres (voir §4) : **le créneau « site indépendant » est vide**.

### 2.3 Concurrents directs (même secteur et même positionnement)
- **Résidence de l'Europe, 2927 avenue d'Uriage, Vaulnaveys-le-Haut** : plusieurs meublés classés sur l'OT (« Appartement Jungle », « Mistinguett », « Bleu roi », **« Appartement Cocon l'Europe n°2927 »**, « Écrin »). Ils sont nommés « Uriage-les-Bains » avec la commune Vaulnaveys-le-Haut, annoncent « 900 m des thermes » ou « < 10 min à pied par le parc », un forfait de 3 semaines à 825 € (Cocon l'Europe) et 187 à 310 €/semaine.
  → **Risque de confusion de marque avec « Cocon »** : ne jamais raccourcir en « Cocon Uriage », toujours écrire « Le Cocon d'Uriage ».
- **Gîte de France 38G529101** à Vaulnaveys-le-Haut, intitulé « Gîte à Uriage » + vue Vercors : même angle « vue Vercors ».
- **Repères de prix curistes** sur les fiches OT : forfait de 3 semaines entre **650 € et 1 260 €**, souvent 730 à 860 € pour un studio de 2 personnes à 50–800 m des thermes.

### 2.4 Lacunes à exploiter
1. **Aucune page ne répond aux vraies questions des curistes** : distance réelle et itinéraire à pied, ligne de bus vers les thermes, prix du forfait de 3 semaines tout compris (linge, ménage, taxe), ascenseur, **lave-linge** (rare et précieux sur 3 semaines), baignoire, parking. Les fiches OT sont des listes de données.
2. **Il n'existe aucun contenu étranger rédigé par des natifs** sur un hébergement à Uriage-les-Bains, seulement des fiches OT traduites mécaniquement. Une page DE/NL orientée « nahe Chamrousse / bij Grenoble » est seule sur son créneau.
3. **La fraîcheur** : personne ne parle de la « saison de cure 2027 », alors que la requête est suggérée.
4. **La preuve visuelle** : photos de la vue Vercors, de l'itinéraire vers les thermes, de l'arrêt de bus, du parking, de l'ascenseur et de l'accès à la mezzanine.
5. **Les requêtes informationnelles Uriage ↔ Chamrousse** (navette, horaires de bus, distance) : on peut les capter en FAQ.
6. **L'honnêteté des distances** : les concurrents écrivent « 700 m » ou « 10 min ». Une distance précise (« 5 min en voiture ; bus 23 à 50 m de la porte, ≈ 10 min porte à porte ; 25 min à pied ») rassure davantage et évite les avis négatifs.

### 2.5 Listes « hébergements curistes / meublés » (backlinks et citations)
- **Thermes d'Uriage** (`centre-thermal.uriage.com`) : **pas de liste d'hébergements**. La navigation ne comporte aucune rubrique « se loger », et le pied de page renvoie vers l'OT (`uriage-les-bains.com`) et le Grand Hôtel. Le bon de réservation de cure demande seulement le *type* d'hébergement. **Aucun lien direct n'est donc possible** : il faut passer par l'OT.
- **Office de Tourisme d'Uriage** (5 av. des Thermes, 04 76 89 10 27) :
  - Gîtes et meublés : https://www.uriage-les-bains.com/hebergements-restauration/hebergements/gites-et-meubles/ → **5 des 12 fiches de la page 1 sont à Vaulnaveys-le-Haut**, donc le studio y est éligible.
  - Tous les hébergements : https://www.uriage-les-bains.com/tous-les-hebergements/
  - Page curistes : https://www.uriage-les-bains.com/accueil-curistes/
  - Le site est rattaché à l'OT Belledonne-Chartreuse (Grésivaudan) : espace pro https://belledonne-chartreuse.com/espace-pro/hebergeurs/ et classement https://belledonne-chartreuse.com/espace-pro/hebergeurs/classer-son-meuble/
- **Office de Tourisme Grenoble Alpes** : c'est lui qui gère **Vaulnaveys-le-Haut** (Grenoble-Alpes Métropole). Contact public : 14 rue de la République, Grenoble, +33 4 76 42 41 41, info@grenoble-tourisme.com. Rubrique : https://www.grenoble-tourisme.com/fr/ou-dormir/tous-les-hebergements/chambres-et-gites/ et espace pro https://www.grenoble-tourisme.com/fr/presse/espace-pro. **Les conditions (gratuit ou partenariat payant) n'ont pas été vérifiées.**
- Sites alimentés par la même fiche Apidae (constaté sur les fiches voisines) : alpes-isere.com, grenoble-tourisme.com, uriage-les-bains.com, booking.allevard-les-bains.com, auvergnerhonealpes-tourisme.com, francevelotourisme.com (si label Accueil Vélo), en.chamrousse.com (qui liste des hébergements d'Uriage).

---

## 3. Spécification on-page

### 3.1 Quel nom de lieu, et où

| Emplacement | Formulation |
|---|---|
| `<title>`, H1, meta, OG | « Uriage-les-Bains », avec tirets (forme que Google associe au lieu dans toutes les langues) |
| Chapô (1re phrase) | « … à **Uriage-les-Bains**, côté **Vaulnaveys-le-Haut** (quartier des Alberges), au pied du **golf d'Uriage**, à **5 min des Thermes d'Uriage**, avec le bus pour les thermes au pied de la résidence » |
| Bloc adresse, pied de page, schema `address` | « Avenue du Golf, Les Alberges, 38410 **Vaulnaveys-le-Haut** », avec « (Uriage-les-Bains) » ajouté dans le texte |
| Thermes | « Thermes d'Uriage (Saint-Martin-d'Uriage) : 5 min en voiture, ≈ 10 min porte à porte en bus 23 (arrêt Les Alberges → Uriage Gare), ≈ 25 min à pied (1,9 km) ». Citer Saint-Martin-d'Uriage comme commune des thermes, jamais comme celle du studio |
| Chamrousse | « à 20 min de Chamrousse » (≈ 20 min jusqu'à Roche-Béranger 1750, ≈ 22 min jusqu'au Recoin 1650, hors neige). **Jamais « à Chamrousse »** |
| Grenoble | « ≈ 21 min du centre de Grenoble, 17 min d'Alpexpo, 22 min du CHU Grenoble Alpes » (voiture, heures creuses) |

Précédents qui montrent que cette formulation n'est pas trompeuse : Wikipédia (le lieu-dit est rattaché aux deux communes), la page lieu Airbnb « Uriage-les-Bains, Vaulnaveys-le-Haut », les fiches OT « Gite Le Clos Fleuri **Uriage** » et « Serenity Suite **Uriage** » (toutes deux à Vaulnaveys-le-Haut), ainsi que la suggestion Google « airbnb près de uriage les bains vaulnaveys le haut ».

**À corriger avant publication** : « 10 min à pied des thermes ». Données vérifiées (OSRM piéton + GTFS M réso) : **1,8–1,9 km, ≈ 24–25 min à pied**, **≈ 5 min en voiture**, **≈ 10 min porte à porte en bus 23** (arrêt « Les Alberges » à 40–70 m, 5 min jusqu'à Uriage Gare puis 3 min à pied ; premier bus 06:09, toutes les 15–30 min en semaine). Formulations autorisées : « à 5 min des thermes », « bus pour les thermes au pied de la résidence ». **N'écrivez jamais « 10 min à pied »** dans un title, une meta, le H1 ou la FAQ.

### 3.2 FR (langue par défaut) : spécification complète

- **`<title>`** (56 car.) : `Location Uriage-les-Bains : studio cure & ski | Le Cocon`
  *(Le nom complet « Le Cocon d'Uriage » s'affiche comme nom de site grâce au schema `WebSite`.)*
- **Meta description** (141 car.) : `Studio 23 m² pour 2 à Uriage-les-Bains : parking gratuit, ascenseur, vue Vercors. Thermes à 5 min en voiture, bus au pied. Chamrousse 20 min.`
  *(Variante orientée cure, 144 car. : `Studio 23 m² pour 2 à Uriage-les-Bains : parking privé gratuit, ascenseur, vue Vercors. Idéal cure thermale 3 semaines, ski à Chamrousse 20 min.`)*
- **H1** : `Le Cocon d'Uriage : studio cosy pour 2 à Uriage-les-Bains`
- **Chapô (≈ 60 mots)** : studio de 23 m² au 4e et dernier étage avec ascenseur, vue plein sud sur le Vercors, parking privé gratuit, à Uriage-les-Bains (Vaulnaveys-le-Haut), au pied du golf. Thermes à 5 min, bus pour les thermes au pied de la résidence. Il convient aux curistes, aux skieurs de Chamrousse et aux couples. Ajouter deux boutons : « Voir les disponibilités sur Booking » (principal) et « Airbnb ».
- **Bandeau de faits** (icônes et texte) : 2 voyageurs · 23 m² · lit 160 · parking gratuit · ascenseur · wifi · lave-linge · baignoire · arrivée autonome · 9,0/10 Booking (avec lien vers les avis).

**Plan des H2** (longueur cible ≈ 1 800 à 2 500 mots en FR ; FAQ dans le HTML, en `<details>` et non chargée en JS) :

| # | H2 | Mots-clés à porter dans le H2 et le paragraphe |
|---|---|---|
| 1 | Le studio : 23 m² lumineux, lit 160 en mezzanine et vue sur le Vercors | studio, logement, meublé de tourisme, 2 personnes, dernier étage, vue Vercors |
| 2 | Équipements : parking privé gratuit, wifi, lave-linge, baignoire, cuisine équipée | parking gratuit, wifi, lave-linge, Nespresso, appareil à raclette, ascenseur |
| 3 | **Location pour cure thermale à Uriage : votre séjour curiste de 3 semaines** | location curiste, location cure Uriage-les-Bains, cure thermale, forfait 3 semaines, Thermes d'Uriage, dermatologie, rhumatologie, ORL / voies respiratoires, affections des muqueuses buccales (18 jours de soins), **saison 2027 ≈ du 29/03 au 04/12** |
| 4 | Aller aux Thermes d'Uriage : en bus, en voiture ou à pied | 5 min en voiture, bus 23 M réso (arrêt Les Alberges → Uriage Gare, ≈ 10 min porte à porte, dès 06:09), 25 min à pied, parking des thermes |
| 5 | Ski à Chamrousse à 20 minutes | logement proche Chamrousse, navette / bus Uriage–Chamrousse, Recoin, Roche Béranger, location de ski |
| 6 | Golf, randonnée et vélo autour d'Uriage | golf d'Uriage (9 trous, au pied de l'immeuble), montée de Chamrousse à vélo, Belledonne, Vercors, que faire à Uriage-les-Bains |
| 7 | Déplacement à Grenoble : Alpexpo, CHU, campus | location courte durée Grenoble, Alpexpo, CHU Grenoble Alpes, gare |
| 8 | Où se trouve le studio ? Uriage-les-Bains (Vaulnaveys-le-Haut) | adresse, carte (iframe OSM ou image statique cliquable), tableau des distances |
| 9 | Avis des voyageurs | note Booking 9,0/10, 2 ou 3 extraits avec date (sans balisage d'avis) |
| 10 | Tarifs et réservation | à partir de … €/nuit, **forfait curiste de 3 semaines : … €** (repère marché : 730 à 860 €), liens Booking et Airbnb, téléphone ou e-mail pour les questions |
| 11 | Questions fréquentes | voir ci-dessous |

Pied de page : numéro d'enregistrement du meublé (voir §5), classement en étoiles s'il est obtenu, adresse complète, langues parlées, liens Booking et Airbnb.

**FAQ FR**, formulée comme les requêtes. Les réponses sont des brouillons ; les éléments entre [crochets] sont à compléter.

1. **Le studio convient-il pour une cure thermale de 3 semaines à Uriage ?** Oui : cuisine équipée, lave-linge, parking gratuit, ascenseur, bus pour les thermes au pied de la résidence. Forfait curiste de 3 semaines : [prix], [linge et ménage inclus ou non]. Saison de cure 2027 ≈ du 29 mars au 4 décembre. Arrivée possible [le dimanche ou à la demande].
2. **À quelle distance sont les Thermes d'Uriage ? Peut-on y aller à pied ?** 5 min en voiture. En bus 23 (arrêt « Les Alberges » à 50 m de la porte → Uriage Gare, puis 3 min à pied), environ 10 min porte à porte. À pied, c'est 1,9 km, soit ≈ 25 min.
3. **Y a-t-il un bus pour les thermes, Grenoble et Chamrousse ?** Ligne 23 du réseau M réso, arrêt « Les Alberges » au pied de la résidence. Premier bus à 06:09, puis toutes les 15 à 30 min en semaine, vers Uriage et Grenoble. Navette ou car d'hiver vers Chamrousse : [ligne, horaires, à compléter]. *(Cible : « navette uriage chamrousse », « horaire bus uriage chamrousse ».)*
4. **Combien de temps pour aller skier à Chamrousse depuis Uriage ?** ≈ 20 min jusqu'à Chamrousse 1750 (Roche-Béranger), ≈ 22 min jusqu'au Recoin (1650), plus si la route est enneigée. Pneus neige ou chaînes obligatoires en hiver (loi Montagne).
5. **Le parking est-il gratuit ?** Oui, place privée gratuite [en extérieur ou en sous-sol].
6. **Le studio est-il adapté aux personnes âgées ou à mobilité réduite ?** Ascenseur jusqu'au 4e étage, **mais le lit 160 est en mezzanine sous velux, accessible par [escalier ou échelle]**. Le dire clairement évite les mauvaises surprises et les mauvais avis.
7. **Comment se passe l'arrivée ? Peut-on arriver tard ?** Arrivée autonome avec boîte à clés, à partir de [heure], sans horaire limite. Départ avant [heure].
8. **Est-ce un gîte ou un meublé de tourisme ?** C'est un studio meublé de tourisme [classé ★★ si obtenu], ce que beaucoup appellent un « gîte » à Uriage, enregistré sous le n° [xxx]. *(Capte « gîte uriage » et « meublé uriage » sans tromper.)*
9. **Peut-on louer pour un week-end, à la semaine ou au mois hors saison ?** [Minimum de nuits], semaine, mois [de novembre à mars].
10. **Peut-on réserver en direct auprès du propriétaire ?** Réservation sécurisée via Booking ou Airbnb ; pour une cure ou un long séjour, contactez-nous au [tél.]. *(Capte « location uriage particulier ».)*

### 3.3 Autres langues : title, meta, H1, adaptations

| Langue | `<title>` (≤ 60) | Meta (≤ 155) | H1 |
|---|---|---|---|
| EN | `Uriage-les-Bains studio, ski Chamrousse, Grenoble \| Le Cocon` (60) | `Self-catering studio for 2 in Uriage-les-Bains: free private parking, lift, Vercors views, Wi-Fi. 20 min to Chamrousse skiing and to Grenoble.` (142) | Le Cocon d'Uriage: cosy studio for 2 in Uriage-les-Bains, French Alps |
| DE | `Ferienwohnung Uriage-les-Bains nahe Chamrousse & Grenoble` (57) | `Studio für 2 in Uriage-les-Bains: kostenloser Privatparkplatz, Aufzug, Blick auf den Vercors, WLAN. 20 Min. zum Skigebiet Chamrousse und nach Grenoble.` (151) | Le Cocon d'Uriage: gemütliches Studio für 2 in Uriage-les-Bains bei Grenoble |
| IT | `Monolocale a Uriage-les-Bains, terme e sci a Chamrousse` (55) | `Monolocale per 2 a Uriage-les-Bains: parcheggio gratuito, ascensore, vista Vercors, Wi-Fi. Terme a 5 min in auto, bus sotto casa. Chamrousse 20 min.` (148) | Le Cocon d'Uriage: accogliente monolocale per 2 a Uriage-les-Bains |
| ES | `Estudio en Uriage-les-Bains, balneario y esquí en Chamrousse` (60) | `Estudio para 2 en Uriage-les-Bains: parking gratis, ascensor, vistas al Vercors, wifi. Balneario a 5 min en coche, bus en la puerta. Chamrousse 20 min.` (151) | Le Cocon d'Uriage: estudio acogedor para 2 en Uriage-les-Bains |
| NL | `Studio Uriage-les-Bains bij Chamrousse & Grenoble \| Le Cocon` (60) | `Studio voor 2 in Uriage-les-Bains: gratis privéparkeerplaats, lift, uitzicht op de Vercors, wifi. Skigebied Chamrousse en Grenoble op 20 minuten.` (145) | Le Cocon d'Uriage: knusse studio voor 2 in Uriage-les-Bains bij Grenoble |

**Plan des sections hors FR** : mêmes H2, réordonnés selon le public.
- **DE / NL / EN** : *Ski / Wintersport Chamrousse* en 2e position, puis *Studio*, *Lage & Anreise* (« Flughafen Grenoble-Isère / Lyon-Saint-Exupéry », « Anreise mit dem Auto »), *Sommer: Wandern, Radfahren (Chamrousse-Anstieg), Golf*, *Thermalbad Uriage-les-Bains* (thermes et spa, pas « cure »), *Grenoble*, FAQ.
- **IT / ES** : *Terme / Balneario de Uriage-les-Bains* en 2e position (spa et cure), puis *Sci a Chamrousse / Esquí en Chamrousse*, *Dove dormire vicino a Grenoble / Dónde alojarse cerca de Grenoble*.
- **FAQ** : mêmes questions traduites, avec ces substitutions. Q1 devient « idéal pour un séjour thermal / spa à Uriage-les-Bains » (la cure conventionnée est surtout française). Q3 et Q4 utilisent « bus / shuttle to Chamrousse », « Skibus Chamrousse », « navetta », « autobús ». Q8 devient « Is it a licensed holiday rental? ». Ajouter « Nearest airport? » (Grenoble-Isère, Lyon-Saint-Exupéry) et « Do you speak English / Deutsch…? » selon les langues réellement parlées.
- Ne **jamais** traduire la marque. Garder « Le Cocon d'Uriage » partout.

### 3.4 Données structurées

**Ce que Google prend vraiment en charge.** Le rich result `VacationRental` est **réservé aux sites éligibles** : partenaires connectés à un Technical Account Manager et ayant accès à Hotel Center. Les autres ne peuvent que s'inscrire via un formulaire d'intérêt (documentation Google). Un site indépendant **n'aura pas de rich result**. Le balisage reste utile pour la compréhension de l'entité, pour Bing et pour les assistants IA. Les rich results FAQ sont limités depuis 2023 aux sites gouvernementaux et de santé : le balisage `FAQPage` est facultatif.

**Recommandation** : un seul bloc JSON-LD par langue (même `identifier` partout), contenant :
- `WebSite` (`name`: « Le Cocon d'Uriage », `alternateName`: « Le Cocon d'Uriage – Uriage-les-Bains », `url`) pour obtenir le **nom de site** dans les SERP.
- `VacationRental` avec :
  - `name`, `identifier` stable (par ex. « cocon-uriage-1 »), `additionalType: "Apartment"`, `description`, `url`
  - `image` : **au moins 8 photos**, dont chambre, salle de bain et pièce de vie
  - `latitude` / `longitude` : 45.1314071 / 5.8195689 (≥ 5 décimales exigées)
  - `address` (`streetAddress`: « Avenue du Golf », `addressLocality`: « Vaulnaveys-le-Haut », `postalCode`: « 38410 », `addressRegion`: « Isère », `addressCountry`: « FR »)
  - `containedInPlace` : `{"@type":"Place","name":"Uriage-les-Bains"}`
  - `checkinTime`, `checkoutTime`, `knowsLanguage`
  - `sameAs` : [URL Booking, URL Airbnb], pour relier l'entité
  - `containsPlace` :
    ```json
    {"@type":"Accommodation","additionalType":"EntirePlace",
     "occupancy":{"@type":"QuantitativeValue","value":2},
     "floorSize":{"@type":"QuantitativeValue","value":23,"unitCode":"MTK"},
     "numberOfRooms":1,"numberOfBathroomsTotal":1,
     "bed":{"@type":"BedDetails","numberOfBeds":1,"typeOfBed":"Queen"},
     "amenityFeature":[
       {"@type":"LocationFeatureSpecification","name":"wifi","value":true},
       {"@type":"LocationFeatureSpecification","name":"kitchen","value":true},
       {"@type":"LocationFeatureSpecification","name":"washerDryer","value":true},
       {"@type":"LocationFeatureSpecification","name":"elevator","value":true},
       {"@type":"LocationFeatureSpecification","name":"selfCheckinCheckout","value":true},
       {"@type":"LocationFeatureSpecification","name":"heating","value":true},
       {"@type":"LocationFeatureSpecification","name":"parkingType","value":"Free"},
       {"@type":"LocationFeatureSpecification","name":"licenseNum","value":"[n° d'enregistrement]"}]}
    ```
  - Toutes les valeurs d'amenity (sauf `parkingType`) sont tirées de la liste officielle de Google. **La valeur exacte attendue pour `parkingType` n'est pas vérifiée.** La baignoire n'y figure pas : la mentionner seulement dans `description`.
- **Ne pas** mettre la note Booking en `aggregateRating` ou `review` : les règles de Google interdisent d'agréger des avis venant d'autres sites, et l'auto-évaluation n'affiche pas d'étoiles. Afficher simplement la note en texte, avec un lien.

### 3.5 URL et hreflang
- `https://lecoconduriage.fr/` (FR, aussi `x-default`), `/en/`, `/de/`, `/it/`, `/es/`, `/nl/`. Avec Astro : `i18n: { defaultLocale: 'fr', locales: ['fr','en','de','it','es','nl'], routing: { prefixDefaultLocale: false } }`.
- Sur chaque page : `<html lang="xx">`, canonical vers elle-même, liens `hreflang` réciproques vers les 6 versions plus `x-default` vers `/`. Codes de langue sans région (`de`, et non `de-DE`), parce que le public est aussi suisse, autrichien et belge.
- `@astrojs/sitemap` avec l'option `i18n` pour générer les `xhtml:link` alternates. `og:locale` (fr_FR, en_GB, de_DE, it_IT, es_ES, nl_NL) et `og:locale:alternate`.
- **Pas de redirection automatique** selon l'IP ou `Accept-Language` (Googlebot crawle depuis les États-Unis sans en-tête de langue) : proposer plutôt un bandeau « This page is available in English ».
- Slash final cohérent. Redirection 301 de `www` vers l'apex (ou l'inverse) dans Vercel. `lecoconduriage.com/*` en 301 vers `lecoconduriage.fr/*` en conservant le chemin.

### 3.6 Images : noms de fichiers et alt
- Fichiers en FR (langue par défaut), en kebab-case descriptif, sans numéro seul, au format AVIF ou WebP avec `width` et `height`. Le hero en `fetchpriority="high"`, les autres en `loading="lazy"`.
- **Alt traduit dans chaque langue** (même fichier, alt différent selon la locale). Décrire ce que l'on voit, avec le lieu une seule fois.

| Fichier | Alt FR (exemple) | Alt EN |
|---|---|---|
| `studio-uriage-les-bains-vue-vercors.avif` | Vue plein sud sur le Vercors depuis le studio à Uriage-les-Bains | South-facing Vercors view from the studio in Uriage-les-Bains |
| `piece-de-vie-studio-cocon-uriage.avif` | Pièce de vie lumineuse du studio Le Cocon d'Uriage | Bright living area of Le Cocon d'Uriage studio |
| `lit-160-mezzanine-velux.avif` | Lit 160 cm en mezzanine sous velux | 160 cm bed on the mezzanine under a skylight |
| `escalier-mezzanine.avif` | Accès à la mezzanine par [escalier] | Stairs up to the mezzanine |
| `cuisine-equipee-nespresso-raclette.avif` | Cuisine équipée avec Nespresso et appareil à raclette | Equipped kitchen with Nespresso and raclette set |
| `salle-de-bain-baignoire.avif` | Salle de bain avec baignoire | Bathroom with bathtub |
| `lave-linge-studio.avif` | Lave-linge dans le studio | Washing machine in the studio |
| `parking-prive-gratuit.avif` | Place de parking privée gratuite | Free private parking space |
| `golf-uriage-pied-immeuble.avif` | Golf d'Uriage au pied de l'immeuble | Uriage golf course next to the building |
| `arret-bus-les-alberges-ligne-23.avif` | Arrêt de bus Les Alberges (ligne 23) au pied de la résidence | Les Alberges bus stop (line 23) outside the residence |
| `thermes-uriage-les-bains.avif` | Thermes d'Uriage, à 5 min du studio | Uriage thermal baths, 5 minutes from the studio |

### 3.7 Points techniques et UX qui pèsent sur le SEO
- Public senior : police d'au moins 18 px, contraste AA, **téléphone cliquable** (`tel:`) visible dans l'en-tête, boutons larges.
- **Pas de bannière cookies** si la mesure est sans cookies (Vercel Web Analytics ou Plausible) : meilleure INP/LCP, moins de friction.
- Paramètres UTM sur les liens Booking et Airbnb pour mesurer les clics sortants.
- Search Console (propriété Domaine) et **Bing Webmaster Tools** (qui alimente Copilot et ChatGPT search), avec sitemap.
- **Phase 2, facultative** : Google classe des pages, pas des sites. Une page unique ne peut viser qu'un cluster dans son title. Si les positions plafonnent sur le ski ou le pro, ajouter `/ski-chamrousse/` et `/grenoble-alpexpo-chu/` en FR (≈ 600 mots chacune), en gardant la page d'accueil orientée curistes et location Uriage.

---

## 4. Nom de domaine

### 4.1 Candidats et disponibilité (RDAP le 30/11/2026, confirmé par whois)
Contrôles : `google.fr` → 200, `zzqxkqjwl-test-9931.fr` → 404, et de même pour le .com, ce qui confirme la fiabilité de la méthode.

| Candidat | Type | .fr | .com |
|---|---|---|---|
| **lecoconduriage** | marque | ✅ libre (RDAP 404 + AFNIC « NOT FOUND », re-vérifié 18:18 UTC) | ✅ libre (RDAP 404 + Verisign « No match », re-vérifié ; proposé à l'achat sur Vercel) |
| lecocon-uriage | marque | ✅ libre | ✅ libre |
| le-cocon-d-uriage / lecocon-d-uriage | marque | ✅ libre | ✅ libre |
| cocon-uriage / coconuriage / coconduriage | marque courte | ✅ libre (re-vérifié) | ✅ libre |
| gite-uriage / giteuriage | mot-clé | ✅ libre (re-vérifié) | ✅ libre |
| studio-uriage / studiouriage | mot-clé | ✅ libre (re-vérifié) | ✅ libre |
| location-uriage | mot-clé | ❌ **pris** (Gandi, créé le 03/01/2023, parké) | ❌ pris (créé le 28/03/2023, parké) |
| locationuriage / uriage-location | mot-clé | ✅ libre | ✅ libre |
| location-uriage-les-bains | mot-clé long | ✅ libre (re-vérifié) | ✅ libre |
| location-curiste-uriage / curiste-uriage / cure-uriage | mot-clé cure | ✅ libre | ✅ libre |
| hebergement-uriage | mot-clé | ✅ libre | ❌ pris |
| appartement-uriage / logement-uriage / meuble-uriage | mot-clé | ✅ libre | ✅ libre |
| location-chamrousse | mot-clé | ❌ pris | ❌ pris |

### 4.2 Prix vérifiés le 30/11/2026

| Registrar | .fr 1re année | .fr renouvellement | .com 1re année | .com renouvellement |
|---|---|---|---|---|
| **Infomaniak** (page tarifs, HT) | **5,10 € HT** (promo -28 %) ≈ 6,12 € TTC | **7,00 € HT** ≈ 8,40 € TTC | 9,90 € HT ≈ 11,88 € TTC | 12,19 € HT ≈ 14,63 € TTC |
| **OVHcloud** (catalogue API publique FR) | **4,99 € HT** ≈ 5,99 € TTC | **7,79 € HT** ≈ 9,35 € TTC | 8,49 € HT ≈ 10,19 € TTC | 14,29 € HT ≈ 17,15 € TTC |
| Gandi (TTC France) | 7,20 € | **28,78 €** (!) | 13,98 € | **38,38 €** (!) |
| Cloudflare Registrar | **.fr non pris en charge** | – | 10,46 $ (prix coûtant) | 10,46 $ |
| Vercel Domains | **.fr non pris en charge** (absent de la doc des TLD, mise à jour le 26/08/2026 ; la recherche ne propose pas de .fr) | – | 12,03 $ (promo 6,99 $ jusqu'au 01/12/2026 07:59 CET) | 12,03 $ |

Pour un .fr hébergé sur Vercel, il faut l'acheter chez Infomaniak ou OVHcloud et faire pointer le DNS vers Vercel (enregistrement A/ALIAS ou CNAME indiqué par Vercel). **Évitez Gandi** : le renouvellement y coûte 3 à 4 fois plus cher.

### 4.3 Analyse
- **Domaine à mot-clé exact (EMD) en 2026** : pas de bonus de classement direct depuis l'« EMD update » de 2012. L'effet restant est marginal : pertinence perçue, CTR, et anchor text quand on cite l'URL nue. Il ne compense jamais le contenu ni les citations. Les SERP « Uriage » sont d'ailleurs dominées par des domaines *sans* mot-clé (alpes-isere.com, gites-de-france.com).
- **`lecoconduriage.fr` est déjà un hybride** : marque + « uriage ». Il capte la pertinence « Uriage » **et** correspond au nom de l'annonce sur Booking et Airbnb et de la future fiche OT. C'est décisif pour Google, qui relie l'entité (même nom sur le site, `sameAs`, Apidae, Booking), et pour les **curistes qui reviennent l'année suivante**. Ils cherchent le *nom* (« cocon d'uriage ») sur Google, et le domaine de marque sortira premier.
- **Risques des domaines à mot-clé** : « gite-uriage.fr » est sémantiquement inexact (studio en résidence, pas un gîte rural) et se confond avec le label Gîtes de France. « studio-uriage.fr » est générique et ne se défend pas comme marque. « location-uriage.fr » est pris. Avec un domaine générique, le nom affiché diffère de celui de l'annonce Booking, ce qui fait perdre de la confiance.
- **Confusion possible** avec « Appartement **Cocon** l'Europe n°2927 » (résidence voisine) : un domaine raccourci « cocon-uriage » l'aggraverait. La forme longue « lecoconduriage » distingue.
- **Mémorisation par des seniors** : sans tiret, une seule graphie possible. À l'oral : « le cocon d'uriage, tout attaché, point fr ». Sur les cartes et flyers, l'imprimer en **LeCoconDUriage.fr** (casse mixte, sans effet sur le DNS, beaucoup plus lisible). Les tirets multiplient les variantes (« le-cocon-d-uriage », « lecocon-duriage »…) et passent mal à l'oral.
- **.fr ou .com** : la clientèle principale est française et senior, et le .fr inspire confiance. Le .fr est réservé aux résidents de l'UE (ce qui convient au propriétaire), coûte moins de 10 €/an, et cibler la France par le ccTLD est cohérent pour un bien situé en France. Les visiteurs étrangers sont servis par hreflang.

### 4.4 Recommandation
**Enregistrer `lecoconduriage.fr`** chez **Infomaniak** (5,10 € HT la 1re année, puis 7,00 € HT/an) ou **OVHcloud** (4,99 € HT, puis 7,79 € HT/an).
**En option : `lecoconduriage.com`** (≈ 10 à 12 €/an : Cloudflare 10,46 $ au prix coûtant, ou au même endroit que le .fr par simplicité), en **301 vers le .fr**. Il protège la marque et couvre les étrangers qui tapent .com par réflexe.
**Ne pas acheter de domaines-clés en redirection** (gite-uriage, location-uriage-les-bains…) : un domaine redirigé n'apporte rien au classement, et ce serait de l'argent perdu.
*(Note : « Uriage » est aussi une marque de cosmétiques déposée. L'employer comme nom de lieu pour un hébergement est descriptif et à faible risque ; ne jamais reprendre leur logo ni leur charte. Ce n'est pas un avis juridique.)*

---

## 5. Off-page : actions rapides (par ratio impact / effort)

| # | Action | Impact | Effort | Détails |
|---|---|---|---|---|
| 1 | **Créer la fiche Apidae via l'OT Grenoble Alpes** (commune de Vaulnaveys-le-Haut) et demander l'affichage sur uriage-les-bains.com | ★★★★★ | Faible | Une fiche apparaît sur 4 à 6 sites d'autorité qui *sont* les SERP curistes, avec un lien vers le site et la mention « Uriage-les-Bains ». Contact : info@grenoble-tourisme.com, 04 76 42 41 41 ; BIT Uriage, 04 76 89 10 27. Conditions (gratuité, partenariat) **non vérifiées**. Fournir 8 photos ou plus, le forfait curiste, les distances exactes et l'URL. |
| 2 | **Classement « meublé de tourisme »** (★★ ou ★★★ visables pour 23 m²) | ★★★★ | Moyen | Étoiles sur la fiche OT et sur le site (confiance des seniors), mise en avant dans les filtres OT, et régime fiscal plus favorable (à voir avec votre comptable). Coût de la visite **non vérifié** (≈ 100 à 250 €). Procédure : https://belledonne-chartreuse.com/espace-pro/hebergeurs/classer-son-meuble/ ou organisme accrédité. |
| 3 | **Optimiser les annonces Booking et Airbnb** (et envisager **Abritel/Vrbo**) | ★★★★ | Faible | Titre d'annonce « Le Cocon d'Uriage – studio Uriage-les-Bains, parking, vue Vercors ». **Remplacer « 10 min à pied » par « 5 min des thermes, bus 23 au pied de la résidence »**. Viser 10 avis ou plus rapidement. Ces pages rankent sur « location uriage les bains » et alimentent Google Maps et Hotels (onglet locations de vacances) via les partenaires OTA. Airbnb ne participe historiquement pas à ce programme (**non vérifié en 2026**). |
| 4 | **Partenariat avec le Golf d'Uriage** (golfduriage.com, à 50 m) | ★★★ | Faible | Lien « Où dormir » sur leur site, formule séjour + green-fee, flyers à l'accueil. Lien local très pertinent. |
| 5 | **Supports papier pour les curistes** : cartes ou flyers au BIT d'Uriage, au golf, chez les commerçants (pharmacie, boulangerie), dans le studio pour les retours | ★★★ | Faible | Imprimer **LeCoconDUriage.fr** et un QR code. Les Thermes ne publient pas de liste : passer par l'OT. |
| 6 | **Annonce Leboncoin « Locations de vacances »** | ★★★ | Faible | « location uriage le bon coin » et « location appartement uriage le bon coin » sont suggérés : c'est un canal réel pour les curistes. |
| 7 | **Label Clévacances** | ★★ | Moyen (cotisation, **coût non vérifié**) | Ses pages thématiques rankent sur « location vacances saint martin d'uriage » (4628) et « gîtes à Vaulnaveys-le-Haut » (4649), et le label rassure les seniors. |
| 8 | **Label Accueil Vélo** (s'il existe un local à vélos sécurisé) | ★★ | Moyen | Fiche sur francevelotourisme.com (comme Serenity Suite), cible les cyclistes de la montée de Chamrousse. Critères à vérifier. |
| 9 | Search Console, Bing Webmaster Tools, `sameAs` vers les annonces | ★★ | Très faible | Indexation et cohérence de l'entité. |
| 10 | **Google Business Profile : NE PAS créer** | – | – | Les règles d'éligibilité de Google (vérifiées) citent explicitement les « rental or for-sale properties such as vacation homes » comme non éligibles, et exigent un contact en personne pendant les horaires affichés. Le risque de suspension est réel et la fiche n'est pas nécessaire. Si le propriétaire passe outre, la catégorie serait « Location de vacances » ou « Appartement de vacances » (libellé exact non vérifié). |

**Obligation légale, utile aussi pour la confiance** : afficher le **numéro d'enregistrement** du meublé sur le site (pied de page et `licenseNum`), et la déclaration en mairie de Vaulnaveys-le-Haut. L'enregistrement national a été généralisé par la loi Le Meur (2024) et le règlement européen sur la location courte durée (applicable depuis mai 2026). **Modalités locales à vérifier auprès de la mairie.**

---

## 6. Non vérifié, ou à confirmer par le propriétaire
- Volumes de recherche : aucun chiffre, seulement des signaux d'autocomplétion.
- Ordre exact des résultats sur google.fr (WebSearch interroge depuis les États-Unis).
- Conditions et coût de la fiche Apidae (OT Grenoble Alpes et Uriage), du classement et de Clévacances.
- ~~Temps de marche et bus~~ : **vérifié** par l'étude locale du coordinateur (OSRM piéton + GTFS M réso). 1,8–1,9 km soit ≈ 24–25 min à pied ; bus 23, arrêt « Les Alberges » à 40–70 m, ≈ 10 min porte à porte ; ≈ 5 min en voiture. Mon propre calcul OSRM depuis le point « Golf d'Uriage » donnait 1,6 km et 21 min, ce qui est cohérent. Reste **non vérifiée** : la navette ou le car d'hiver vers Chamrousse.
- Saison de cure 2027 (≈ du 29/03 au 04/12) : fournie par l'étude du coordinateur, absente de la page « cures » que j'ai consultée.
- Valeur exacte attendue par Google pour `parkingType`, et libellé FR exact de la catégorie GBP.
- Participation d'Airbnb à Google Vacation Rentals en 2026.

## Sources principales
- Google Suggest (données brutes) : (conservées hors du dépôt)
- Google, données structurées VacationRental : https://developers.google.com/search/docs/appearance/structured-data/vacation-rental
- Google, éligibilité Business Profile : https://support.google.com/business/answer/13763036
- Centre thermal d'Uriage : https://centre-thermal.uriage.com/ et https://centre-thermal.uriage.com/thermes/cures
- OT Uriage : https://www.uriage-les-bains.com/hebergements-restauration/hebergements/gites-et-meubles/
- Fiches concurrentes : https://www.grenoble-tourisme.com/en/where-to-sleep/all-accommodations/detail/appartement-jungle-l-europe-ndeg2927-4689920 · https://www.alpes-isere.com/?p=20935 · https://sites.google.com/view/studio-vieux-tilleul/english
- Wikipédia, Uriage-les-Bains : https://fr.wikipedia.org/wiki/Uriage-les-Bains
- Prix : catalogue OVHcloud (`eu.api.ovh.com/1.0/order/catalog/public/domain?ovhSubsidiary=FR`), https://www.infomaniak.com/fr/domaines/tarifs/fr et /com, https://www.gandi.net/fr/domain/tld/fr et /com, https://cfdomainpricing.com/, https://vercel.com/docs/domains/supported-domains, recherche vercel.com/domains
- Distances : OSRM (routing.openstreetmap.de) et Nominatim, depuis le point public « Golf d'Uriage »
