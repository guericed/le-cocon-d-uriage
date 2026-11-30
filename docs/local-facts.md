# Le Cocon d'Uriage : faits locaux vérifiés

Recherche du 30/11/2026. Point de départ des calculs : GPS 45.1314071, 5.8195689 (Avenue du Golf, 38410 Vaulnaveys-le-Haut).

Format de chaque ligne : **fait** — valeur — source — confiance (haute / moyenne / basse).

## Méthode et limites

- Les temps de trajet en voiture viennent d'OSRM (`router.project-osrm.org`, profil driving). Ils supposent une **circulation fluide, sans bouchons ni neige**. Sur la D111 de montagne ou sur la Rocade Sud aux heures de pointe, le temps réel peut être plus long. Comptez une marge de +20 à +50 %.
- Les temps à pied viennent du profil foot de `routing.openstreetmap.de` (environ 4,5 à 5 km/h, sans tenir compte du dénivelé). Le temps à vélo vient du profil bike du même service.
- Le géocodage vient de Nominatim / OpenStreetMap, et les commerces et arrêts d'OSM via Overpass.
- Les horaires de bus viennent du **GTFS officiel du réseau M réso / Mobilités M**, publié sur transport.data.gouv.fr le 29/11/2026 et valable du 24/11/2026 au 31/12/2026 : https://transport.data.gouv.fr/datasets/5af03701b595081c1880a8a4 (ressource https://www.data.gouv.fr/api/1/datasets/r/b6ec7ba4-09bc-46df-b9a1-79a2c2668cf2).
- Gabarit des URL de routage : `https://router.project-osrm.org/route/v1/driving/5.8195689,45.1314071;LNG,LAT?overview=false` et `https://routing.openstreetmap.de/routed-foot/route/v1/foot/5.8195689,45.1314071;LNG,LAT?overview=false`.

---

## 0. Localisation du logement

