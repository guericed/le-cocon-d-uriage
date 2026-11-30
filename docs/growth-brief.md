# Brief growth — Le Cocon d'Uriage

Owner du document : growth PM. Il donne le cadre commun à toute l'équipe (SEO, design, copy, engineering, traduction, QA).

## Objectif

Faire de cette landing page la page de location la mieux référencée du secteur Uriage-les-Bains / Saint-Martin-d'Uriage / Vaulnaveys-le-Haut / Chamrousse, et transformer ce trafic en réservations.

## KPIs

| KPI | Cible | Outil |
|---|---|---|
| Clics sortants vers Booking / Airbnb (intention de réservation) | Mesurés par canal et par langue dès le lancement | Analytics sans cookie (Umami ou Plausible) |
| Positions Google sur les requêtes cœur | Top 3 sous 6 mois sur « gîte / location / studio Uriage », « location cure thermale Uriage » | Google Search Console |
| Clics organiques | Croissance mensuelle, suivi par langue | Search Console |
| Core Web Vitals mobile | LCP < 2,0 s, CLS < 0,05, INP < 200 ms | PageSpeed Insights, Vercel Speed Insights |
| Lighthouse | ≥ 95 sur Performance, Accessibilité, Bonnes pratiques, SEO | Lighthouse |

## Décision de canal de réservation

**Booking.com en canal principal, Airbnb en lien secondaire.**

- Booking affiche aujourd'hui 9,0/10 sur 3 avis, avec 10/10 sur toutes les catégories. Airbnb n'a qu'un avis (4★) et masque la moyenne sous 3 avis : la preuve sociale est nettement plus forte côté Booking.
- Le propriétaire est mieux rémunéré sur Booking.
- Booking est le réflexe des seniors français et des voyageurs DE, IT et NL, qui font le gros de la clientèle cure et ski.
- Booking accepte les dates dans l'URL : le visiteur arrive directement sur les prix de ses dates, ce qui fait une étape de moins.
- Airbnb reste visible en lien secondaire, discret, pour retenir les fidèles d'Airbnb (compte, avis, wishlist) qui sinon quitteraient la page pour chercher l'annonce eux-mêmes. Deux boutons de même poids créeraient une hésitation au moment de choisir.
- On réévalue quand l'annonce Airbnb aura au moins 3 avis, ou au vu des clics par canal après 2 à 3 mois.

## Segments prioritaires

1. **Curistes** (souvent seniors, 3 semaines, mars à novembre) : thermes à pied, longs séjours, cuisine, lave-linge, ascenseur, parking. Ils cherchent « gîte », « meublé », « location curiste ». Ils ont besoin de gros textes, de gros boutons, d'infos d'accès honnêtes (marches à l'entrée, lit en mezzanine), et d'être rassurés sur la réservation.
2. **Skieurs Chamrousse** (décembre à avril) : temps de route, parking, rester au calme en bas de la station.
3. **Couples / week-ends** : charme sous les toits, vue, golf, parc thermal, gastronomie.
4. **Grenoble pro / visiteurs** (Alpexpo, CHU, universités) : trajet, wifi, arrivée autonome.
5. **Étrangers** (DE, IT, NL, BE, CH, UK, ES) : page dans leur langue, avec lien vers Booking/Airbnb dans leur langue.

## Principes non négociables

- Honnêteté sur l'accès : ascenseur, mais 2 puis 3 marches à l'entrée, et lit en mezzanine par un escalier. Mieux vaut perdre un clic que récolter un mauvais avis.
- Distances vraies uniquement (source : [local-facts.md](local-facts.md)). Les thermes sont à **25 min à pied** et non à 10. On met en avant le bus ligne 23 dont l'arrêt (« Les Alberges ») est au pied de la résidence, à environ 10 min porte à porte, premier bus à 6 h 09, ou 5 min en voiture. On ne parle pas de la cascade de l'Oursière (accès fermé par arrêté). Les annonces Airbnb et Booking devront être corrigées dans le même sens.
- Une action principale par écran : « Voir les prix et les disponibilités » (Booking, dates pré-remplies).
- Pas de cookies traceurs, donc pas de bandeau de consentement : on utilise une mesure d'audience sans cookie.
- Site statique sur Vercel, zéro dépendance runtime inutile.

## Décisions du propriétaire (30/11/2026)

- **Téléphone :** « Aurélie Conciergerie », 06 89 71 92 31. Le numéro s'affiche tel quel sur la page FR, avec une ligne « depuis l'étranger : +33 6 89 71 92 31 », et en +33 dans les autres langues. Le lien `tel:` est toujours en +33. Le téléphone sert aux questions ; la réservation et le paiement restent sur Booking ou Airbnb.
- **Prix affiché :** à partir de 35 € la nuit. Pas de forfait curiste chiffré.
- **Pas de numéro d'enregistrement ni de classement** : on ne revendique rien.
- **Vue :** « vue sur les montagnes », sans mention du Vercors.
- **Hôte :** Aurélie, qui peut être nommée.
- **Éditeur du site :** GUERIMMO, SCI au capital de 2 000 €, SIREN 980 100 077, RCS Grenoble, siège à Saint-Martin-d'Uriage. On n'affiche pas l'adresse complète, à la demande du propriétaire.
- **Domaine :** `lecoconduriage.fr`, avec `lecoconduriage.com` en redirection 301 en option.

## Hors périmètre v1 (pistes suivantes)

- Réservation directe (téléphone / e-mail / paiement) : meilleure marge et très appréciée des seniors. Il faut les coordonnées et la politique de l'hôte.
- Fiche Google Business Profile, inscription aux listes d'hébergement des Thermes d'Uriage et de l'office de tourisme (voir le rapport SEO).
