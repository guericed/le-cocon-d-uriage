# Spec design UI/UX : Le Cocon d'Uriage

> **Erratum PM (30/11/2026)** : ce document est antérieur à la vérification des faits. Les Thermes d'Uriage ne sont **pas** à 10 min à pied, mais à 25 min à pied, 5 min en voiture, ou environ 10 min porte à porte en bus 23 (arrêt Les Alberges). Le point haut du profil est Chamrousse 1750 (Roche-Béranger). La source de vérité est [local-facts.md](local-facts.md) ; le site implémenté est correct.

## 1. Verdict

- **Palette olive : garder.** Ce n'est pas le crème IA : c'est un gris verdâtre qui prolonge le golf, la forêt et le canapé des photos. **Moutarde : la confiner.** Elle fait 2,4:1 sur le fond, donc jamais en texte ni en icône porteuse de sens. Les coches des équipements sont à la fois un cliché et illisibles.
- **Instrument Serif + Sans : garder**, mais la Serif, fine et condensée, seulement à partir de 32 px. Le H3 « Équipements » passe en Sans 600.
- **Tailles et gris : changer.** Corps à 17 px, `text-sm` (14 px) sur les libellés, la note, le menu langue et les légendes, `olive-500/600` en texte : inadapté aux curistes. On reprend l'allure d'Oatmeal, pas son échelle SaaS.
- **Hero : changer.** Le H1 de 84 px sur 2 ou 3 lignes et la barre de recherche repoussent les photos sous le pli sur iPad paysage, l'écran du curiste. La barre « moteur d'hôtel » coupe le titre des photos. `order-*` désaligne focus et ordre visuel (WCAG 2.4.3).
- **Grille photos : changer.** 11 photos sur 13 sont en portrait 3:4. Les cellules centrales (1,3 à 1,6:1) amputent `studio-mezzanine-vue-ensemble` de 40 à 55 % de sa hauteur.
- **Formulaire : garder le principe** (GET vers Booking avec les dates, Airbnb qui suit) **et changer la forme** : un panneau vertical à côté des photos.
- **Header : garder.** Le passer en `lg:sticky` (sur mobile, header + barre basse = 20 % d'écran), bouton langue de 48 px, CTA masqué sur mobile.

## 2. Système

Couleurs :
- **Lin** #f4f4f0 (olive-100) : le fond.
- **Papier** #ffffff : uniquement les surfaces interactives (panneau, champs, barre mobile).
- **Encre** #0c0c09 (olive-950) : titres, bouton principal, note, CTA final et footer.
- **Ardoise** #474739 (olive-700) : texte secondaire, la teinte de texte la plus claire permise (8,5:1).
- **Trait** #d8d8d0 (olive-300) : les filets. Bordures de champs en olive-500 (≥ 3:1 sur blanc).
- **Moutarde** #c9971a : un seul usage, le point « Le Cocon » du profil.

Type (mobile → desktop) : H1 Serif 40 → 64 (72 en xl), interligne 1,05. H2 Serif 32 → 48. H3 Sans 600 20 → 22. Corps 18/1,6. Chapô 20 → 22. Plancher absolu à 16 px, footer compris. `tabular-nums` sur durées et altitudes. Pas d'italique d'emphase.

Rythme sur une base de 8 px : `py-16 lg:py-24`, `max-w-6xl`, mesure 65ch. Des filets plutôt que des bandes alternées ; une seule rupture sombre (CTA final + footer).

Rayons : `rounded-full` pour les boutons, `rounded-xl` pour photos et panneau, `rounded-lg` pour champs et note, 0 ailleurs. Aucune ombre hors éléments flottants.

**Signature : le profil d'altitude, validé.** Il dessine la proposition de valeur : le studio au milieu, à 20 min de la ville comme des pistes. Trait Encre de 1,5 px, x en minutes (−20 Grenoble 214 m · 0 Le Cocon ≈ 430 m, à vérifier · +20 Chamrousse 1 650 m), un repère « Thermes, 10 min à pied », le point Moutarde cerclé d'Encre. Rien d'autre d'illustré.

La chaleur vient des photos en grand (bois blond, soleil), de vrais prénoms et de détails concrets. Pour éviter le look IA : ni eyebrow, ni cartes à ombre, ni icônes en pastille, ni animations d'apparition ; des chiffres qui sont des données réelles, des liens soulignés sans flèche.

## 3. Sections

**Hero** : Ecommerce › Product overviews › With image grid, avec un panneau à droite.
```
DESKTOP
Studio sous les toits à Uriage-   [9,0] libellé Booking · 3 avis
les-Bains, face aux montagnes     Thermes 10 min à pied…
┌─────────┐┌────────────┐  ┌ Papier ──────────────┐
│ séjour  ││ vue (carré)│  │ Arrivée     Départ   │
│ 3:4     ││ (13 photos)│  │ (1 sem.)(3 sem. cure)│
└─────────┘└────────────┘  │ (Voir prix et dispos)│
 légende    légende        │ Suite sur Booking.com│
 col-span-8 · [3fr_4fr]    └ col-span-4 ──────────┘
MOBILE 375
Le Cocon d'Uriage   (FR)    non sticky
Studio sous les toits…      H1 40, 3 lignes
[9,0] · 3 avis · thermes 10 min
┌──────────┐┌─
│ séjour   ││vue   carrousel 3:4, 82 %
── pli ── (Voir prix et dispos)  barre basse
```

**Studio** : Application UI › Description lists › Left-aligned pour les faits. Les équipements en Ecommerce › Product features › With image grid : Chambre / Cuisine / Bain / Séjour, chacun avec photo 3:4, H3 et liste. Sur mobile, `grid-cols-[7rem_1fr]`.

**Séjours** : Marketing › Stats › Simple croisé avec FAQs › Offset. Trois rangées à filets, avec un vrai chiffre en Serif 48 (« 10 min », « 20 min ») et le texte. Ordre : cure, ski, Grenoble. Aucune image de banque.

**Alentours** : profil en SVG pleine largeur, trajets en Description lists, boutons contour Maps et Itinéraire, pas d'iframe. Sur mobile, le profil devient vertical et sert de liste (Application UI › Feeds › Simple with icons) :
```
│ Chamrousse   1 650 m
│   20 min en voiture
● Le Cocon    ≈ 430 m
│   10 min à pied
│ Thermes       414 m
│   20 min en voiture
│ Grenoble      214 m
```

**Avis** : Ecommerce › Reviews › With summary chart, sans barres (3 avis). « 9,0 » en Serif 64, les sous-notes 10/10, la ligne Superhôte 4,88/5 · 33 avis. Trois citations en 20 px avec prénom, pays, source et mois. Ni carrousel ni avatars.

**FAQ** : Marketing › FAQs › Offset with supporting text, `<details>` natifs, rangées ≥ 56 px.

**Infos** : Description lists, sans doublons avec le studio ; l'accès (marches, escalier de la mezzanine) dit en clair.

**CTA final** : CTA sections › Simple centered sur une bande Encre pleine largeur, avec une deuxième instance de BookingForm.

**Footer** : Footers › Simple centered. Nom et adresse identiques à la fiche Google.

**Bannière langue** : Banners › With button, dans le flux au-dessus du header, rédigée dans la langue proposée, sans redirection.

## 4. Checklist

- Texte ≥ 16 px, corps à 18 px, champs à 18 px (pas de zoom iOS).
- Texte à 7:1 minimum : rien de plus clair qu'olive-700.
- Cibles ≥ 48 px, bouton principal `h-14`.
- Dates en natif : les sélecteurs iOS/Android sont familiers et accessibles, un calendrier custom serait lourd et sans dispos réelles à montrer. Ajouter les raccourcis « 1 semaine » / « 3 semaines (cure) » et afficher « 21 nuits ».
- Un seul bouton plein (Booking) ; Airbnb en lien. Annoncer « suite sur Booking.com », même onglet.
- Barre mobile : visible tant qu'aucun `.booking-form` n'est à l'écran (IntersectionObserver). Elle ouvre une feuille `<dialog>` avec le formulaire (repli `#reserver`), gère le `safe-area` et le `main` reçoit `pb-24 lg:pb-0`.
- Confiance : la note toujours avec son nombre d'avis, le libellé Booking exact dans chaque langue, uniquement des photos réelles. À demander au client : téléphone, classement, prix « à partir de » ou tarif cure.
- Au-dessus du pli : H1, note + avis, thermes à 10 min, 1re photo, CTA.

## 5. Changements

1. **`Hero.astro`** : supprimer `order-*`, DOM dans l'ordre H1 → note → photos → panneau. `lg:grid-cols-12` (8 + 4, panneau en `self-start`). H1 en `text-[2.5rem] lg:text-[4rem] xl:text-[4.5rem]`. Note en `text-base text-olive-700`.
2. **`BookingForm.astro`** : un seul layout, vertical. Champs en `min-h-12 text-lg outline-olive-500 [&::-webkit-date-and-time-value]:text-left`, bouton `h-14 w-full text-lg`, plus de `shadow-sm`. Raccourcis via `addDays(checkin, 7|21)`, et le nombre de nuits en `aria-live`.
3. **`Gallery.astro`** : desktop en `grid-cols-[3fr_4fr] h-[28rem]` (séjour + vue) avec `figcaption`. Mobile en `aspect-[3/4]`. Plus de zoom au survol. Boutons `min-h-12`, légendes `text-base`, `sizes` à recalculer.
4. **`photos.ts`** : séjour, vue, chambre, ensemble, cuisine, baignoire, puis le reste.
5. **`global.css`** : body `1.125rem`, `scroll-padding-top` à 1rem (5rem à partir de `lg`).
6. **`Header.astro`** : `lg:sticky`. CTA `hidden lg:inline-flex`. Langue en `min-h-12 text-base`. Supprimer les codes `text-xs`.
7. **`Studio.astro`** : équipements par pièce avec photo, plus de coches, H3 en Sans, `dt` en olive-700.
8. **`fr.ts`** : remplacer « cosy » par « sous les toits », aligner `ratingWord` sur Booking, ajouter `form.week`, `form.cure` et `form.nights`.
