# Checklist de mise en ligne : Le Cocon d'Uriage

Owner : growth PM. Les cases cochées ont été faites par l'équipe ; les autres demandent une action du propriétaire, avec son compte et son moyen de paiement.

## 1. Domaine (≈ 5 € HT la 1re année)

- [x] Acheter **lecoconduriage.fr** chez OVHcloud (fait, en ligne sur Vercel depuis le 1er décembre 2026) (4,99 € HT puis 7,79 € HT/an) ou Infomaniak (5,10 € HT puis 7,00 € HT/an). Éviter Gandi, dont le renouvellement est à 28,78 €.
- [ ] Optionnel : acheter **lecoconduriage.com** (≈ 8,50 à 10 € HT) pour le rediriger en 301 vers le .fr, contre les fautes de frappe et l'usurpation.

## 2. Vercel (gratuit, offre Hobby)

1. Pousser le repo sur GitHub (privé).
2. Sur vercel.com, faire « Add New… → Project », importer le repo. Vercel détecte Astro automatiquement : build `astro build`, sortie `dist`, sans réglage à toucher.
3. Dans Settings → Domains, ajouter `lecoconduriage.fr` comme domaine principal, puis `www.lecoconduriage.fr` en redirection vers l'apex. Ajouter aussi `lecoconduriage.com` et `www.lecoconduriage.com` en redirection vers `lecoconduriage.fr` si le .com est acheté.
4. Chez le registrar, créer les enregistrements DNS indiqués par Vercel (A `76.76.21.21` pour l'apex, CNAME `cname.vercel-dns.com` pour `www`), ou bien déléguer les nameservers à Vercel.
5. Dans Speed Insights, cliquer sur « Enable ». Le script est déjà dans le site.
6. Mesure d'audience sans cookie : créer un compte gratuit sur cloud.umami.is, ajouter le site, puis copier le *Website ID* dans Vercel → Settings → Environment Variables → `PUBLIC_UMAMI_WEBSITE_ID`. Redéployer. Les clics vers Booking, Airbnb, le téléphone et Maps sont déjà tagués par langue.

## 3. Google et Bing (gratuit, le jour J)

- [x] Créer une propriété **Domaine** `lecoconduriage.fr` dans Google Search Console et la valider par TXT DNS. Soumettre `https://lecoconduriage.fr/sitemap-index.xml`. Fait le 1er décembre 2026, avec une demande d'indexation de la page d'accueil. Ne pas supprimer le TXT `google-site-verification` chez OVH, sinon la propriété perd sa validation.
- [x] Bing Webmaster Tools : importer depuis Search Console. Bing alimente Copilot et la recherche ChatGPT. Fait le 1er décembre 2026 : seul lecoconduriage.fr a été importé, le sitemap a été soumis et les 6 pages de langue ont été envoyées via « URL Submission ».
- [ ] Ne **pas** créer de fiche Google Business Profile : les « vacation homes » sont inéligibles, et la fiche risquerait la suspension.

## 4. Annonces Booking et Airbnb (avant le lancement)

- [ ] Remplacer « 10 min à pied des thermes » par « Thermes à 5 min en voiture, bus 23 au pied de la résidence (≈ 10 min) ». La vraie distance à pied est de 25 min.
- [ ] Retirer la cascade de l'Oursière, dont l'accès est fermé par arrêté municipal.
- [ ] Préciser que la piscine de Saint-Martin-d'Uriage est en plein air, ouverte l'été.
- [ ] Remplacer « TAG / SEMITAG » par « M réso ».
- [ ] Ajouter le lien du site dans la présentation de l'hôte, si la plateforme le permet. Booking l'interdit dans la description.

## 5. Visibilité locale (semaines 1 à 4)

1. **Fiche Apidae via l'Office de tourisme Grenoble Alpes**, compétent pour Vaulnaveys-le-Haut. C'est le levier n° 1 : la fiche est reprise sur uriage-les-bains.com, alpes-isere.com et grenoble-tourisme.com. Appeler aussi le bureau d'accueil d'Uriage (04 76 89 10 27).
2. **Classement « meublé de tourisme »** (organisme accrédité, ≈ 150 à 250 €). Il ajoute un label et un abattement fiscal, et permet ensuite d'afficher les étoiles sur le site.
3. **Golf d'Uriage**, au pied de la résidence : proposer un échange de visibilité ou un dépôt de cartes au club-house.
4. **Flyers et cartes** avec `lecoconduriage.fr` à l'office de tourisme d'Uriage et à l'accueil des Thermes, si c'est accepté.
5. **Annonce Leboncoin**, qui renvoie vers le site : « location uriage le bon coin » fait partie des suggestions Google.

## 6. Suivi des KPIs (mensuel)

- Search Console : positions et clics sur « location uriage les bains », « location curiste uriage », « gîte uriage », « logement chamrousse », par page et par langue.
- Umami : clics Booking / Airbnb / téléphone par langue.
- PageSpeed / Speed Insights : LCP < 2,0 s, CLS < 0,05, INP < 200 ms.
- Réévaluer le canal Airbnb quand l'annonce aura 3 avis ou plus.

## 7. Mises à jour à prévoir

- **Janvier 2027 :** horaires de la ligne 23 (le GTFS actuel s'arrête au 31/12/2026) et dates de début de cure 2027, à vérifier sur le site des thermes.
- **Après chaque nouvel avis Booking :** note et nombre d'avis dans `src/site.ts` (`PROPERTY.booking`).
- **Saison de ski 2027-2028 :** dates dans les textes `stays` (fr et traductions).
