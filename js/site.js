/* Lit js/contenu.js et js/produits.js, puis remplit la page. */

(() => {
  "use strict";

  const C = CONTENU;

  // Petits outils

  const $ = (selecteur) => document.querySelector(selecteur);
  const $$ = (selecteur) => [...document.querySelectorAll(selecteur)];

  /** Crée un élément HTML. Les textes sont insérés sans risque d'injection. */
  function creer(balise, attributs = {}, ...enfants) {
    const element = document.createElement(balise);
    for (const [cle, valeur] of Object.entries(attributs)) element.setAttribute(cle, valeur);
    element.append(...enfants.filter((enfant) => enfant !== null));
    return element;
  }

  /** 7.5 → « 7,50 € »   8 → « 8 € » */
  const formaterPrix = (prix) =>
    prix.toLocaleString("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
    });

  /** "01 23 45 67 89" → "+33123456789" */
  const numeroInternational = (numero) => numero.replace(/[^\d+]/g, "").replace(/^0/, "+33");

  /** "19:30" → 1170 (minutes depuis minuit) */
  const enMinutes = (heure) => {
    const [h, m] = heure.split(":").map(Number);
    return h * 60 + m;
  };

  /** 1170 → « 19 h 30 »   1140 → « 19 h » */
  const formaterHeure = (minutes) => {
    const m = minutes % 60;
    return `${Math.floor(minutes / 60)} h${m ? ` ${String(m).padStart(2, "0")}` : ""}`;
  };

  /** Date et heure qu'il est à la boutique, où que se trouve le visiteur. */
  function maintenant() {
    const texte = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Paris" });
    const [date, heure] = texte.split(" "); // "2026-01-31", "19:30:00"
    return { date, minutes: enMinutes(heure), jour: indexDuJour(lireDate(date)) };
  }

  /** "2026-01-31" → objet Date local (sans décalage de fuseau horaire) */
  const lireDate = (date) => {
    const [a, m, j] = date.split("-").map(Number);
    return new Date(a, m - 1, j);
  };

  /** 0 pour lundi … 6 pour dimanche */
  const indexDuJour = (date) => (date.getDay() + 6) % 7;

  // Coordonnées

  const { rue, codePostal, ville } = C.adresse;
  const lienMaps =
    C.lienGoogleMaps ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${C.nom}, ${rue}, ${codePostal} ${ville}`
    )}`;

  // <a data-lien="telephone"> reçoit la bonne adresse de lien…
  const liens = {
    telephone: `tel:${numeroInternational(C.telephone)}`,
    email: `mailto:${C.email}`,
    maps: lienMaps,
  };
  $$("[data-lien]").forEach((a) => (a.href = liens[a.dataset.lien]));

  // …et <span data-texte="telephone"> reçoit le bon texte.
  const textes = {
    nom: C.nom,
    telephone: C.telephone.replaceAll(" ", " "),
    email: C.email,
    rue,
    ville: `${codePostal} ${ville}`,
    annee: String(new Date().getFullYear()),
  };
  $$("[data-texte]").forEach((el) => (el.textContent = textes[el.dataset.texte]));

  $("#reseaux")?.append(
    ...C.reseaux.map(({ nom, lien }) =>
      creer("li", {}, creer("a", { href: lien, target: "_blank", rel: "noopener" }, nom))
    )
  );
  $("#services")?.append(
    ...C.services.map(({ titre, texte }) =>
      creer("div", {}, creer("dt", {}, titre), creer("dd", {}, texte))
    )
  );

  // Démonstration : mention visible et page retirée des résultats de Google.
  if (C.demonstration) {
    $$("[data-demonstration]").forEach((el) => (el.hidden = false));
    document.head.append(creer("meta", { name: "robots", content: "noindex" }));
  }

  // La page des mentions légales n'a besoin de rien d'autre.
  if (!$("#produits-liste")) return;

  // Fenêtre de réservation

  const lienEmail = (sujet, message) =>
    `mailto:${C.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(
      message.replaceAll("\n", "\r\n")
    )}`;

  const fenetre = $("#reservation");
  const champNom = $("#reservation-nom");
  let demande = null; // { titre, conditions, sujet, phrase }

  function majMessage() {
    const nom = champNom.value.trim();
    const message = `Bonjour,\n${demande.phrase}\nMerci de me confirmer.${nom ? `\n${nom}` : ""}`;
    $("#reservation-message").textContent = message;
    // « ?& » : forme comprise à la fois par les iPhone et les Android
    $("#envoi-sms").href = `sms:${numeroInternational(C.mobileSms)}?&body=${encodeURIComponent(message)}`;
    $("#envoi-email").href = lienEmail(demande.sujet, message);
  }

  function ouvrirDemande(nouvelle) {
    demande = nouvelle;
    $("#reservation-titre").textContent = demande.titre;
    $("#reservation-conditions").textContent = demande.conditions;
    $("#copier").textContent = "Copier le message";
    $("#copie-statut").textContent = "";
    majMessage();
    fenetre.showModal();
  }

  // Sur téléphone, le SMS passe en premier ; sur ordinateur, l'e-mail.
  const smsDabord = Boolean(C.mobileSms) && matchMedia("(pointer: coarse)").matches;
  $("#envoi-sms").hidden = !C.mobileSms;
  $(smsDabord ? "#envoi-sms" : "#envoi-email").classList.add("bouton-plein");
  $(smsDabord ? "#envoi-email" : "#envoi-sms").classList.add("bouton-contour");
  if (!smsDabord) $("#reservation-envoi").prepend($("#envoi-email"));
  $("#reservation-destinataire").textContent = C.mobileSms
    ? `${C.mobileSms.replaceAll(" ", " ")} ou ${C.email}`
    : C.email;

  champNom.addEventListener("input", majMessage);
  $("#reservation-fermer").addEventListener("click", () => fenetre.close());
  fenetre.addEventListener("click", (e) => e.target === fenetre && fenetre.close()); // clic à côté

  $("#copier").addEventListener("click", async () => {
    let retour = "Message copié";
    try {
      await navigator.clipboard.writeText($("#reservation-message").textContent);
    } catch {
      getSelection().selectAllChildren($("#reservation-message"));
      retour = "Texte sélectionné, copiez-le";
    }
    $("#copier").textContent = retour;
    $("#copie-statut").textContent = retour;
  });

  // Produits et filtres

  const categories = [...new Set(PRODUITS.map((p) => p.categorie))].sort();

  function creerProduit({ nom, prix, createur, note, photo, alt, nouveau, disponible = true }) {
    const bouton = creer("button", { class: "lien", type: "button" },
      "Réserver ce produit",
      creer("span", { class: "invisible" }, ` : ${nom}`)
    );
    bouton.addEventListener("click", () =>
      ouvrirDemande({
        titre: nom,
        conditions: `${formaterPrix(prix)}. ${C.conditionsReservation}`,
        sujet: `Réservation : ${nom}`,
        phrase: `Je souhaite réserver ce produit : ${nom} (${formaterPrix(prix)}).`,
      })
    );

    return creer("li", { class: "produit" },
      photo
        ? creer("img", { src: `images/produits/${photo}`, alt, loading: "lazy", decoding: "async" })
        : creer("p", { class: "produit-sans-photo" }, "Photo à venir"),
      creer("div", { class: "produit-ligne" },
        creer("h3", {}, nom, nouveau ? creer("em", {}, " nouveau") : null),
        creer("p", { class: "produit-prix" }, formaterPrix(prix))
      ),
      creer("p", {}, note),
      createur ? creer("p", { class: "produit-createur" }, createur) : null,
      disponible ? bouton : creer("p", { class: "produit-parti" }, "Parti, on en attend")
    );
  }

  const fiches = PRODUITS.map((produit) => ({ produit, element: creerProduit(produit) }));
  $("#produits-liste").append(...fiches.map((f) => f.element));

  const boutonsFiltre = ["", ...categories].map((categorie) => {
    const bouton = creer("button", { type: "button", "aria-pressed": "false" }, categorie || "Tout");
    bouton.addEventListener("click", () => filtrer({ categorie }));
    return { categorie, bouton };
  });
  $("#filtres").append(...boutonsFiltre.map((b) => b.bouton));

  /** filtrer({}) = tout, filtrer({ categorie: "Cadeaux" }), filtrer({ createur: "Maud Ferrand" }) */
  function filtrer({ categorie = "", createur = "" }) {
    let total = 0;
    fiches.forEach(({ produit, element }) => {
      const visible =
        (!categorie || produit.categorie === categorie) && (!createur || produit.createur === createur);
      element.hidden = !visible;
      if (visible) total++;
    });
    boutonsFiltre.forEach((b) =>
      b.bouton.setAttribute("aria-pressed", String(!createur && b.categorie === categorie))
    );
    const mention = $("#filtre-createur");
    mention.hidden = !createur;
    mention.textContent = createur ? `Tout ce que fait ${createur}` : "";
    $("#resultat").textContent = `${total} produit${total > 1 ? "s" : ""} affiché${total > 1 ? "s" : ""}`;
  }
  filtrer({});
  $("#resultat").textContent = ""; // rien à annoncer au chargement

  // Créateurs

  $("#createurs-liste").append(
    ...C.createurs.map(({ nom, metier, photo, largeur, hauteur, alt, texte }) => {
      const lien = creer("a", { href: "#produits" }, `Voir ce que fait ${nom.split(" ")[0]}`);
      lien.addEventListener("click", () => filtrer({ createur: nom }));
      return creer("li", { class: "createur" },
        creer("img", { src: `images/createurs/${photo}`, alt, width: largeur, height: hauteur, loading: "lazy", decoding: "async" }),
        creer("h3", {}, nom),
        creer("p", { class: "createur-metier" }, metier),
        creer("p", {}, texte),
        PRODUITS.some((p) => p.createur === nom) ? lien : null
      );
    })
  );

  // Ateliers et nouveautés

  /** Prochaine date d'un événement, ou null s'il est passé. */
  function prochaineDate({ date, semaine, jour }) {
    const aujourdhui = lireDate(maintenant().date);
    if (date) return lireDate(date) >= aujourdhui ? lireDate(date) : null;

    const cible = C.horaires.findIndex((h) => h.jour.toLowerCase() === jour.toLowerCase());
    for (let mois = 0; mois <= 1; mois++) {
      const premier = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() + mois, 1);
      const decalage = (cible - indexDuJour(premier) + 7) % 7;
      const trouvee = new Date(premier.getFullYear(), premier.getMonth(), 1 + decalage + (semaine - 1) * 7);
      if (trouvee >= aujourdhui) return trouvee;
    }
    return null;
  }

  function creerAtelier({ titre, heure, prix, texte, quand }) {
    const jourLong = quand.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const iso = [quand.getFullYear(), quand.getMonth() + 1, quand.getDate()]
      .map((n) => String(n).padStart(2, "0")).join("-");

    const bouton = creer("button", { class: "lien", type: "button" },
      "Réserver une place", creer("span", { class: "invisible" }, ` : ${titre}`));
    bouton.addEventListener("click", () =>
      ouvrirDemande({
        titre,
        conditions: `${jourLong[0].toUpperCase()}${jourLong.slice(1)}, ${heure}. Nous vous répondons pour confirmer votre place.`,
        sujet: `Inscription : ${titre}, ${jourLong}`,
        phrase: `Je souhaite une place pour « ${titre} », ${jourLong}, ${heure}.`,
      })
    );

    return creer("li", { class: "atelier" },
      creer("time", { datetime: iso },
        `${jourLong[0].toUpperCase()}${jourLong.slice(1)}`
      ),
      creer("div", {},
        creer("h3", {}, titre),
        creer("p", { class: "atelier-detail" }, `${heure}, ${prix ? formaterPrix(prix) : "gratuit"}`),
        creer("p", {}, texte),
        bouton
      )
    );
  }

  const ateliers = C.evenements
    .map((evenement) => ({ ...evenement, quand: prochaineDate(evenement) }))
    .filter((evenement) => evenement.quand)
    .sort((a, b) => a.quand - b.quand);

  $("#ateliers-liste").append(
    ...(ateliers.length
      ? ateliers.map(creerAtelier)
      : [creer("li", {}, "Les prochaines dates arrivent bientôt.")])
  );

  $("#nouveautes-liste").append(
    ...C.nouveautes.map(({ titre, texte }) =>
      creer("li", {}, creer("h3", {}, titre), creer("p", {}, texte))
    )
  );

  // Horaires et « Ouvert / Fermé »

  const plagesDuJour = (index) =>
    C.horaires[index].plages.map(([ouverture, fermeture]) => ({
      debut: enMinutes(ouverture),
      fin: enMinutes(fermeture),
    }));

  $("#horaires").append(
    ...C.horaires.map(({ jour }, index) => {
      const plages = plagesDuJour(index);
      const cellule = creer("td", {});
      if (plages.length === 0) cellule.append("Fermé");
      plages.forEach(({ debut, fin }) =>
        cellule.append(creer("span", {}, `${formaterHeure(debut)} – ${formaterHeure(fin)}`))
      );
      return creer("tr", index === maintenant().jour ? { class: "aujourdhui" } : {},
        creer("th", { scope: "row" }, jour),
        cellule
      );
    })
  );

  /** { ouvert: true, detail: « jusqu'à 19 h » } ou { ouvert: false, detail: « ouvre demain à 10 h » } */
  function statutOuverture() {
    const { jour, minutes } = maintenant();
    const enCours = plagesDuJour(jour).find((p) => minutes >= p.debut && minutes < p.fin);
    if (enCours) return { ouvert: true, detail: `jusqu’à ${formaterHeure(enCours.fin)}` };

    for (let i = 0; i <= 7; i++) {
      const suivante = plagesDuJour((jour + i) % 7).find((p) => i > 0 || p.debut > minutes);
      if (!suivante) continue;
      const quand = ["", "demain "][i] ?? `${C.horaires[(jour + i) % 7].jour.toLowerCase()} `;
      return { ouvert: false, detail: `ouvre ${quand}à ${formaterHeure(suivante.debut)}` };
    }
    return { ouvert: false, detail: "" };
  }

  function afficherStatut() {
    const { ouvert, detail } = statutOuverture();
    const mot = ouvert ? "Ouvert" : "Fermé";
    $$("[data-statut]").forEach((el) => (el.textContent = detail ? `${mot}${ouvert ? "" : ","} ${detail}` : mot));
  }
  afficherStatut();
  setInterval(afficherStatut, 60_000);

  // Newsletter
  // Sans serveur : le formulaire prépare un e-mail d'inscription. Avec un vrai
  // client, il peut être remplacé par un formulaire Brevo ou Mailchimp.

  $("#formulaire-lettre").addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    const champ = $("#lettre-email");
    const message = $("#lettre-message");
    const adresse = champ.value.trim();
    const valide = champ.validity.valid && /^\S+@\S+\.\S+$/.test(adresse);

    champ.setAttribute("aria-invalid", String(!valide));
    message.classList.toggle("erreur", !valide);
    if (!valide) {
      message.textContent = "Indiquez une adresse complète, par exemple prenom@exemple.fr.";
      return champ.focus();
    }
    message.textContent = `Votre e-mail est prêt : envoyez-le pour valider l’inscription. Rien ne s’ouvre ? Écrivez à ${C.email}.`;
    window.location.href = lienEmail(
      "Inscription à la newsletter",
      `Bonjour,\nJe souhaite recevoir la newsletter de ${C.nom} à cette adresse : ${adresse}`
    );
  });

  // Menu et en-tête

  const boutonMenu = $("#bouton-menu");
  const menu = $("#menu");
  const basculer = (ouvert) => {
    boutonMenu.setAttribute("aria-expanded", String(ouvert));
    menu.classList.toggle("ouvert", ouvert);
  };
  boutonMenu.addEventListener("click", () =>
    basculer(boutonMenu.getAttribute("aria-expanded") !== "true")
  );
  menu.addEventListener("click", (e) => e.target.closest("a") && basculer(false));
  document.addEventListener("click", (e) => !e.target.closest(".entete") && basculer(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("ouvert")) {
      basculer(false);
      boutonMenu.focus();
    }
  });

  // Données Schema.org pour Google

  const joursAnglais = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const url = $("link[rel=canonical]").href;
  const donnees = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `${url}#boutique`,
    name: C.nom,
    description: $("meta[name=description]").content,
    url,
    image: $("meta[property='og:image']").content,
    telephone: numeroInternational(C.telephone),
    email: C.email,
    priceRange: "€€",
    currenciesAccepted: "EUR",
    hasMap: lienMaps,
    address: {
      "@type": "PostalAddress",
      streetAddress: rue,
      postalCode: codePostal,
      addressLocality: ville,
      addressRegion: "Île-de-France",
      addressCountry: "FR",
    },
    openingHoursSpecification: C.horaires.flatMap(({ plages }, i) =>
      plages.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${joursAnglais[i]}`,
        opens,
        closes,
      }))
    ),
    // Seulement les vraies pages de la boutique, pas l'accueil d'Instagram
    sameAs: C.reseaux.map((r) => r.lien).filter((lien) => new URL(lien).pathname.length > 1),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Produits en boutique",
      itemListElement: PRODUITS.map((p) => ({
        "@type": "Offer",
        price: p.prix.toFixed(2),
        priceCurrency: "EUR",
        availability: `https://schema.org/${p.disponible === false ? "OutOfStock" : "InStoreOnly"}`,
        itemOffered: {
          "@type": "Product",
          name: p.nom,
          category: p.categorie,
          image: p.photo ? new URL(`images/produits/${p.photo}`, url).href : undefined,
        },
      })),
    },
  };
  const script = creer("script", { type: "application/ld+json" });
  script.textContent = JSON.stringify(donnees);
  document.head.append(script);
})();
