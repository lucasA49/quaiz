# Quai’Z Street Food

Site vitrine : Next.js (App Router), TypeScript, Tailwind CSS.

```bash
npm run dev     # développement, http://localhost:3000
npm run lint    # vérification du code
npm run build   # version de production
npm start       # sert la version de production
```

## Où modifier quoi

| Quoi | Où |
| --- | --- |
| Lien Uber Eats, téléphone, adresse, horaires, services, réseaux, titre de l'accueil dans Google | `src/config/site.ts` |
| Pages kebab, tacos, burgers, pizzas, crousty : textes, recettes, questions, titres dans Google | `src/config/specialties.ts` |
| Familles de la carte, choix de la box | `src/config/menu.ts` |
| Plats mis en avant | `src/components/dishes.tsx` |
| Titre et texte de la bannière | `src/app/page.tsx` |
| Page 404 : phrase et boutons | `src/app/not-found.tsx` |
| Page 404 : bouchées et rythme de l'animation | `src/lib/bitten-burger.ts` |
| Couleurs et style des titres | `src/app/globals.css` |
| Police des titres (Archivo, licence libre OFL) | `src/assets/polices/archivo-titre.woff2` |
| Logo | `src/components/logo.tsx`, `src/app/icon.svg`, `apple-icon.png`, `favicon.ico` |
| Carte complète avec les prix, pour mémoire | `docs/carte.md` |
| Notes de référencement, gardées hors du dépôt public | `docs/referencement.md` |

supprimer `src/app/burger/`. Si c'est elle qui gagne, garder « à Cholet » dans le grand titre.
`/burger` est une variante de l'accueil à présenter au client. Une fois la bannière choisie,

Pour ajouter une page de spécialité, ajouter une entrée dans `src/config/specialties.ts` : le menu,
le pied de page et le plan du site suivent. Ne plus changer l'adresse d'une page déjà en ligne.

## Photos et vidéos

Ce sont des images IA provisoires, à remplacer par de vraies photos des plats.

- **Plats** (`src/assets/*.webp`) : photo détourée sur fond transparent, 1200 px de large au moins.
- **Burgers** (`src/assets/burgers/`, et `burger.webp` pour le triple) : une photo par recette, toutes à la même
  échelle, le pain occupe 80 % de la largeur, pour que les tailles se comparent d'un coup d'œil.
- **Tacos** (`src/assets/tacos/`) : `m.webp`, `l.webp` et `xl.webp` à la même échelle et sous le même angle, sans
  recadrer : plus le fichier est large, plus le tacos est grand à l'écran. `gratine.webp` est la grande photo de la page.
- **Page 404** (`src/assets/page-404/`) : `burger.webp` et `interieur.webp`, la mie et les steaks qu'on voit une fois
  le burger croqué. Les deux sont calées l'une sur l'autre et se remplacent ensemble.
- **Bannières** (`src/config/visuals.ts`) : une photo pour écran large, une pour téléphone (`-tel`),
  et les deux vidéos du même nom dans `public/video/` (`nom.mp4` et `nom-mobile.mp4`).
  Une vidéo garde exactement le cadrage de sa photo, sinon l'image saute au démarrage.
  Changer aussi le nom du fichier : les navigateurs gardent les vidéos une semaine.
- **Image de partage** (WhatsApp, Facebook) : `opengraph-image.jpg`, 1200 × 630 px, dans `src/app/`.

## Mise en ligne

Définir `NEXT_PUBLIC_SITE_URL` (voir `.env.example`) avant le build. Sans elle,
le site reste en `noindex` et n'apparaît pas dans Google. La suite (fiche Google, avis,
annuaires) est dans `docs/referencement.md`.
 