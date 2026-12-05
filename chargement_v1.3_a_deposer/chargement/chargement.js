/*
  Écran de chargement Andromède — logique.
  GMod appelle tout seul les fonctions globales GameDetails, SetFilesTotal, SetFilesNeeded,
  DownloadingFile et SetStatusChanged pendant la connexion. Elles sont définies tout de suite
  (même avant la fin du chargement de la page) et gardent l'état en mémoire.
  JavaScript à l'ancienne (var, function) : l'ancien navigateur de GMod (Awesomium) ne connaît
  pas let, const, les fonctions fléchées ni les gabarits `...`.
*/
(function () {
  "use strict";

  function journal(msg) { try { console.log("[Andromède chargement] " + msg); } catch (e) {} }

  // Chargement protégé : une erreur dans une partie ne casse jamais le reste.
  function protege(nom, fn) {
    return function () {
      try { return fn.apply(this, arguments); }
      catch (e) { journal("Erreur dans " + nom + " : " + (e && e.message ? e.message : e)); }
    };
  }

  // ---------- Réglages : config.js, sinon la copie de secours ----------
  function configValide(c) { return c && typeof c === "object" && c.Diapos && c.Diapos.length; }
  var C = window.CHARGEMENT_CONFIG;
  if (!configValide(C)) {
    journal("config.js absent ou cassé : copie de secours utilisée.");
    C = window.CHARGEMENT_CONFIG_SECOURS || { Diapos: [{ etiquette: "", titre: "Andromède", texte: "" }], Astuces: [] };
  }
  function reglage(nom, defaut) { return (C[nom] !== undefined && C[nom] !== null) ? C[nom] : defaut; }

  // ---------- État reçu de GMod ----------
  var etat = {
    total: 0, restants: 0, fichier: "", statut: "", carte: "", maxJoueurs: 0,
    volume: 1, gmod: false, pourcent: 0
  };

  function $(id) { return document.getElementById(id); }
  function texte(id, t) { var el = $(id); if (el) { el.textContent !== undefined ? (el.textContent = t) : (el.innerText = t); } }

  // ---------- Traduction des statuts de GMod ----------
  var STATUTS = [
    [/starting lua/i, "DÉMARRAGE", 92],
    [/retrieving server info/i, "RÉCUPÉRATION DES INFOS DU SERVEUR", 5],
    [/sending client info/i, "ENVOI DE VOS INFORMATIONS", 10],
    [/client info sent/i, "INFORMATIONS ENVOYÉES", 12],
    [/workshop/i, "ADDONS DU WORKSHOP", 20],
    [/mounting/i, "MONTAGE DES ADDONS", 45],
    [/downloading/i, "TÉLÉCHARGEMENT", 30],
    [/extracting/i, "EXTRACTION", 35],
    [/lua/i, "CHARGEMENT DES SCRIPTS", 70],
    [/loading.*map|map.*load/i, "CHARGEMENT DE LA CARTE", 80],
    [/precach/i, "PRÉCHARGEMENT", 85],
    [/parsing/i, "LECTURE DES DONNÉES", 60],
    [/sending/i, "ENVOI", 15],
    [/connect/i, "CONNEXION", 8]
  ];

  function traduire(s) {
    for (var i = 0; i < STATUTS.length; i++) {
      if (STATUTS[i][0].test(s)) { return { libelle: STATUTS[i][1], etape: STATUTS[i][2] }; }
    }
    return { libelle: "CONNEXION EN COURS", etape: 0 };
  }

  // ---------- Affichage du chargement ----------
  var majChargement = protege("majChargement", function () {
    var t = traduire(etat.statut || "");
    var p = t.etape;
    if (etat.total > 0) {
      var fait = Math.max(0, etat.total - etat.restants);
      // Les téléchargements occupent la tranche 15 → 75 %.
      p = Math.max(p, 15 + 60 * (fait / etat.total));
    }
    etat.pourcent = Math.max(etat.pourcent, Math.min(99, Math.round(p))); // ne recule jamais
    texte("etat", etat.total > 0 && etat.restants > 0 ? "TÉLÉCHARGEMENT" : t.libelle);
    var detail = etat.fichier || etat.statut || "";
    if (etat.total > 0 && etat.restants > 0) { detail = (etat.total - etat.restants) + " / " + etat.total + "  ·  " + detail; }
    texte("fichier", detail);
    texte("pourcent", etat.pourcent + " %");
    var r = $("jauge-rempli"); if (r) { r.style.width = etat.pourcent + "%"; }
  });

  var majInfos = protege("majInfos", function () {
    var bloc = $("infos-serveur"); if (!bloc) { return; }
    var h = "";
    if (etat.carte) { h += "<span>CARTE <b>" + echapper(etat.carte) + "</b></span>"; }
    if (etat.maxJoueurs) { h += "<span>PLACES <b>" + etat.maxJoueurs + "</b></span>"; }
    bloc.innerHTML = h;
  });

  function echapper(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // ---------- Fonctions appelées par GMod ----------
  window.GameDetails = protege("GameDetails", function (nomServeur, urlServeur, carte, maxJoueurs, steamid, gamemode, volume, langue) {
    etat.gmod = true;
    etat.carte = carte || "";
    etat.maxJoueurs = parseInt(maxJoueurs, 10) || 0;
    if (volume !== undefined && !isNaN(parseFloat(volume))) { etat.volume = parseFloat(volume); }
    majInfos(); reglerVolume();
  });
  // GMod donne le total avant le nombre restant : tant que le restant n'est pas connu, tout reste à faire.
  window.SetFilesTotal = protege("SetFilesTotal", function (n) {
    etat.gmod = true; etat.total = parseInt(n, 10) || 0;
    if (!etat.restantsConnu) { etat.restants = etat.total; }
    majChargement();
  });
  window.SetFilesNeeded = protege("SetFilesNeeded", function (n) {
    etat.gmod = true; etat.restantsConnu = true; etat.restants = parseInt(n, 10) || 0; majChargement();
  });
  window.DownloadingFile = protege("DownloadingFile", function (f) {
    etat.gmod = true;
    etat.fichier = String(f || "").replace(/^.*[\\\/]/, ""); // nom du fichier seul
    majChargement();
  });
  window.SetStatusChanged = protege("SetStatusChanged", function (s) {
    etat.gmod = true; etat.statut = String(s || ""); etat.fichier = ""; majChargement();
  });

  // ---------- Échelle : 1 rem = S(16) ----------
  var echelle = protege("echelle", function () {
    var w = window.innerWidth || document.documentElement.clientWidth || 1920;
    var h = window.innerHeight || document.documentElement.clientHeight || 1080;
    var s = Math.min(w / 1920, h / 1080);
    document.documentElement.style.fontSize = Math.max(8, 16 * s) + "px";
  });

  // ---------- Diapos ----------
  var diapos = [];
  var indexDiapo = -1;
  var images = [];

  var preparerDiapos = protege("preparerDiapos", function () {
    diapos = C.Diapos || [];
    var fond = $("fond"), reperes = $("reperes");
    for (var i = 0; i < diapos.length; i++) {
      var d = diapos[i] || {};
      var div = document.createElement("div");
      div.className = "image";
      fond.appendChild(div);
      images.push(div);
      if (d.image) { chargerImage(div, d.image); }
      var r = document.createElement("div");
      r.className = "repere";
      reperes.appendChild(r);
    }
    if (diapos.length < 2) { reperes.style.display = "none"; }
  });

  // L'image n'est posée que si elle existe : sinon la diapo garde le fond de la charte.
  function chargerImage(div, src) {
    var img = new Image();
    img.onload = function () { div.style.backgroundImage = "url('" + src.replace(/'/g, "%27") + "')"; };
    img.onerror = function () { journal("Image introuvable : " + src); };
    img.src = src;
  }

  var montrerDiapo = protege("montrerDiapo", function (n) {
    if (!diapos.length) { return; }
    n = ((n % diapos.length) + diapos.length) % diapos.length;
    var contenu = $("diapo-contenu");
    var reps = $("reperes").childNodes;
    for (var i = 0; i < images.length; i++) {
      images[i].className = (i === n) ? "image visible" : "image";
      if (reps[i]) { reps[i].className = (i === n) ? "repere actif" : "repere"; }
    }
    // Le texte sort en fondu, change, puis revient en glissant de 30 px.
    contenu.className = "";
    setTimeout(protege("texteDiapo", function () {
      var d = diapos[n] || {};
      texte("etiquette", d.etiquette || "");
      texte("titre", d.titre || "");
      texte("texte", d.texte || "");
      // Petit délai pour que le navigateur reparte de la position de départ.
      setTimeout(function () { contenu.className = "visible"; }, 30);
    }), indexDiapo < 0 ? 0 : 320);
    indexDiapo = n;
  });

  // ---------- Astuces ----------
  var indexAstuce = -1;
  var astuceSuivante = protege("astuceSuivante", function () {
    var liste = C.Astuces || [];
    var bloc = $("ligne-astuce");
    if (!liste.length) { if (bloc) { $("astuce-libelle").style.display = "none"; } return; }
    var el = $("astuce");
    el.className = "cache";
    setTimeout(function () {
      indexAstuce = (indexAstuce + 1) % liste.length;
      texte("astuce", liste[indexAstuce]);
      el.className = "";
    }, indexAstuce < 0 ? 0 : 300);
  });

  // ---------- Musique (facultative) ----------
  var audio = null;
  function reglerVolume() {
    if (audio) { audio.volume = Math.max(0, Math.min(1, reglage("VolumeMusique", 0.5) * etat.volume)); }
  }
  var lancerMusique = protege("lancerMusique", function () {
    var src = reglage("Musique", "");
    if (!src) { return; }
    audio = document.createElement("audio");
    audio.src = src; audio.loop = true;
    reglerVolume();
    var p = audio.play && audio.play();
    if (p && p["catch"]) { p["catch"](function () { journal("Musique refusée par le navigateur."); }); }
  });

  // ---------- Démonstration (dans un navigateur normal, hors GMod) ----------
  var demo = protege("demo", function () {
    journal("Pas de GMod détecté : démonstration.");
    window.GameDetails("Andromède", "", "rp_alin_svn", 64, "", "starwarsrp", 1, "fr");
    window.SetStatusChanged("Retrieving server info...");
    var total = 240, restants = 240, i = 0;
    var fichiers = ["materials/andromede/panneau.png", "sound/andromede_defcon/alerte_rouge.mp3", "models/guard/pm_protocol_guard.mdl", "resource/fonts/orbitron.ttf"];
    setTimeout(function () {
      window.SetStatusChanged("Workshop Complete");
      window.SetFilesTotal(total); window.SetFilesNeeded(restants);
      var t = setInterval(function () {
        restants = Math.max(0, restants - 3);
        window.DownloadingFile(fichiers[i++ % fichiers.length]);
        window.SetFilesNeeded(restants);
        if (!restants) { clearInterval(t); window.SetStatusChanged("Starting Lua..."); }
      }, 180);
    }, 1500);
  });

  // ---------- Démarrage ----------
  var demarrer = protege("demarrer", function () {
    echelle();
    window.onresize = echelle;

    texte("nom", reglage("NomServeur", "ANDROMÈDE"));
    texte("soustitre", reglage("SousTitre", ""));
    texte("version", reglage("Version", ""));
    var logo = $("logo");
    logo.onerror = function () { logo.style.display = "none"; journal("Logo introuvable : " + logo.src); };
    logo.src = reglage("Logo", "img/helmet.png");

    var discord = reglage("Discord", "");
    // Affiché sans « https:// » : plus court à lire et à taper. GMod ne laisse pas l'écran de
    // chargement ouvrir un lien, d'où une adresse lisible plutôt qu'un lien.
    if (discord) {
      var court = String(discord).replace(/^https?:\/\//i, "").replace(/\/$/, "");
      $("discord").innerHTML = "REJOINDRE LE DISCORD<b>" + echapper(court) + "</b>";
    }

    preparerDiapos();
    montrerDiapo(0);
    var duree = Math.max(3, parseFloat(reglage("DureeDiapo", 8)) || 8) * 1000;
    setInterval(function () { montrerDiapo(indexDiapo + 1); }, duree);

    astuceSuivante();
    setInterval(astuceSuivante, Math.max(3, parseFloat(reglage("DureeAstuce", 6)) || 6) * 1000);

    majInfos(); majChargement();
    lancerMusique();

    // Démonstration seulement hors du jeu (navigateur normal) ou avec ?demo=1 : jamais de fausse barre en jeu.
    var dansGmod = /Awesomium|GMod/i.test(navigator.userAgent || "");
    var forceDemo = /[?&]demo=1/.test(window.location.search);
    if (forceDemo) { demo(); }
    else if (!dansGmod) { setTimeout(function () { if (!etat.gmod) { demo(); } }, 2500); }
  });

  if (document.readyState === "complete" || document.readyState === "interactive") { setTimeout(demarrer, 0); }
  else { document.addEventListener("DOMContentLoaded", demarrer, false); }
})();
