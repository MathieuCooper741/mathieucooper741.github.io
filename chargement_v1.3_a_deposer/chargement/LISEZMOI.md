# Écran de chargement Andromède — V1.3

Diaporama affiché pendant la connexion au serveur GMod : diapos en fondu, logo et nom du serveur,
barre de chargement réelle (fichiers téléchargés, étapes de connexion traduites en français),
carte et nombre de places, astuces qui défilent, musique facultative.

Ce n'est **pas un addon GMod** : c'est une petite page web. GMod l'ouvre dans son navigateur
intégré pendant le chargement, à l'adresse donnée par `sv_loadingurl`.

## Installation

**Installé le 05/12/2026** : GitHub Pages, dépôt `MathieuCooper741/mathieucooper741.github.io`,
dossier `chargement_a_deposer/chargement/`. Adresse :
`https://mathieucooper741.github.io/chargement_a_deposer/chargement/` (dans `server.cfg` et réglée
en direct). Si le dossier est déplacé sur GitHub, changer aussi `sv_loadingurl`.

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

## Images des diapos

- Depuis la V1.3, les captures gardent **leurs vraies couleurs** : la page pose seulement un fondu
  sombre à gauche (sous le texte), en bas (sous la barre) et un peu en haut (nom, Discord).
- Les images actuelles (`diapos/01, 02, 03, 04, 06, 07.jpg`) sont encore celles de la V1.1,
  teintées en violet dans le fichier : à remplacer par de vraies captures.
- **Remplacer une image** : `python outils/preparer.py ma_capture.png diapos/01.jpg`
  (recadre en 1920 × 1080 et compresse, sans toucher aux couleurs ; Python 3 avec Pillow).
  On peut aussi déposer directement un .jpg 1920 × 1080 sous le même nom.
- `img/fond.jpg` (nébuleuse du F4) reste le fond quand une diapo n'a pas d'image.

| Diapo | Image actuelle |
|---|---|
| 01 Bienvenue | gm_marsh (V1.1, teintée) |
| 02 Les régiments | gm_mimban_v1 (V1.1, teintée) |
| 03 Premiers pas | gm_polyanishe (V1.1, teintée) |
| 04 Les opérations | gm_forest_final (V1.1, teintée) |
| 05 La menace (`06.jpg`) | gm_lonelysewer (V1.1, teintée) |
| 06 Bêta (`07.jpg`) | 212th_Ghost (V1.1, teintée) |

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
(licence OFL dans `licences/`). Barre de chargement en ligne fine, sans cadre (V1.3).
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
| `outils/preparer.py` | Prépare une capture pour les diapos (pas utilisé par la page) |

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
- 05/12/2026 (**V1.3**) : retours de Mathieu après l'essai en jeu. Cadre de la barre retiré (« trop IA,
  trop encombrant ») : une ligne fine avec étape, fichier et pourcentage ; reflet animé retiré.
  Captures en vraies couleurs : voiles sombres neutres à gauche, en bas et en haut au lieu du violet
  (images à remplacer, voir « Images des diapos »). Discord déplacé en haut à droite et agrandi
  (`discord.gg/SUtCA7As2j`) : en bas à droite, la fenêtre de téléchargement de GMod le cachait ;
  un lien cliquable n'est pas possible (GMod n'ouvre pas de lien depuis l'écran de chargement).
  Logo `img/helmet.png` fourni. `outils/etalonner.py` remplacé par `outils/preparer.py`.
