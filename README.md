# VAPP New Year, Victoria (React + Vite)

Un fond beige texturé, une enveloppe bordeaux centrée. Au clic sur le sceau, elle s'ouvre, le billet doré en sort,
puis l'enveloppe tombe et le billet se pose au centre, sous « Le Victoria accueille le ».
Deux secondes plus tard, le fond passe au bordeaux, le billet remonte et le site arrive : menu, bouton guestlist,
compte à rebours, puis la soirée, les billets, les extras, l'addition et les carrés VIP.

## Lancer le projet

Il faut Node.js 18 ou plus (la version LTS sur nodejs.org).

```bash
npm install
npm run dev      # ouvre le site en local, avec rechargement automatique
npm run build    # crée le dossier dist/ à mettre en ligne (site statique)
npm run preview  # teste le contenu de dist/ en local
```

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Le texte du billet (nom, date, mentions) | `src/components/TicketFace.jsx` |
| La phrase au-dessus du billet | `src/components/Envelope.jsx` (balise `invite`) |
| Le rythme de l'ouverture (durées) | `src/components/Envelope.jsx` (tableau `STEPS`) |
| La souplesse du papier (nombre de tranches, courbure, ondulation) | `src/components/SoftTicket.jsx` |
| Les couleurs, le fond beige, la taille de l'enveloppe | `src/styles.css` |
| Les images de l'enveloppe | `public/assets/` |
| Le délai avant l'arrivée du site | `src/components/Envelope.jsx` (dernière ligne de `STEPS`) |
| Les billets, extras, carrés VIP, la date du compte à rebours, l'adresse qui reçoit les formulaires | `src/site/data.js` |
| Les textes des sections | `src/site/Sections.jsx` |
| Ce qu'il y a sous le billet (bouton, compte à rebours) | `src/site/HeroAfter.jsx` |
| Le menu, la barre panier, le bouton son | `src/site/Chrome.jsx` |
| Les couleurs et la mise en page du site bordeaux | `src/site.css` |
| Le logo Happy New Year | `public/assets/logo-happy-new-year.svg` (fichier autonome) et `src/components/logoPaths.js` (mêmes tracés, affichés sur le billet) |

## Comment le papier est souple

Le billet est découpé en 20 tranches verticales emboîtées. Chaque tranche pivote légèrement par rapport à la précédente,
ce qui forme une courbe. L'ombre et le reflet de chaque tranche dépendent de son angle. Le billet se courbe en sortant
de l'enveloppe, puis se détend, ondule doucement et réagit à la vitesse de la souris.

## Le logo

Il vient de `logo_vny.pdf` : le script « Happy » est en tracés, « NEW YEAR » est converti en contours (la police
Niagara Engraved n'est donc plus nécessaire) et l'étoile, qui était une image, a été retracée en vectoriel.
Sur le billet il prend la couleur du texte ; le fichier `.svg` seul est noir et se recolore en changeant `fill`.
