# Direction artistique Vappy New Year

Tout ce qui fait l'identité visuelle du site, rangé au même endroit, pour les stories, les visuels et les prochaines éditions.

## Ce qu'il y a dans ce dossier

| Fichier | À quoi il sert |
| --- | --- |
| `index.html` | La charte : couleurs (avec leurs codes), polices, logos, matières, objets, rythme des animations, phrases clés. |
| `stories.html` | Cinq stories animées au format 9:16 (1080 × 1920), prêtes à filmer : l'invitation, le compte à rebours, le line-up, le lieu, les billets. |
| `da.css` | Les couleurs, matières et objets en code, à réutiliser dans une autre page. |
| `assets/logos/` | Les logos Vappy New Year et Victoria Club en SVG : noir, or, ivoire, bordeaux. |
| `assets/enveloppe/` | Les calques de l'enveloppe (fond, poche, rabat, intérieur du rabat). |
| `assets/photos/` | Les 14 photos du Victoria Club (versions allégées). |

## Ouvrir les pages

Les pages s'ouvrent dans Chrome. Comme elles chargent des images à côté d'elles, il vaut mieux les servir en local :

```bash
cd da
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 (la charte) et http://localhost:8000/stories.html (les stories).

## Filmer une story

1. Sur `stories.html`, clique sur « Plein écran » sous la story voulue. L'animation repart du début.
2. Lance l'enregistrement de l'écran : Cmd + Maj + 5 sur Mac (choisir « Enregistrer une partie de l'écran » et cadrer la story), ou l'enregistreur d'écran du téléphone.
3. « Rejouer » relance l'animation sans quitter la page. Échap pour sortir du plein écran.
4. Recadre en 9:16 dans CapCut ou dans l'app Photos si besoin, puis ajoute la musique.

Le site lui-même se filme aussi : ouvre-le dans Chrome en format téléphone (outils de développement, mode appareil, 1080 × 1920), et enregistre l'ouverture de l'enveloppe.

## Les règles à garder

- Deux polices : Bodoni Moda (titres, textes), Hanken Grotesk (petites mentions, prix).
- Le fond est une moquette de velours bordeaux, mate. Pas de dégradé brillant.
- L'or est réservé aux titres, aux logos, aux chiffres et au billet.
- Les objets (cartes ivoire, enveloppes, billets) sont posés un peu de travers, avec une ombre douce.
- Pas de halo, pas de paillettes, pas de néon : le luxe vient de la matière et du rythme.
- VAP est l'organisateur (le sceau de l'enveloppe), Vappy New Year est la soirée.
