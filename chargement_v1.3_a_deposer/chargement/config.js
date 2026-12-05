/*
  ÉCRAN DE CHARGEMENT ANDROMÈDE — RÉGLAGES
  Modifier ce fichier pour changer les diapos, les astuces et les textes.
  Si ce fichier est cassé (virgule oubliée…), l'écran utilise config_secours.js.
  Garder les guillemets droits " et une virgule après chaque élément sauf le dernier.
*/
window.CHARGEMENT_CONFIG = {
  Version: "V1.3",

  NomServeur: "ANDROMÈDE",
  SousTitre: "STAR WARS RP — GUERRE DES CLONES",

  // Logo : le casque. Remplacer le fichier img/helmet.png suffit.
  Logo: "img/helmet.png",

  // Discord affiché en haut à droite ("" pour le cacher).
  Discord: "https://discord.gg/SUtCA7As2j",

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
      texte: "Le serveur Clone Wars RP qui vous fait participer à son développement et à son histoire. Bienvenue dans votre premier chapitre.",
      image: "diapos/01.jpg"
    },
    {
      etiquette: "LES RÉGIMENTS",
      titre: "Choisissez votre unité",
      texte: "501st, 212th, 104th, Marine Républicaine, Shock et Jedi : des régiments indépendants et complémentaires.",
      image: "diapos/02.jpg"
    },
    {
      etiquette: "PREMIERS PAS",
      titre: "Les touches utiles",
      texte: "F4 : métier et personnage. Menu C : vos tenues enregistrées. TAB : liste des joueurs. /hud : réglages de l'affichage. !bind : vos touches.",
      image: "diapos/03.jpg"
    },
    {
      etiquette: "LES OPÉRATIONS",
      titre: "Chaque mission se prépare",
      texte: "Vous participez à des campagnes, souvent derrière les lignes séparatistes, pour infliger le plus de dégâts possible. Vous restez sur une même planète plusieurs jours pour accomplir vos objectifs.",
      image: "diapos/04.jpg"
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
