/* Coordonnées, horaires, créateurs, ateliers, nouvelles.
   Les produits sont dans js/produits.js.
   Garder les guillemets autour des textes et les virgules en fin de ligne. */

const CONTENU = {

  // true  : mention « site de démonstration », et Google n'affiche pas le site.
  // false : à mettre pour une vraie boutique, avant la mise en ligne.
  demonstration: true,

  nom: "L’Atelier du Coin",

  // Numéro et e-mail fictifs : personne ne reçoit les messages.
  telephone: "06 39 98 00 47",
  mobileSms: "06 39 98 00 47",               // "" = pas de SMS
  email: "bonjour@latelierducoin.example",

  adresse: {
    rue: "Angle rue Saint-Denis et rue des Glycines",
    codePostal: "92700",
    ville: "Colombes",
  },

  // Lien « Partager » de la fiche Google Maps ("" = créé d'après l'adresse)
  lienGoogleMaps: "https://www.google.com/maps/search/?api=1&query=48.92385,2.25534",

  reseaux: [
    { nom: "Instagram", lien: "https://www.instagram.com/" },
  ],

  // Une plage = ["ouverture", "fermeture"]. Jour de fermeture = []
  horaires: [
    { jour: "Lundi",    plages: [] },
    { jour: "Mardi",    plages: [["10:30", "19:00"]] },
    { jour: "Mercredi", plages: [["10:30", "19:00"]] },
    { jour: "Jeudi",    plages: [["10:30", "19:00"]] },
    { jour: "Vendredi", plages: [["10:30", "19:30"]] },
    { jour: "Samedi",   plages: [["10:00", "19:30"]] },
    { jour: "Dimanche", plages: [["10:00", "13:00"]] },
  ],

  conditionsReservation: "Mis de côté pendant trois jours, à payer en boutique.",

  services: [
    { titre: "Le paquet est offert",  texte: "Kraft, ficelle, et un petit mot si vous nous le dictez." },
    { titre: "On met de côté",        texte: "Trois jours. Un peu plus si vous prévenez." },
    { titre: "Sur commande",          texte: "Des initiales sur le cuir, un bol dans votre bleu. Comptez trois semaines." },
    { titre: "Carte cadeau",          texte: "Du montant que vous voulez, valable un an." },
  ],

  // Photos dans images/createurs/
  createurs: [
    { nom: "Maud Ferrand", metier: "Céramique, Colombes",
      photo: "maud-ferrand.jpg", largeur: 1000, hauteur: 1530,
      alt: "Des mains couvertes de terre montent un vase sur un tour de potier",
      texte: "Son tour est au fond d’un garage, derrière le stade. Maud y travaille porte ouverte dès qu’il fait plus de douze degrés. Elle prépare ses émaux elle-même et rate une fournée sur dix ; ce sont parfois les plus belles." },
    { nom: "Yanis Belkacem", metier: "Cuir, La Garenne-Colombes",
      photo: "yanis-belkacem.jpg", largeur: 1300, hauteur: 866,
      alt: "Gros plan sur des mains qui cousent une pièce de cuir à l’aiguille",
      texte: "Ancien cordonnier. Il coud tout à la main et reprend ses pièces à vie : rapportez-les, on les lui transmet." },
    { nom: "Clémence Aubry", metier: "Gravure et reliure, Asnières",
      photo: "clemence-aubry.jpg", largeur: 1200, hauteur: 864,
      alt: "Une plaque de linoléum gravée d’un coq, encrée de bleu, à côté d’un rouleau",
      texte: "Elle grave à l’envers, imprime à l’endroit et a toujours les doigts bleus. Le motif en bas de cette page, c’est elle." },
  ],

  // date: "2027-03-20"              une seule fois
  // semaine: 1, jour: "Samedi"      chaque mois, le 1er samedi (1 à 4)
  // Le classement par date est automatique. prix: 0 = gratuit
  evenements: [
    { titre: "Tourner un bol", semaine: 1, jour: "Samedi", heure: "15 h à 17 h 30", prix: 55,
      texte: "Avec Maud. On en met partout, venez avec de vieux habits. Le bol est cuit et prêt trois semaines après." },
    { titre: "Coudre son étui à cartes", semaine: 2, jour: "Jeudi", heure: "19 h à 21 h", prix: 48,
      texte: "Avec Yanis. Cinq places, parce qu’il n’a que cinq alênes." },
    { titre: "Graver et imprimer une carte", semaine: 3, jour: "Dimanche", heure: "14 h à 16 h", prix: 35,
      texte: "Avec Clémence. À partir de 8 ans si un adulte reste à côté des gouges." },
    { titre: "On reste ouvert tard", semaine: 2, jour: "Vendredi", heure: "19 h 30 à 21 h", prix: 0,
      texte: "Un verre, des olives, et souvent un créateur qui passe. Dites-nous juste si vous venez." },
  ],

  nouveautes: [
    { titre: "Les rosaces de Clémence", texte: "Quarante tirages, en bleu seulement. Elle jure qu’elle ne refera pas la plaque." },
    { titre: "Du savon à la menthe", texte: "Petite série. On en a gardé un pour l’évier de la boutique, il tient bien." },
    { titre: "Les portefeuilles sont partis", texte: "Yanis en recoud pour la fin du mois. Laissez-nous votre nom si vous en voulez un." },
  ],
};