- **Adresse reconnue par OSM** — « 39, Avenue du Golf, hameau Belmont, 38410 Vaulnaveys-le-Haut » (point d'adresse OSM le plus proche du GPS) — https://nominatim.openstreetmap.org/reverse?format=json&lat=45.1314071&lon=5.8195689&zoom=18 — haute
- **L'Avenue du Golf est la D111, la route de Chamrousse** — l'itinéraire OSRM vers Chamrousse emprunte « Avenue du Golf (D 111) » puis « Route de Prémol (D 111) » sur environ 16 km — OSRM, route avec steps=true — haute
- **Lieu-dit du golf et de l'arrêt de bus** — « Les Alberges » (adresse du golf : Les Alberges, 38410 Vaulnaveys-le-Haut) — https://alpes-isere.com/?p=28674 — haute

## 1. Thermes d'Uriage (Centre Thermal Thérapeutique d'Uriage)

### Coordonnées
- **Adresse** — 60 place Déesse Hygie, BP 08, 38410 Uriage-les-Bains (commune de Saint-Martin-d'Uriage) — https://centre-thermal.uriage.com/contact — haute
- **Téléphone et e-mail** — 04 76 89 10 17 / thermes@uriage.com — https://centre-thermal.uriage.com/contact — haute
- **Horaires d'accueil en saison (2026 et 2027)** — lundi 7h-16h, du mardi au vendredi 8h-16h, samedi 8h-13h — https://www.alpes-isere.com/?p=41171 (fiche mise à jour le 30/09/2026) — moyenne
- **Horaires d'accueil hors saison** — du 06/12/2026 au 28/03/2027, du lundi au vendredi 9h-16h — https://www.alpes-isere.com/?p=41171 — moyenne

### Orientations de cure conventionnée
- **Orientations affichées sur le site officiel** — Dermatologie (psoriasis, eczéma, rosacée…), ORL / Voies respiratoires (asthme, rhinites allergiques, bronchites…), Rhumatologie (arthroses, rhumatismes, douleurs articulaires…), Affections des Muqueuses Buccales (AMB : gencives, aphtes, chéilites…) — https://centre-thermal.uriage.com/thermes/cures — haute
- **Orientations proposées sur le bulletin de réservation 2026** — Rhumatologie, Dermatologie, Voies respiratoires (l'AMB n'y figure pas en case à cocher) — https://centre-thermal.uriage.com/system/media-cache/64ffa43d71f/feuilleresacure2026.pdf — haute
- **Double orientation** — possible : le bulletin 2026 prévoit une « 1re orientation » et une « 2e orientation » — même PDF 2026 — haute
- **Post-cancer** — étude « FIBROTHERME » (post-cancer et radiothérapie) et mini-cure « RE-SOURCE post cancer » — https://centre-thermal.uriage.com/thermes/cures et https://centre-thermal.uriage.com/thermes/mini-cures — haute
- **Rhumatologie dans la marque** — ne PAS écrire « Uriage = dermatologie seulement » : la rhumatologie et l'ORL sont bien conventionnées — sources ci-dessus — haute

### Durée de cure
- **Cure conventionnée** — 18 jours de soins. L'Assurance Maladie écrit : « La durée d'une cure thermale est fixée à 18 jours de traitements effectifs ». En pratique le séjour dure 3 semaines, soit 21 nuits, la durée locative type — https://www.ameli.fr/assure/remboursements/rembourse/cure-thermale + https://centre-thermal.uriage.com/thermes/cures (« 18 jours ») — haute pour les 18 jours ; moyenne pour les « 3 semaines », qui sont un usage et non un texte officiel

### Saison et dates
- **Saison 2026** — du 30 mars au 5 décembre 2026 (« RÉSERVATION 2026 DU 30 MARS AU 5 DÉCEMBRE ») — PDF bulletin 2026 (lien ci-dessus) — haute
- **Dates de début obligatoires 2026** — 30 mars, 20 avril, 11 mai, 1er juin, 22 juin, 13 juillet, 3 août, 24 août, 14 septembre, 5 octobre, 26 octobre, 16 novembre (un lundi toutes les 3 semaines) — PDF bulletin 2026 — haute pour les dates. Elles semblent s'appliquer à la Rhumatologie et aux Voies respiratoires, la Dermatologie étant en « date de début libre », mais ce rattachement est déduit de la mise en page du PDF — moyenne
- **Horaires de soins 2026** — « Date de début libre » : soins de 7h30 à 13h00 ; autre bloc : soins de 7h à 13h30 — PDF bulletin 2026 — moyenne (rattachement des blocs aux orientations incertain)
- **Saison 2027 (dernière publiée)** — du 29/03/2027 au 04/12/2027 (période « en saison » de l'accueil) — https://www.alpes-isere.com/?p=41171 (base Apidae, mise à jour 30/09/2026) — moyenne. Aucun bulletin 2027 n'était encore en ligne sur le site officiel au 30/11/2026.
- **Dates de début obligatoires 2027** — NON PUBLIÉES. Si le rythme de 3 semaines est repris depuis le lundi 29/03/2027, on obtiendrait 29/03, 19/04, 10/05, 31/05, 21/06, 12/07, 02/08, 23/08, 13/09, 04/10, 25/10, 15/11. **C'est une extrapolation, à ne pas publier** — aucune source — basse
- **Navette « Inter Cure »** — la SARL Perraud « arrête son activité » ; les thermes renvoient vers « La ligne 23 de la SEMITAG » (le réseau s'appelle aujourd'hui M réso) — PDF bulletin 2026 — haute. **Argument fort** pour un logement situé sur la ligne 23.

### Mini-cures et spa
- **Mini-cures** — 6 jours : Dermatologie 200 €, Rhumatologie de la main 200 €, ORL / Voies respiratoires 200 €, AMB 100 €, RE-SOURCE post cancer 285 €, Ateliers bien-être « Eauxyzen » 95 € (tarifs affichés, la page évoque encore la plaquette 2025) — https://centre-thermal.uriage.com/thermes/mini-cures — moyenne (tarifs possiblement non actualisés)
- **Durée et prise en charge des mini-cures** — « minis-cures (6 à 12 jours) », non prises en charge par la Sécurité sociale, consultation médicale requise — https://www.alpes-isere.com/?p=41171 — moyenne
- **Ateliers 6 jours (éducation thérapeutique)** — proposés — https://centre-thermal.uriage.com/etablissement-thermal — haute
- **Spa Thermal** — « Ouvert toute l'année », pour les curistes et la clientèle extérieure : soins à la carte à l'eau thermale, visage, corps, mains et pieds, épilation, forfaits, bons cadeaux — https://centre-thermal.uriage.com/spa — haute
- **Équipements du spa** — « Espace Spa thermal », piscine thermale, hammam — https://www.alpes-isere.com/?p=41171 — moyenne (non repris sur la page spa officielle)
- **Brochure des soins et tarifs du spa** — https://centre-thermal.uriage.com/documents/brochure-spa.pdf — haute (existence du document)

### Hébergement des curistes
- **Liste d'hébergements publiée par les thermes ?** — NON. Les thermes renvoient vers l'Office de tourisme : « hôtels, appartements meublés, gîtes ou encore chambres d'hôtes… www.uriage-les-bains.com, 04 76 89 10 27 » et conseillent de réserver dès que les dates de cure sont connues — https://centre-thermal.uriage.com/thermes/preparer-sa-cure/avant-la-cure — haute
- **Question posée aux curistes à la réservation** — « Où logez-vous : Meublé / Camping / Hôtel / Domicile / Amis / Autre » et « Allez-vous prendre les transports en commun ? » — PDF bulletin 2026 — haute
- **Liste tenue par l'Office de tourisme** — rubrique « Gîtes et meublés », qui couvre Saint-Martin-d'Uriage ET Vaulnaveys-le-Haut et est présentée comme « appréciée des curistes » — https://www.uriage-les-bains.com/hebergements-restauration/hebergements/ — haute
- **Office de tourisme d'Uriage** — 5 avenue des Thermes, 38410 Saint-Martin-d'Uriage ; 04 76 89 10 27 ; animation.uriage@belledonne-chartreuse.com ; il fait partie du réseau de l'Office de tourisme Belledonne Chartreuse — https://www.uriage-les-bains.com/infos-pratiques-acces/nous-contacter/ — haute
- **Comment un hébergeur se fait référencer** — aucune procédure ni aucun tarif publiés en ligne. L'« Espace pro » renvoie à la rubrique Hébergeurs de Belledonne Chartreuse (classement meublé de tourisme, taxe de séjour…). Les fiches des meublés d'Uriage sont diffusées via Apidae (alpes-isere.com, grenoble-tourisme.com). **À faire : contacter l'OT au 04 76 89 10 27 ou à l'adresse e-mail ci-dessus** — https://belledonne-chartreuse.com/espace-pro/hebergeurs/ — moyenne. Point à vérifier : la taxe de séjour mentionnée sur cette page est celle du Grésivaudan, alors que Vaulnaveys-le-Haut et Saint-Martin-d'Uriage font partie de Grenoble-Alpes Métropole.

### Trajets logement ↔ thermes
- **À pied** — 1,8 à 1,9 km, **environ 24-25 min** — OSRM foot (coordonnées des thermes : 45.14259, 5.830736) — haute pour la distance, moyenne pour le temps (dépend du marcheur)
- **À vélo** — 1,8 km, environ 8 min — routing.openstreetmap.de, profil bike — moyenne
- **En voiture** — 1,8 km, environ 4 min — OSRM driving — haute
- **En bus (ligne 23)** — Les Alberges → Uriage Gare en 5 min, puis environ 230 m / 3 min à pied jusqu'aux thermes, soit **environ 8-10 min porte à porte, attente non comprise** — GTFS M réso + OSRM foot — haute
- **Premier bus vers Uriage en semaine** — 06h09 depuis Les Alberges (puis 06h39, 07h09, 07h24…), compatible avec des soins qui commencent à 7h — GTFS M réso — haute

### La marque Uriage
- **Laboratoires Dermatologiques d'Uriage** — créés en 1992 (« Since 1992 »), eau thermale « isotonique », 11 g/L de minéraux ; établissement thermal lancé en 1823 par la marquise de Gautheron ; reconnaissance par l'Académie de médecine en 1877 ; thermes et spa rénovés en 2017 ; présence dans plus de 70 pays — https://uriage.com/AA/en/the-uriage-world — haute (source de la marque)

---

## 2. Chamrousse

> ⚠️ Correction de nomenclature : le brief inverse les secteurs. Selon le site officiel, **Chamrousse 1650 = Recoin** et **Chamrousse 1750 = Roche-Béranger** (1700 = Bachat-Bouloud, ex-Arselle ; 1600 = Plateau de l'Arselle, domaine nordique) — https://www.chamrousse.com/domaine-ski-alpin-1.html — haute

### Trajets depuis le logement (D111 par Prémol)
- **Chamrousse 1650 Recoin** — 19,4 km, **environ 22 min** (circulation fluide, route sèche) — OSRM — moyenne (route de montagne : prévoir plus en hiver)
- **Chamrousse 1750 Roche-Béranger** — 18,2 km, **environ 20 min** — OSRM — moyenne
- **Plateau de l'Arselle (domaine nordique, 1600)** — 17,2 km, environ 21 min — OSRM — moyenne
- **Référence de l'OT** — « 0h40 » depuis Grenoble en voiture ; en bus, environ 30 min depuis Uriage et 1h depuis Grenoble — https://www.chamrousse.com/acces-transports.html — haute

### Saison d'hiver 2026-2027
- **Préouverture** — week-end des 28 et 29 novembre 2026 — https://www.chamrousse.com/ouverture-piste-remontee-alpin-nordique.html — haute
- **Ski alpin** — ouverture en continu du samedi 5 décembre 2026 au 11 avril 2027 (prévisionnel, selon l'enneigement) — même page — haute
- **Ski nordique** — du 5 décembre 2026 au 29 mars 2027 (prévisionnel) — même page + https://en.chamrousse.com/nordic-area.html — haute

### Domaine skiable
- **Domaine alpin** — « plus de 90 km de pistes dont 45 pistes et 14 remontées mécaniques » ; 3 secteurs : 1650 Recoin (plutôt rouges, skieurs confirmés), 1700 Bachat-Bouloud (vertes, débutants), 1750 Roche-Béranger (plutôt bleues) — https://www.chamrousse.com/domaine-ski-alpin-1.html — haute
- **Altitude** — environ 1 400-1 450 m à 2 250 m (sources tierces non officielles : Wikipedia 1 400-2 250 m ; ANMSM 1 450-2 250 m) — https://www.anmsm.fr/en/station/chamrousse — moyenne
- **Croix de Chamrousse** — sommet à 2 253 m (point de vue) — OSM / altituderando (« Croix de Chamrousse (2253m) ») https://www.altituderando.com/Croix-de-Chamrousse-2253m-par-le-lac-Achard-et-les-lacs-Robert — moyenne
- **Domaine nordique (Plateau de l'Arselle, « Chamrousse 1600 »)** — 9 pistes de fond (classique et skating), 7 itinéraires raquettes et piétons, « 17 km » de sentiers balisés, 1 itinéraire de ski de randonnée vers la Croix ; ouvert de 9h à 16h30 — https://en.chamrousse.com/nordic-area.html — haute
- **Autres activités d'hiver** — snowpark « Sunset Park », ski nocturne / ski au coucher du soleil — https://www.chamrousse.com/domaine-ski-alpin-chamrousse.html — haute

### Été
- **Télécabine de la Croix (été 2026)** — week-ends de juin, puis tous les jours du 04/07 au 30/08/2026 ; fermée en septembre 2026 ; donne accès à la tyrolienne, à la passerelle himalayenne, à la randonnée, à la via ferrata et au VTT — https://www.chamrousse.com/activite-loisir-chamrousse-ete.html — haute
- **Télésiège de la Bérangère (VTT et randonnée)** — tous les jours du 4 juillet au 30 août 2026, plus les week-ends de septembre — même page — haute
- **Autres activités d'été** — bike park, tyrolienne, luge d'été, kart, via ferrata, lacs / nautisme — même page — haute
- **Lacs Robert** — Chamrousse 1650 → Lacs Robert : 410 m D+ par la Brèche Sud, 440 m par la Brèche Nord ; boucle des lacs : 250 m D+ — https://www.alpes-isere.com/patrimoine-naturel/lacs-robert (chiffres cités via la recherche) — moyenne
- **Lac Achard** — randonnée combinable avec les Lacs Robert — https://www.visorando.com/randonnee-les-lacs-robert/ — moyenne

### Faits notables
- **JO d'hiver de Grenoble 1968** — toutes les épreuves de ski alpin se sont déroulées à Chamrousse du 9 au 17 février 1968. Jean-Claude Killy a remporté le triplé (descente, géant, slalom) ; Marielle Goitschel l'or en slalom ; Nancy Greene le géant ; Olga Pall la descente dames — https://en.wikipedia.org/wiki/Alpine_skiing_at_the_1968_Winter_Olympics — haute
- **Tour de France 2014** — 13e étape Saint-Étienne → Chamrousse, gagnée en solitaire par Vincenzo Nibali, maillot jaune — https://www.cyclingnews.com/races/tour-de-france-2014/stage-13/results — haute
- **Tour de France 2001** — arrivée à Chamrousse (contre-la-montre selon la source) gagnée par Lance Armstrong, dont les résultats ont depuis été annulés pour dopage. À éviter en marketing — https://www.24matins.fr/tour-france-2014-presentation-13e-etape-saint-etienne-chamrousse-114436 — moyenne

---

## 3. Uriage-les-Bains et alentours (trajets depuis le logement)

- **Golf d'Uriage** — 9 trous, par 32 (la fiche indique aussi « Par 64 », sans doute pour 2 tours), 2 002 m, slope 108, créé en 1921 ; practice d'environ 20 postes dont 7 couverts ; restaurant et bar ; ouvert tous les jours de 8h à 20h toute l'année 2026 (fermé les jours fériés) ; 09 62 50 47 89 ; golfduriage.com — https://alpes-isere.com/?p=28674 — haute
- **Golf, distance** — club-house à environ 200 m, **3 min à pied** — OSRM foot — haute
- **Club-house du golf** — dans l'ancien « château des Alberges » ; restaurant « Le 2002 » — https://www.golfpass.com/travel-advisor/courses/24641-uriage-golf-club — moyenne
- **Parc thermal d'Uriage** — 200 hectares, aménagé sous Napoléon III (1852-1870), environ 2 km de promenade entre les thermes et les hôtels, kiosque à musique, pins de l'Himalaya bicentenaires, aire de jeux ; accès libre toute l'année — https://www.alpes-isere.com/patrimoine-culturel/parc-thermal-duriage-les-bains (mise à jour du 27/11/2026) — haute
- **Casino** — c'est le **Casino JOA d'Uriage** (Palais de la Source), et non un casino Partouche ; 142 machines à sous, roulette anglaise, blackjack, poker ; ouvert toute l'année du dimanche au jeudi 10h-2h, vendredi et samedi 10h-4h ; restaurant en accès libre ; réservé aux majeurs — https://www.alpes-isere.com/?p=41175 (mise à jour du 28/08/2026) — haute
- **Casino, distance** — 1,8 km, 4 min en voiture, environ 24 min à pied — OSRM — haute
- **Château d'Uriage** — château fort des Alleman (première mention en 1085), protégé au titre des Monuments historiques (classement en 1990) ; a accueilli l'École des cadres d'Uriage de 1940 à 1942 ; **copropriété privée, non visitable** sauf aux Journées du patrimoine en septembre — https://fr.wikipedia.org/wiki/Ch%C3%A2teau_d%27Uriage — moyenne (Wikipedia)
- **Château d'Uriage, distance** — 2,6 km, 5 min en voiture, environ 35 min à pied — OSRM — haute
- **Maison Aribert (chef Christophe Aribert)** — **2 étoiles MICHELIN** (guide 2026) ; 280 allée du Jeune-Bayard ; prix €€€€ — https://guide.michelin.com/fr/fr/auvergne-rhone-alpes/uriage-les-bains/restaurant/maison-aribert — haute
- **Maison Aribert, étoile verte** — mentionnée par des sources tierces, absente de la page MICHELIN FR consultée — https://mapstr.com/place/11I6iSr5jHg/... — basse (ne pas l'afficher)
- **Maison Aribert, Gault&Millau** — 17/20 ; autres adresses sur place : Café A et le Comptoir (ouvert en juin 2026) — https://fr.gaultmillau.com/restaurant/maison-aribert + recherche alpes-isere — moyenne
- **Maison Aribert, distance** — 2,0 km, 4 min en voiture, environ 24 min à pied — OSRM — haute
- **Marchés** — **Uriage, lundi matin** (près du parc thermal) ; **Saint-Martin-d'Uriage village, mercredi et dimanche matin** (allée de l'Église) ; **Vaulnaveys-le-Haut, vendredi de 16h à 20h** (Bourg) — https://www.uriage-les-bains.com/evenements-culture/marches-fetes-locales/ + https://alpes-isere.com/en/sit/marche-de-saint-martin-duriage-5177344 (mercredi et dimanche, mise à jour du 27/03/2026) — haute pour Saint-Martin, moyenne pour Uriage et Vaulnaveys (source OT seule)
- **Marché fermier** — premier dimanche du mois, d'avril à décembre (brochure OT 2023) — https://chamrousse.com/medias/documents/Fermes/OTTU_Pat23_Fermes_OK.pdf — basse (brochure ancienne)
- **Piscine de Saint-Martin-d'Uriage** — piscine municipale **de plein air, ouverte l'été uniquement**, Route du Bouloud, près du centre culturel du Belvédère ; plongeoir, pataugeoire, solarium, snack. Horaires et tarifs 2026 non trouvés en source officielle — https://www.guide-piscine.fr/isere/piscine-a-saint-martin-d-uriage-1967_P — moyenne pour l'existence et la saisonnalité, basse pour les horaires et tarifs
- **Piscine, distance** — 3,7 km, 6 min en voiture, environ 47 min à pied — OSRM — haute
- **Cascade de l'Oursière** — départ habituel du parking de **La Gafe** (environ 1 100 m d'altitude, sur la D111 au-dessus des Seiglières) : 6,6 km aller-retour, environ 1h30, 540 m D+, sentier raide et glissant, déconseillé par temps humide — https://en.chamrousse.com/route/pedestrian/la-gafe-oursiere-waterfall.html — haute
- **Cascade, accès fermé** — ⚠️ les fiches officielles sont titrées « **ACCÈS FERMÉ / FERMÉ par arrêté municipal** » (mises à jour Oct.-Nov. 2026). La recherche cite l'arrêté n°123/2023 du 25/08/2023 de Saint-Martin-d'Uriage (éboulement sur le chemin d'accès, forêt des Seiglières, durée indéterminée) — https://www.alpes-isere.com/sit/acces-ferme-par-arrete-municipal-cascade-de-loursiere-214493/ + https://www.alpes-isere.com/en/sit/closed-by-municipal-order-la-gafe-cascade-parking-lot-cascade-and-oursiere-plateau-5276035/ — moyenne-haute pour la fermeture (le texte de l'arrêté lui-même n'a pas pu être ouvert : PDF en 404)
- **Cascade, trajet** — parking de La Gafe à 11,1 km, environ 14 min en voiture ; parking des Seiglières à 10,0 km, environ 13 min (+1,6 km et 30 min de marche par trajet) — OSRM — moyenne
- **Randonnées en Belledonne** — Lacs Robert, Lac Achard, Croix de Chamrousse (2 253 m), plateau de l'Arselle, toutes au départ de Chamrousse (voir section 2) — sources section 2 — moyenne
- **Domaine de Vizille (musée de la Révolution française)** — château dans un parc de 100 ha ; **entrée libre** au musée et au parc pour les individuels. Le musée, fermé pour travaux, **rouvre le lundi 14 décembre 2026** ; du 14/12/2026 au 31/03/2027 : 10h-12h30 et 13h30-17h, fermé le mardi, le 25/12 et le 1/01 — https://www.alpes-isere.com/?p=155967 (mise à jour du 23/11/2026) — haute
- **Vizille, distance** — 8,2 km, environ 12 min en voiture (également terminus de la ligne 23 « Vizille Le Péage ») — OSRM + GTFS — haute
- **Lac de Laffrey (Grand lac)** — 16,7 km, environ 21 min en voiture — OSRM — haute
- **Lac de Laffrey, baignade** — plage nord : baignade autorisée **non surveillée** d'après les fiches officielles, parking payant, pédalos et base nautique ; plage de la Bergogne au sud, gratuite — https://auvergnerhonealpes-tourisme.com/?p=274195 + https://www.alpes-isere.com/patrimoine-naturel/plage-de-la-bergogne-lac-de-laffrey — moyenne (une source tierce parle d'une surveillance estivale)

---

## 4. Accès et transports

### Temps en voiture et à pied (OSRM, sans trafic)
- **Grenoble centre (place Victor-Hugo)** — 14,1 km, environ 21 min — OSRM — haute pour la distance ; moyenne pour le temps (Rocade Sud chargée aux heures de pointe)
- **Gare SNCF de Grenoble** — 17,3 km, environ 24 min — OSRM — moyenne
- **Gare de Gières / Grenoble Universités** — 8,7 km, environ 17 min — OSRM — moyenne
- **CHU Grenoble Alpes (site Nord, La Tronche)** — 15,5 km, environ 22 min, par la D524 (Gières), la N87 Rocade Sud puis l'A41 — OSRM — moyenne
- **Alpexpo** — 11,7 km, environ 17 min — OSRM — moyenne
- **Aéroport Grenoble-Alpes-Isère (Saint-Étienne-de-Saint-Geoirs)** — 60,8 km, environ 51 min — OSRM — moyenne
- **Aéroport Lyon Saint-Exupéry** — 107 km, environ 1h22 — OSRM — moyenne
- **Aéroport de Genève** — 156 km, environ 2h05 — OSRM — moyenne
- **Mairie de Vaulnaveys-le-Haut** — 1,7 km, environ 3 min en voiture ou 23 min à pied — OSRM — haute
- **Mairie de Saint-Martin-d'Uriage** — 3,8 km, environ 6 min — OSRM — haute
- **Aéroport de Grenoble, saisonnalité** — environ 90 % du trafic en hiver (décembre-mars), surtout des vols vers le Royaume-Uni. Hiver 2026-27 : easyJet Londres-Gatwick du 04/12/2026 au 17/04/2027, Ryanair Londres-Stansted du 12/12/2026 au 27/03/2027 — https://www.aeroports-voyages.fr/fr/aeroport/grenoble-alpes-isere/GNB/programme-des-vols + https://www.air-journal.fr/?p=270609 — moyenne

### Bus ligne 23 (réseau M réso / Mobilités M, ex-TAG / SEMITAG)
- **La ligne existe-t-elle toujours ?** — OUI. « 23 — Vizille Le Péage / Saint-Martin-d'Hères Université – Bibliothèques », réseau M Réso (catégorie « Proximo »). Exploitant d'après OSM : Keolis Portes des Alpes — GTFS officiel (routes.txt, 29/11/2026) ; OSM relation 3936221 — haute
- **Arrêt le plus proche** — « **Vaulnaveys-le-Haut, Les Alberges** » (code ALBE), deux quais à **environ 36 m et 69 m** du point GPS (wording possible : « arrêt au pied du logement ») — GTFS stops.txt + Overpass/OSM — haute
- **Itinéraire** — Le Péage (Vizille) → Vizille Lycée → Place du Château → … → Vaulnaveys-le-Haut le Village → École Jules Bruant → Les Guichards → **Les Alberges** → La Tuilerie → Route de Saint-Martin → **Uriage Gare** → … → Le Maupas → … → **Gières Gare – Chamandier / Gières Gare – Université** → … → **Université – Bibliothèques** — https://transitapp.com/en/region/grenoble/m-r%C3%A9so/bus-23 + GTFS — haute
- **Temps de parcours depuis Les Alberges** — Uriage Gare +5 min ; Le Maupas +8 ; Gières Gare – Université +16 ; Université – Bibliothèques +22 — GTFS (stop_times, mardi 01/12/2026) — haute
- **Fréquence en semaine** — 40 départs vers Université, de 06h09 à 21h17 (tous les 15 min aux heures de pointe, toutes les 30 min en journée) ; 39 départs vers Vizille, de 06h56 à 22h27 — GTFS, mardi 01/12/2026 — haute pour décembre 2026, moyenne au-delà (le GTFS ne couvre que jusqu'au 31/12/2026)
- **Fréquence le week-end** — samedi : 16 départs par sens (06h27-21h27 / 07h27-22h27) ; dimanche : 13 départs par sens (07h27-19h27 / 08h27-20h27), environ toutes les heures — GTFS, 05 et 06/12/2026 — haute pour décembre 2026
- **Correspondance tram B à Université – Bibliothèques** — La Tronche Hôpital Michallon (CHU) +7/8 min ; Notre-Dame – Musée +12/13 ; Victor Hugo +17/18 ; Gares +21/22 — GTFS — haute
- **CHU en transports en commun** — ligne 23 (22 min) + tram B (environ 8 min) + correspondance, soit **environ 35-45 min** — calcul à partir du GTFS — moyenne (dépend de la correspondance)
- **Gare de Grenoble en transports en commun** — ligne 23 + tram B, environ 45-55 min — calcul GTFS — moyenne
- **Gare de Gières / Grenoble Universités** — 16 min directement par la ligne 23 — GTFS — haute
- **Autres lignes passant aux Alberges** — lignes scolaires 182, 282, 287, 403 et 187 (Chamrousse → Vizille, scolaire, 1 passage) : inutiles pour des vacanciers — GTFS — haute
- **Travaux 2026** — la ligne 23 a été déviée entre Place du Château et Les Alberges du 07/04 au 17-18/04/2026 (travaux à Vaulnaveys-le-Haut). Perturbation terminée — itinisere.fr (résultat de recherche ; la page est depuis en 404) — basse

### Accès à Chamrousse en transports en commun
- **Ligne N93 « Destinations Neige »** (M réso ; fusion des anciennes T87 / Car Région, Skibus et Transaltitude) — Grenoble Gare routière / Gières Gare Universités → Saint-Martin-d'Hères → Saint-Martin-d'Uriage → Uriage → Chamrousse (1650 Recoin, 1750 Roche-Béranger, 1600 Arselle) — https://www.chamrousse.com/bus-hiver.html + https://en.chamrousse.com/bus-n93-grenoble-chamrousse-merger-of-former-t87-and-transaltitude.html — haute
- **N93, dates d'hiver 2026-27** — horaires d'hiver du 19/12/2026 au 11/04/2027 — https://www.chamrousse.com/bus-hiver.html — moyenne
- **N93, tarifs** — depuis Grenoble : 10,20 € l'aller, 12,30 € l'aller-retour dans la journée, 18,40 € l'aller-retour sur des jours différents ; depuis Uriage : 5,10 € l'aller, 6,10 € l'aller-retour. Offre « Skibus » transport + forfait journée alpin : 42 € (36 € le mercredi et le jeudi hors vacances) — même page — moyenne (millésime des tarifs pas toujours clair : 2025-26 ou 2026-27)
- **N93, arrêt à Uriage** — l'arrêt exact n'est pas précisé (probablement Uriage Gare / Office de tourisme). Le logement ne se trouve PAS sur la N93, qui monte par Saint-Martin-d'Uriage et les Seiglières : il faut prendre la ligne 23 jusqu'à Uriage Gare puis faire la correspondance — mêmes pages — moyenne
- **Flexo 57 (transport à la demande, ex-TAD TouGo G701)** — Uriage Gare (Office de tourisme) → Chamrousse 1650 / 1750 via Saint-Martin-d'Uriage, Casserousse, Les Seiglières, La Grivolée ; du lundi au vendredi en journée, sur réservation ; 1 € ; **skis, vélos et gros bagages interdits** — https://www.chamrousse.com/bus-hiver.html — moyenne
- **Navette gratuite en station** — relie 1750, 1700, 1650 et 1600 en hiver — même page — haute

---

## 5. Événements récurrents (accroches saisonnières)

- **Festival « Uriage en Voix »** — parc d'Uriage, gratuit, chanson française, musiques du monde, jazz, DJ ; **premier week-end de septembre** (édition 2026 : 5 et 6 septembre) — https://www.festivalenfrance.com/festival/festival-uriage-en-voix — moyenne
- **Journées du patrimoine** — ouverture exceptionnelle du château d'Uriage, en septembre — https://fr.wikipedia.org/wiki/Ch%C3%A2teau_d%27Uriage — moyenne
- **Marchés de Noël** — Saint-Martin-d'Uriage et Vaulnaveys-le-Haut, en décembre (dates exactes non relevées) — https://www.uriage-les-bains.com/tout-lagenda/ — moyenne
- **Ultra-trail UT4M (Ultra Tour des 4 Massifs, Grenoble, avec un passage à Chamrousse)** — 2026 : 16-19 juillet ; **2027 : 15-18 juillet** (« Ut4M by KIPRUN »), inscriptions vers la mi-décembre 2026 — https://pacing-trail.fr/?p=11665 + https://www.grenoble-tourisme.com/en/catalog/detail/ut4m-ultra-tour-des-4-massifs-661008 — moyenne
- **L'Échappée Belle (ultra-trail de Belledonne, passage à Chamrousse)** — fin août (édition 2026 : 20-23 août) — https://www.grenoble-tourisme.com/en/catalog/detail/echappee-belle-passage-a-chamrousse-661477/ — moyenne
- **Trails des Lacs de Chamrousse-Belledonne (TLCB)** — fin septembre (12e édition le 27/09/2026) — https://www.grenoble-tourisme.com/en/catalog/detail/trails-des-lacs-de-chamrousse-belledonne-tlcb-320602/ — moyenne
- **Cabaret Frappé (Grenoble, Jardin de Ville)** — mi-juillet, 5 soirées (2026 : 15-19 juillet) — https://www.grenoble.fr/uploads/Presse/pse_fichier/2d/2258_393_DP-Cabaret-Frappe-2026.pdf — moyenne
- **Rencontres Ciné Montagne (Grenoble)** — automne (2026 : 13-17 octobre, Palais des Sports, d'après la recherche) — https://www.festivalenfrance.com/festival/rencontres-cine-montagne — basse
- **Tour de France** — 2026 : étape 18 Voiron → Orcières-Merlette le 23/07/2026, passée par l'ouest de Grenoble (Sassenage, Seyssins, Vif) et non par Uriage ; 2027 (départ d'Édimbourg le 2 juillet) : aucune étape à Chamrousse ou Uriage trouvée — https://www.grenoble-tourisme.com/en/discover/whats/tour-de-france-grenoble-alpes/ + https://www.parismatch.be/actualites/sport/2026/10/22/un-tour-de-france-pour-remco-evenepoel-le-parcours-de-ledition-2027-a-ete-devoile-IJB6VAFOLBGTXIADCP4576GJQ4/ — moyenne. **Ne pas promettre de passage du Tour en 2027.**
- **Saison des curistes** — de fin mars au début décembre (en 2027 : du 29/03 au 04/12), soit le cœur de la demande en séjours de 3 semaines — voir section 1 — moyenne-haute
- **Saison de ski** — du début décembre à mi-avril (en 2026-27 : du 05/12/2026 au 11/04/2027) — voir section 2 — haute
- **Événements golf** — aucune compétition récurrente publique trouvée — — basse

---

## 6. Repères qu'un voyageur reconnaîtra autour de l'Avenue du Golf

- **Arrêt de bus « Les Alberges »** (ligne 23), à environ 40-70 m — GTFS + OSM — haute
- **Golf d'Uriage / club-house**, à environ 200 m — OSM + OSRM — haute
- **Autres arrêts proches** — Saint-Georges d'Uriage (environ 470 m à vol d'oiseau), Les Guichards (environ 475 m), Les Roux (environ 590 m), **La Tuilerie** (environ 650 m) — Overpass/OSM — haute
- **Boulangerie la plus proche** — « Les 3 Elles » au lieu-dit La Tuilerie, à environ 0,9 km, **12 min à pied** (une seconde boutique est au centre d'Uriage) — OSM + OSRM foot — moyenne (données OSM, à vérifier sur place)
- **Supérette** — Carrefour City Uriage, à environ 1,5 km, 20 min à pied ou 3 min en voiture ; Petit Casino Uriage, environ 20 min à pied — OSM + OSRM — moyenne
- **Commerces au centre d'Uriage** — boulangeries, boucherie, épiceries fines, chocolatier, Pharmacie Cocolomb (environ 1,7 km, 23 min à pied) — OSM + OSRM — moyenne
- **Côté Vaulnaveys-le-Haut** — Vival, boulangerie et Pharmacie des Vaulnaveys (avenue d'Uriage), à environ 1,7 km, 22 min à pied ou 3 min en voiture — OSM + OSRM — moyenne
- **Uriage Gare / Office de tourisme**, 5 avenue des Thermes — 5 min en bus ou environ 21 min à pied — GTFS + OSRM — haute
- **Hameau** — Belmont (Vaulnaveys-le-Haut) — Nominatim — haute

---

## 7. Vérification des affirmations de l'annonce

| Affirmation de l'annonce | Verdict | Détail |
|---|---|---|
| « ~10 min à pied des Thermes et des commerces » | ❌ **INEXACT à pied** | Thermes : 1,8-1,9 km, **24-25 min à pied**. Supérette et pharmacie : 20-23 min. Seule la boulangerie de La Tuilerie est à environ 12 min. « 10 min » n'est vrai **qu'en bus** (5 min + 3 min à pied), à vélo (environ 8 min) ou en voiture (4 min). |
| « ~20 min en voiture de Chamrousse (1650) » | ✅ plausible | 22 min jusqu'au Recoin (1650), 20 min jusqu'à Roche-Béranger (1750), sans trafic. En hiver, compter plutôt 25-35 min. |
| « ~20 min de Grenoble » | ✅ plausible (hors pointe) | 21 min jusqu'au centre, 24 min jusqu'à la gare. Plus aux heures de pointe. |
| « Arrêt de bus au pied de l'immeuble, ligne 23 » | ✅ **EXACT** | Arrêt « Les Alberges », à environ 40-70 m, ligne 23 M réso, toujours en service (GTFS du 29/11/2026). Dire « M réso » plutôt que « TAG / SEMITAG », qui sont des noms obsolètes. |
| « Golf d'Uriage au pied de l'immeuble » | ✅ EXACT | Club-house à environ 200 m (3 min). Golf de 9 trous. |
| « Cascade de l'Oursière à 20 min » | ⚠️ **TROMPEUR** | 14 min de voiture jusqu'au parking de La Gafe, **puis 1h30 aller-retour à pied (540 m D+)**. Surtout, l'**accès est signalé FERMÉ par arrêté municipal** (fiches mises à jour Oct.-Nov. 2026). À retirer ou à formuler avec précaution. |
| « Piscine à Saint-Martin-d'Uriage » | ✅ mais à préciser | Piscine **de plein air, ouverte l'été seulement**, à 6 min en voiture. |
| « Casino » | ✅ EXACT | Casino JOA d'Uriage, 4 min en voiture ou environ 24 min à pied. |
| « Entre Uriage-les-Bains et Vaulnaveys-le-Haut, sur la D111 vers Chamrousse » | ✅ EXACT | L'Avenue du Golf est la D111. |
| Brief interne : « Chamrousse 1650 (Roche-Béranger) / 1750 (Recoin) » | ❌ **INVERSÉ** | Officiellement, 1650 = **Recoin** et 1750 = **Roche-Béranger**. |

## 8. Points restant à confirmer (avant publication)

1. Dates de début de cure 2027 et bulletin de réservation 2027 : téléphoner aux thermes (04 76 89 10 17).
2. Procédure et coût de référencement d'un meublé auprès de l'OT d'Uriage (04 76 89 10 27, animation.uriage@belledonne-chartreuse.com), et régime de taxe de séjour (Grenoble-Alpes Métropole).
3. Statut actuel de l'arrêté de fermeture du chemin de la cascade de l'Oursière (mairie de Saint-Martin-d'Uriage).
4. Horaires et tarifs 2027 de la piscine de Saint-Martin-d'Uriage (mairie).
5. Horaires de la ligne 23 après le 31/12/2026 (GTFS limité à décembre 2026) et arrêt exact de la N93 à Uriage.
6. Temps de trajet réels aux heures de pointe : OSRM ne tient pas compte du trafic, à recouper avec Google Maps ou Waze.
