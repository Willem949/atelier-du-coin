/* Catalogue de la boutique.

   Ajouter un produit : copier un bloc { … } et changer les textes.
   Retirer un produit : supprimer son bloc.

   prix        avec un point et sans € : 8.5 s'affiche 8,50 €
   categorie   les filtres se créent à partir de ces noms
   createur    nom du créateur ("" si aucun)
   photo       fichier placé dans images/produits/ (900 px de large suffisent)
   alt         description de la photo pour les personnes aveugles

   Facultatif :
   nouveau: true       ajoute « nouveau »
   disponible: false   remplace la réservation par « parti, on en attend »       */

const PRODUITS = [
  { nom: "Mug bleu nuit", prix: 26, categorie: "Cadeaux", createur: "Maud Ferrand",
    note: "35 cl, une vraie anse où passent trois doigts.",
    photo: "mug-bleu.jpg", alt: "Mug en grès bleu nuit au pied vert d’eau, posé sur une table de jardin" },

  { nom: "Étui à cartes", prix: 29, categorie: "Petite maroquinerie", createur: "Yanis Belkacem",
    note: "Deux ou trois cartes, pas plus. Le cuir naturel fonce avec les mois.",
    photo: "etui-cartes.jpg", alt: "Étuis à cartes en cuir de plusieurs teintes, étalés sur une table en bois" },

  { nom: "Linogravure « Rosaces »", prix: 32, categorie: "Décoration", createur: "Clémence Aubry", nouveau: true,
    note: "24 × 30 cm, tirée à quarante exemplaires, numérotée.",
    photo: "linogravure-rosaces.jpg", alt: "Gravure bleue imprimée à la main, des rosaces blanches sur fond bleu" },

  { nom: "Bol « Opale »", prix: 38, categorie: "Décoration", createur: "Maud Ferrand",
    note: "L’émail coule comme il veut. Pas deux pareils.",
    photo: "bol-opale.jpg", alt: "Bol en grès vu de dessus, émail bleu et vert bordé de brun" },

  { nom: "Carnet à papier marbré", prix: 46, categorie: "Cadeaux", createur: "Clémence Aubry",
    note: "Dos en cuir, 160 pages blanches. On ose à peine écrire dedans.",
    photo: "carnet-marbre.jpg", alt: "Carnet relié, dos en cuir brun et couverture en papier marbré bleu" },

  { nom: "Porte-clés pression", prix: 18, categorie: "Petite maroquinerie", createur: "Yanis Belkacem",
    note: "Taillé dans les chutes de ses sacs.",
    photo: "porte-cles.jpg", alt: "Porte-clés en cuir bordeaux avec un mousqueton, posé sur de la mousse" },

  { nom: "Cuillères en érable et noyer", prix: 16, categorie: "Cadeaux", createur: "",
    note: "La pièce. Sculptées au couteau, huilées, jamais au lave-vaisselle.",
    photo: "cuilleres-bois.jpg", alt: "Cuillères en bois clair et foncé, sculptées à la main" },

  { nom: "Bougie de soja", prix: 19, categorie: "Décoration", createur: "",
    note: "Figue et bois sec, quarante heures. Le pot se garde.",
    photo: "bougie-soja.jpg", alt: "Bougie blanche dans un petit bocal en verre, sur une table en bois" },

  { nom: "Portefeuille à bouton", prix: 74, categorie: "Petite maroquinerie", createur: "Yanis Belkacem", disponible: false,
    note: "Cousu au point sellier, doublé en daim.",
    photo: "portefeuille.jpg", alt: "Deux mains ouvrent un portefeuille en cuir souple à petit bouton noir" },

  { nom: "Mug de tous les jours", prix: 24, categorie: "Cadeaux", createur: "Maud Ferrand",
    note: "Gris craie, un peu bancal, notre préféré.",
    photo: "mug-gris.jpg", alt: "Mug gris clair en grès, posé sur une table en bois" },

  { nom: "Savon à la menthe", prix: 8.5, categorie: "Cadeaux", createur: "", nouveau: true,
    note: "Sent la menthe du jardin, pas le dentifrice.",
    photo: "savon-menthe.jpg", alt: "Deux savons ronds vert tendre, gravés d’une feuille" },

  { nom: "Carnet en cuir", prix: 34, categorie: "Petite maroquinerie", createur: "Yanis Belkacem",
    note: "Noir ou cognac. On change le bloc quand il est plein.",
    photo: "carnets-cuir.jpg", alt: "Une rangée de carnets en cuir noir et cognac près d’une fenêtre" },
];
