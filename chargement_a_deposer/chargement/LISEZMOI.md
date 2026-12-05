# Écran de chargement Andromède — V1.2

Diaporama affiché pendant la connexion au serveur GMod : diapos en fondu, logo et nom du serveur,
barre de chargement réelle (fichiers téléchargés, étapes de connexion traduites en français),
carte et nombre de places, astuces qui défilent, musique facultative.

Ce n'est **pas un addon GMod** : c'est une petite page web. GMod l'ouvre dans son navigateur
intégré pendant le chargement, à l'adresse donnée par `sv_loadingurl`.

## Installation

1. **Déposer le dossier** `andromede_chargement` sur un hébergement web, par exemple dans le site
   Andromède sous le nom `chargement/` (à côté de `index.php`) :
   `https://<domaine>/chargement/`.
   Le site n'est pas encore en ligne ? N'importe quel hébergement de fichiers statiques convient
   (GitHub Pages, par exemple). PHP et base de données ne sont pas nécessaires.
2. **Copier le logo** : `assets/img/helmet.png` du site (ou celui d'`andromede_commun`) dans `img/helmet.png`.
   Sans ce fichier, le logo est simplement masqué.
3. Les 7 images des diapos sont fournies dans `diapos/` (captures de la communauté, étalonnées).
   Une image absente laisse la nébuleuse seule.
4. **Brancher le serveur** : dans `garrysmod/cfg/server.cfg`, ajouter
   ```
   sv_loadingurl "https://<domaine>/chargement/"
   ```
   puis redémarrer le serveur (ou taper la commande dans la console du serveur).
5. Vérifier en se connectant. Pour voir l'écran dans un navigateur normal, ouvrir
   `https://<domaine>/chargement/?demo=1` (chargement simulé).

## Fond et images (façon F4)

- `img/fond.jpg` : la nébuleuse du menu F4 (même recette que `bg.jpg` de swrp_f4 : dégradé
  nuit profonde, nuages violets, halo magenta en bas à droite, étoiles et constellation, grain),
  refaite en 1920 × 1080. Fond de toutes les diapos et de l'écran sans image.
- Chaque capture est **étalonnée** sur cette nébuleuse : passée en tons de la charte (ombres
  Nova Navy, violet, hautes lumières blanc cassé, un peu des couleurs d'origine gardées), visible
  à droite, fondue dans la nébuleuse à gauche (sous le texte) et en bas (sous la barre).
- **Ajouter une image** : `python outils/etalonner.py ma_capture.png diapos/08.jpg`
  (Python 3 avec numpy et Pillow), puis une diapo de plus dans `config.js`.

| Diapo | Capture |
|---|---|
| 01 Bienvenue | gm_marsh |
| 02 Les régiments | gm_mimban_v1 |
| 03 Premiers pas | gm_polyanishe |
| 04 Les opérations | gm_forest_final |
| 05 (plus utilisée depuis la V1.2) | gm_boreas |
| 06 La menace | gm_lonelysewer |
| 07 Bêta | 212th_Ghost |

Écartée : gm_cyberpunk_apartments (grande publicité Coca-Cola, marque réelle et hors univers).

## Réglages (`config.js`)

| Réglage | Rôle |
|---|---|
| `NomServeur`, `SousTitre`, `Version` | Textes de l'en-tête |
| `Logo` | Chemin du logo (`img/helmet.png`) |
| `Discord` | Invitation affichée en bas à droite (`""` = cachée) |
| `DureeDiapo` | Secondes par diapo (8) |
| `Diapos` | Liste : `etiquette`, `titre`, `texte`, `image` |
| `Astuces`, `DureeAstuce` | Phrases sous la barre, secondes par astuce (6) |
| `Musique`, `VolumeMusique` | Fichier `.ogg` facultatif ; volume × réglage de volume du joueur |

`config.js` cassé ou absent : l'écran démarre avec `config_secours.js` (message en console).

## Charte

Nova Navy en fond, magenta pour la barre sous le titre et la diapo active, cyan pour les
informations (étape, carte, barre de progression), blanc cassé atténué pour les textes secondaires.
Orbitron (titres en majuscules, espacement 2 à 3 px) et Rajdhani, fournies dans `polices/`
(licence OFL dans `licences/`). Cadre biseauté par texture 9-slice (`img/panneau.png`, `border-image`).
Fondus de 300 à 400 ms en décélération, texte qui glisse de 30 px. Tailles à l'échelle de l'écran
(1 rem = S(16), base 1920 × 1080). Voile sombre et ombres portées : texte lisible sur toute image.

## Technique

- Écrit pour les deux navigateurs de GMod : l'ancien (Awesomium, branche principale) et Chromium
  (branche x86-64). JavaScript ES5, préfixes `-webkit-`, pas de variables CSS ni de `clip-path`.
- Fonctions appelées par GMod : `GameDetails`, `SetFilesTotal`, `SetFilesNeeded`,
  `DownloadingFile`, `SetStatusChanged`.
- La progression ne recule jamais ; les téléchargements occupent la tranche 15 → 75 %, les étapes
  (scripts, carte, préchargement) le reste. Plafonnée à 99 % : GMod ferme l'écran à la fin.
- Chargement protégé : chaque partie est isolée, une erreur est écrite en console sans casser le reste.
- Mode démonstration seulement hors de GMod ou avec `?demo=1`.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page |
| `style.css` | Mise en page et charte |
| `chargement.js` | Diapos, astuces, barre, fonctions GMod |
| `config.js`, `config_secours.js` | Réglages et copie de secours |
| `polices/`, `img/`, `diapos/`, `licences/` | Polices, textures, nébuleuse et logo, images, licences |
| `outils/etalonner.py` | Étalonnage des captures façon F4 (pas utilisé par la page) |

## Changements

- 05/12/2026 (**V1.0**) : première version. Testé dans Chromium (1920 × 1080, 1366 × 768, 1280 × 720,
  mode démonstration, image très chargée) ; **pas encore vu dans GMod** (navigateur Awesomium).
- 05/12/2026 (**V1.1**) : demande de Mathieu : fond façon menu F4. Nébuleuse du F4 en fond
  (`img/fond.jpg`), 7 captures de la communauté étalonnées dessus (diapos 01 à 07), diapos
  LES OPÉRATIONS, LES VÉHICULES et LA MENACE ajoutées (LA BASE passe en astuce), voile allégé.
  Correctif : « Starting Lua… » affiché DÉMARRAGE (92 %) au lieu de CHARGEMENT DES SCRIPTS.
  Outil `outils/etalonner.py`. Testé dans Chromium ; pas encore vu dans GMod.
- 05/12/2026 (**V1.2**) : textes revus par Mathieu. Diapo 1 (« Le serveur Clone Wars RP qui vous fait
  participer à son développement et à son histoire… »), diapo 2 (régiments indépendants et complémentaires),
  diapo 3 (« !bind : vos touches » ajouté), diapo 4 (campagnes derrière les lignes séparatistes, plusieurs
  jours sur une même planète). Diapo LES VÉHICULES retirée (6 diapos). Invitation Discord affichée
  (`https://discord.gg/SUtCA7As2j`).
