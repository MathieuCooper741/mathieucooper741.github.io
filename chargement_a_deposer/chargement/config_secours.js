/*
  ÉCRAN DE CHARGEMENT ANDROMÈDE — COPIE DE SECOURS (ne pas modifier)
  Utilisée seulement si config.js est absent ou cassé.
  Garder les guillemets droits " et une virgule après chaque élément sauf le dernier.
*/
window.CHARGEMENT_CONFIG_SECOURS = {
  Version: "V1.1",

  NomServeur: "ANDROMÈDE",
  SousTitre: "STAR WARS RP — GUERRE DES CLONES",

  // Logo : le casque. Remplacer le fichier img/helmet.png suffit.
  Logo: "img/helmet.png",

  // Discord affiché en bas à droite ("" pour le cacher).
  Discord: "",

  // Durée d'une diapo, en secondes.
  DureeDiapo: 8,

  // Musique facultative (fichier .ogg conseillé, ex. "musique/theme.ogg"). "" = pas de musique.
  // Le volume suit le réglage « volume du menu » du joueur dans GMod.
  Musique: "",
  VolumeMusique: 0.5,

  // Les diapos, dans l'ordre.
  //   etiquette : petit libellé au-dessus du titre (information, en cyan)
  //   titre     : en majuscules automatiquement
  //   texte     : une ou deux phrases
  //   image     : facultative, fichier dans diapos/ (1920 × 1080, .jpg, étalonnée façon F4 : voir LISEZMOI)
  Diapos: [
    {
      etiquette: "BIENVENUE",
      titre: "Bienvenue sur Andromède",
      texte: "Un serveur Star Wars RP pendant la Guerre des Clones. Prenez le temps de lire le règlement avant votre première patrouille.",
      image: "diapos/01.jpg"
    },
    {
      etiquette: "LES RÉGIMENTS",
      titre: "Choisissez votre unité",
      texte: "501st (Torrent, Tempest), 212th (Airborne), 104th (Devil Dogs), Marine Républicaine, Shock et Jedi : chaque unité a ses missions et sa chaîne de commandement.",
      image: "diapos/02.jpg"
    },
    {
      etiquette: "PREMIERS PAS",
      titre: "Les touches utiles",
      texte: "F4 : métier et personnage. Menu C : vos tenues enregistrées. TAB : liste des joueurs. /hud : réglages de l'affichage.",
      image: "diapos/03.jpg"
    },
    {
      etiquette: "LES OPÉRATIONS",
      titre: "Chaque mission se prépare",
      texte: "Briefing sur la table holographique, entraînement à la Citadelle, puis déploiement sur le terrain avec votre escouade.",
      image: "diapos/04.jpg"
    },
    {
      etiquette: "LES VÉHICULES",
      titre: "Blindés et chasseurs",
      texte: "AT-TE, TX-130, transports et chasseurs : les pilotes se coordonnent avec le hangar avant chaque sortie.",
      image: "diapos/05.jpg"
    },
    {
      etiquette: "LA MENACE",
      titre: "L'ennemi rôde",
      texte: "Droïdes, assassins, abordages : la base et ses soldats ne sont jamais à l'abri. Restez sur vos gardes.",
      image: "diapos/06.jpg"
    },
    {
      etiquette: "BÊTA",
      titre: "Aidez-nous à progresser",
      texte: "Le serveur est en bêta. Un bug, un souci ? Signalez-le au staff en jeu ou sur le Discord.",
      image: "diapos/07.jpg"
    }
  ],

  // Astuces qui défilent sous la barre de chargement.
  Astuces: [
    "Restez en personnage : le RP passe avant tout.",
    "Un officier vous donne un ordre ? Répondez à la radio.",
    "Les ingénieurs réparent les véhicules et les avaries de la base.",
    "Avaries, incendies, codes d'alerte : la base a besoin de chacun.",
    "En code rouge, tout le monde rejoint son poste de combat.",
    "Le règlement complet est disponible sur le Discord."
  ],
  DureeAstuce: 6
};
