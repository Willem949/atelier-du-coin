# L'Atelier du Coin

Site vitrine de démonstration. HTML, CSS et JavaScript, rien à installer :
ouvrir `index.html`.

| Pour changer | Fichier |
| --- | --- |
| Produits et prix | `js/produits.js` |
| Coordonnées, horaires, créateurs, ateliers, nouvelles, services | `js/contenu.js` |
| Titre, phrase d'accueil, description Google | `index.html` |
| Société, crédits photos | `mentions-legales.html` |
| Couleurs, police | `css/style.css`, en haut |

## Photos

Les déposer dans `images/` et changer le nom du fichier dans `js/produits.js` ou
`js/contenu.js`. 900 px de large suffisent pour un produit. Elles sont recadrées
automatiquement.

Les photos actuelles sont sous licence CC BY 2.0 ou CC0. Garder la liste des
crédits de `mentions-legales.html` tant qu'elles sont utilisées.

## Pour une vraie boutique

1. Remplacer le nom, les textes et toutes les photos.
2. Mettre `demonstration: false` dans `js/contenu.js`, sinon Google n'affiche
   pas le site.
3. Changer l'adresse du site en haut de `index.html` (3 lignes).
4. Remplacer `images/plan.svg`, `images/partage.jpg` et les icônes.
5. Compléter les mentions légales.
6. Essayer une réservation depuis un téléphone.
