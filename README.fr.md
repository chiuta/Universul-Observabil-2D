# Observable Universe 2D · v5.12.4 · Flat Earth Edition™

[English](README.md) · [Română](README.ro.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version :** 6.3.4 · **Dernière mise à jour :** 2026-11-30

**État :** stable · **Hors ligne :** complet

Langues de l'interface : **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Carte 2D interactive de l'univers observable, à l'échelle logarithmique, avec 112 entrées de catalogue (111 galaxies + le fond cosmique CMB) — dans une édition satirique « Terre plate ».

**Application en ligne :** https://chiuta.github.io/Universul-Observabil-2D/

![Capture d'écran](screenshot.fr.png)

## Présentation

Une application en un seul fichier (`index.html`, canvas + JavaScript) qui affiche l'univers observable comme un disque plat, à l'échelle logarithmique, avec 111 galaxies (plus le fond CMB = 112 entrées), des horizons cosmiques et des données JWST (le catalogue de l'application est daté de mai 2026 ; record affiché : MoM-z14, z=14,44, revérifié le 11 octobre 2026). L'édition « Terre plate™ » est humoristique/satirique, et l'application comprend aussi une section qui réfute la théorie de la Terre plate et une autre sur les limites de la simulation.

## Fonctionnalités

- Navigation : zoom (molette, +/-), déplacement, réinitialisation de la vue, annulation de la navigation (Z), menu latéral.
- Couches visuelles (étiquettes, grille, anneaux, filaments, carte de chaleur, groupes gravitationnels, mode spectre, etc.), avec corrections pour le daltonisme (deutéranopie, protanopie, tritanopie, achromatopsie).
- Règle (M) : les galaxies A et B se choisissent par un clic sur la carte ou par leur nom (champs avec liste, utilisables au clavier), avec un bouton « Copier le résultat ».
- Recherche de galaxie, galaxie aléatoire, favoris (avec export CSV), export CSV des 112 entrées (111 galaxies + CMB).
- Visite guidée, Quiz cosmique avec classement local, « Puissances de 10 », comparateur d'échelle, écran partagé, simulation d'Andromède, « Le saviez-vous… », outil de mesure, statistiques.
- Bande-son adaptative (Web Audio) avec activation/désactivation et volume.
- Export PNG et impression ; permalien avec l'état complet (`#s=...`).
- Guide intégré : Intro, Navigation, Couches visuelles, Chronologie des records de distance, Terre plate, Glossaire, Questions fréquentes, Limites de la simulation, Historique des versions, Crédits et sources.
- Interface en 8 langues (RO, EN, FR, IT, ES, PT, DE, HU).
- **Langues :** le guide (10 fiches), les 112 descriptions de galaxies, les 25 « Le saviez-vous ? », les narrations de la visite, les Puissances de dix, les repères de la chronologie, le mode enseignant, le message de l'événement du 8 mai, les lignes de l'affiche A3 et les descriptions du quiz et du comparateur sont disponibles dans les 8 langues. Restent tels quels : l'historique des versions v5.8 et antérieures (conservé en anglais ; une note du guide le précise), le nom de l'application dans l'en-tête, les noms propres et les sources. Les traductions sont automatiques ; une relecture native est recommandée.
- Les étiquettes qui se chevaucheraient sont omises automatiquement (elles apparaissent à un zoom plus grand).

## Mode d'emploi

1. À la première visite, un court tutoriel apparaît ; vous pouvez le passer (« Skip tutorial »).
2. Naviguez : molette pour zoomer, glisser pour déplacer, **R** réinitialise, **Z** revient à la position précédente.
3. Ouvrez le menu ☰ ou utilisez la barre supérieure pour Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG.
4. Touches : **/** recherche, **R** réinitialisation, **L** étiquettes, **S** son, **C** comparateur d'échelle, **H** carte de chaleur, **P** export PNG, **T** visite, **M** mesure, **Q** quiz, **D** galaxie aléatoire, **F** favoris, **G** groupes gravitationnels, **N** changer de langue, **O** Powers of Ten, **X** écran partagé, **A** simulation d'Andromède, **Z** annuler la navigation, **`** menu latéral, **?** liste des raccourcis, **Échap** ferme les panneaux.
5. Langue : la touche **N** (fait défiler les langues) ou le menu de langue de la barre.
6. Daltonisme : choisissez le mode dans le panneau des couches (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Enregistrement : étoile ⭐ pour les favoris, « ⬇ Export favorites CSV », « ⬇ Export CSV (112 entries) » ou « 📸 Export PNG ».

## Confidentialité et réseau

- **Stockage local :** `localStorage` — `universul-observabil-2d.lang` (langue), `universul-observabil-2d.favs` (favoris), `universul-observabil-2d.prefs` (préférences : daltonisme, couches, son, volume), plus les scores du quiz ; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. L'application affirme que rien n'est envoyé à un serveur (elle n'a pas de backend).
- **Service worker :** le code d'un service worker issu d'un blob existe dans le fichier, mais les navigateurs refusent l'enregistrement d'un service worker depuis `blob:` ; en pratique il est inactif. L'application fonctionne hors ligne parce qu'elle est un seul fichier local, et non grâce à un cache.
- **Réseau :** je n'ai trouvé aucun appel `fetch` de données vers des services tiers. Les liens vers alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS et ESA Sky ne s'ouvrent qu'au clic. Les balises meta (Open Graph, image d'aperçu) pointent vers alexio.tf, sans effet à l'exécution.

## Remarque : édition satirique

L'édition « Terre plate™ » est satirique. Les éléments Voûte céleste, Mur de glace, « Conspiration de la NASA » et Tortue spatiale sont fictifs ; les galaxies et les distances sont celles du catalogue. En plus de l'avertissement à l'ouverture, la page affiche désormais en permanence, dans la barre supérieure (y compris sur mobile), l'étiquette « SATIRĂ · SATIRE ».

**Bandeau permanent (6.1.0).** Un bandeau fixe « PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE » est désormais toujours visible dans l'édition satirique (il ne peut pas être fermé) ; la Terre est ronde, seule la carte est plate. Il est masqué dans l'édition scientifique, qui ne contient aucun élément satirique.

## Données et sources
Les affirmations de « record » (MoM-z14, z = 14,44) sont valables **à la date du catalogue (mai 2026), revérifiées le 11 octobre 2026**, et peuvent être dépassées. Source : Naidu et al., arXiv:2505.11263 (préprint de mai 2025 ; publié dans l'Open Journal of Astrophysics, janvier 2026). L'entrée EGS-z11-R0 (mars 2026, arXiv:2603.15841 ; également rapportée par phys.org, mars 2026) n'a pas été vérifiée de façon indépendante en détail. Les distances sont des valeurs approximatives issues du catalogue de l'application (ΛCDM, Planck 2018), à visée éducative. La référence de citation ne contient plus de DOI (l'application n'en possède pas encore). Bibliographie par galaxie : en cours de complétion.

## Exécution locale / hors ligne

Téléchargez `index.html` et ouvrez-le dans un navigateur ; il fonctionne sans internet. L'application reste fonctionnelle sans internet (le service worker issu d'un blob est inactif).

## Taille des catalogues dans la série (2.0.1)

- **Chiffres.** Hub : 112 entrées (copie identique du catalogue 1D). 1D : 112. 2D : 112 (111 galaxies + l'horizon du CMB ; certains textes disent 111). 3D : 118 (« plus de 115 » dans les descriptions). Les chiffres diffèrent parce que les catalogues sont séparés, non par erreur de comptage.
- **Non unifiés.** La 3D a son propre catalogue, de structure différente (AD en heures, autres noms et graphies), ses noms ne correspondent donc que partiellement à ceux de 1D/2D. La fusion en un fichier commun n'a pas été faite : chaque application est un fichier unique hors ligne sans étape de build commune, et fusionner changerait les données de trois applications sans moyen de les valider ici. Signalé à l'auteur.
- **Conflit 1D ↔ 2D (résolu le 2026-10-28 ; sources et formules dans `docs/DISCREPANTE.md` du hub).** Les 8 distances (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) suivent désormais une seule convention dans les deux applications : d = lb = lookback(z), en Mal, ΛCDM plat Planck 2018 (H₀ = 67,4, Ωm = 0,315), avec un z confirmé par au moins 2 sources ; la 2D a repris les valeurs de la 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Le décalage vers le rouge d'Andromède (M31) est −0,001 dans les deux (M31 est décalée vers le bleu, −301 km/s). L'étiquette « Perseus (BCG IC 310) » est devenue « IC 310 (Perseus) » : IC 310 n'est pas la galaxie la plus brillante de l'amas (c'est NGC 1275, entrée distincte).

## Records JWST revérifiés (27.10.2026)

- **MoM-z14 :** z = 14,44, toujours la galaxie la plus lointaine confirmée par spectroscopie (Naidu et al., arXiv:2505.11263 ; publié dans l'Open Journal of Astrophysics, janv. 2026).
- **JADES-GS-z14-0 :** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature) ; ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), compatible. Le catalogue garde la valeur NIRSpec ; la valeur ALMA est signalée dans la description.
- **PAN-z14-1 :** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, janv. 2026) : quatrième par la distance, pas un record. Non ajoutée au catalogue (coordonnées non vérifiées), seulement mentionnée dans la note de MoM-z14.

## JWST notes in 8 languages and discrepancies (6.2.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

- The JWST notes re-checked on 27 Oct 2026 (ALMA [OIII] 88 µm for JADES-GS-z14-0, z = 14.1793; PAN-z14-1 in the MoM-z14 note) now also exist in fr/it/es/pt/de/hu as **machine translations marked in the text**; translation keys were not modified (`tests/jwst-notes.test.mjs`).
- The discrepancies against 1D (8 distances, the sign of Andromeda's z) are in a generated table: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **No value was chosen** (NED/SIMBAD unreachable in the session); the 2D values do not match the lookback computed from the catalogue's own z (the 1D ones do) — an arithmetic observation, **not a source**.
- Merging the catalogues into one shared file: not done.

## Historique / Changelog

### 6.2.2 — 2026-10-28
- Distances du catalogue alignées sur z et sur des sources (revue 4) : 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). « RXCJ0232 (Pandora) » confondait deux amas : c'est maintenant « Abell 2744 (Pandora) » (AD 3,59°, Déc −30,4°, z 0,308, 3 620 Mly ; clés de traduction renommées). Le Quintette de Stephan, NGC 4874 et Arp 220 sont vérifiés et inchangés ; NGC 1275 reste non résolu (une seule source). Détails et URL : `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Catalogue aligné sur z et sur les sources : NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mal ; le z d'Andromède est désormais −0,001 (décalage vers le bleu) ; étiquette « IC 310 (Perseus) » ; tests `tests/catalog.test.mjs` et `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- JWST notes machine-translated into 6 languages; `docs/DISCREPANTE.md`.


### 5.12.10 — 2026-10-23
- Robustesse : préférences, favoris et classement du quiz corrompus dans `localStorage` sont ignorés au lieu de bloquer l'application ; les liens #g=… aux valeurs extrêmes ou au `%` invalide ne cassent plus le rendu (zoom/pan bornés) ; la version affichée dans le titre et le Guide est de nouveau la vraie.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0 : les clés du navigateur portent désormais le préfixe de l'application (`universul-observabil-2d.lang`, `.favs`, `.prefs`) ; les anciennes (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) sont migrées automatiquement au démarrage, y compris après l'import d'une ancienne sauvegarde .fff.json. Le repli « copier le lien » n'utilise plus la boîte native du navigateur, mais un dialogue accessible dans la langue de l'interface.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4 : cibles tactiles et taille de texte minimale; cibles tactiles/texte corrigés

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2 : PBKDF2 à 600 000 itérations, protection anti-clickjacking.

### 5.12.5 — 2026-10-22
- Hors ligne pour de bon : le service worker intégré défectueux (URL blob:, qui ne peut jamais mettre la page en cache) a été remplacé par un vrai sw.js (cache d'abord avec revalidation en arrière-plan), un manifeste web et des icônes ; l'application s'ouvre désormais sans réseau après la première visite et peut être installée. Le générateur de QR est lui aussi pré-mis en cache.
- Accessibilité : la page comporte désormais exactement un H1 (la barre de titre) ; le champ de recherche de comparaison, le curseur de vitesse de la chronologie et les deux curseurs de la vue partagée ont un nom annoncé par les lecteurs d'écran (8 langues) ; les curseurs ont des cibles tactiles de 24 px.
- Les captures PNG exportées portent désormais la mention « PARODIE · Édition Terre plate™ — la Terre n'est pas plate » (dans la langue de l'interface), afin qu'une capture ne puisse pas être citée hors contexte.
- Mobile : tout le texte de l'interface fait au moins 12 px.

- 5.12.4 — 2026-10-22: les derniers noms roumains de galaxies (Voie lactée, Triangle, Cigare, Moulinet, Tourbillon, Aiguille, Œil noir, Tournesol, Antennes, Feux d'artifice, Boulet, Phénix, Lentille, Naine du Grand Chien, Horizon CMB, etc.) et les étiquettes des groupes gravitationnels sur la carte sont traduits dans les 8 langues ; les clés internes sont inchangées.
- 5.12.3 — 2026-10-22: les libellés des deux Nuages de Magellan (LMC/SMC) sont traduits dans les 8 langues (acronymes conservés) ; le titre de la barre supérieure (UNIVERS OBSERVABLE · 2D) et celui de l'export PNG suivent la langue de l'interface ; l'étiquette de satire ne répète plus le mot en fr/it/es/pt/de/hu.
- 5.12.2 — 2026-10-22: l'interface est désormais complète aussi en roumain et en anglais (barre latérale, raccourcis, bandeau défilant, infobulles et aria-label ne mélangent plus les deux langues) ; le titre de la page et les méta-descriptions suivent la langue de l'interface.

### 5.12.1 — 2026-10-19
- Le guide, les descriptions des galaxies, les « Le saviez-vous ? », la visite, les Puissances de dix, les repères de la chronologie, le mode enseignant et l'affiche A3 sont traduits en fr, it, es, pt, de, hu ; l'affirmation erronée selon laquelle ils « restent en ro/en » a été corrigée.

### 5.11.0 — 2026-10-19
- Bouton « 📏 AXE 1D ↗ » dans le panneau de la galaxie (même galaxie, langue courante) ; le permalien `#g=` accepte la garde `gn`.

### 5.10.0 — 2026-10-14
- Sauvegarde et étiquetage des données (fff-kit).

### 12 octobre 2026 — version 5.9.4
- 5.9.4 — 2026-10-12 : la version et la date de dernière mise à jour sont affichées dans l'application

### 11 octobre 2026 (troisième passage) — version 5.9.3
- Règle : correspondance partielle du nom (à Entrée/à la sortie du champ) avec un message clair lorsqu'il n'y a aucune correspondance ou plusieurs.
- Le widget de soutien se masque tant que l'avertissement initial est affiché (à 360 px il recouvrait le bouton RO/EN). CSP : hachage recalculé.

### 11 octobre 2026 (deuxième passage) — version 5.9.2
- Règle : choix des galaxies A/B par leur nom (sans clic sur la carte) et « Copier le résultat » ; les textes indiquent désormais « 111 galaxies » (+ CMB = 112 entrées) au lieu de « 112 galaxies » ; historique RO/EN dans le guide ; CSP : hachage recalculé.

### 11 octobre 2026
- Version 5.9.1 (titre, meta, JSON-LD, `VERSION`, cache SW, guide intégré — historique RO/EN).
- Correction d'un commentaire qui contenait littéralement la fermeture de la balise script : ~3 Ko de code (état des boutons de la barre mobile, piège de focus pour le tiroir) apparaissaient comme du texte dans la page et ne s'exécutaient pas ; le même défaut provoquait un défilement horizontal à 360 px.
- La règle et le toucher sur mobile trouvent la galaxie au point pressé ; étiquettes sans chevauchement ; la pastille Buy Me a Coffee ne recouvre plus la barre mobile.
- Accessibilité : `<main>`, boîte de dialogue pour l'avertissement, navigation pour le tiroir, bandeau défilant en tant que région ; axe-core 0 violation à 1280 et 360 px.
- Sécurité : les 87 attributs `on*` en ligne ont été remplacés par des gestionnaires délégués (`data-onclick` etc., interprétés sans `eval`) ; la CSP utilise un hachage SHA-256 pour le script, sans `'unsafe-inline'` dans `script-src`.
- Le pied de page affichait « 111 galaxies » contre « 112 » ailleurs : désormais « 112 entrées (111 galaxies + CMB) ».

**Sources vérifiées le 11.10.2026 :** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, le record spectroscopique actuel ; les candidats à z photométrique plus élevé restent non confirmés) ; phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licence

Apache-2.0 — voir le fichier LICENSE

## Audit

Audit : 2026-10-10 — le seul `fetch` du fichier se trouve dans le service worker issu d'un blob (cache GET, même origine ; CSP `connect-src 'self'`) ; il n'y a aucun appel de données vers des tiers. La satire est signalée explicitement à la première ouverture (« satirical and educational… The flat Earth is not »). Les données du catalogue (y compris le record JWST MoM-z14, z=14,44) proviennent du contenu de l'auteur et n'ont pas été vérifiées de façon indépendante lors de cet audit. Corrections d'accessibilité : viewport (zoom autorisé), étiquettes pour les curseurs de filtrage.

## Droits et attribution
L'application et le code appartiennent à l'auteur (licence Apache-2.0, voir `LICENSE`). Les données astronomiques proviennent de publications et de catalogues publics ; les droits sur les matériaux de tiers appartiennent à leurs titulaires, et la licence Apache-2.0 ne les couvre pas. Si vous êtes titulaire de droits ou une personne mentionnée et souhaitez une correction ou un retrait, écrivez à alexio@trom.tf ; nous répondons sous 7 jours.

## Auteur

Alexio — Alexandru-Ionuț Chiuță, contact : alexio@trom.tf. L'application crédite l'auteur avec ARES (ares.org.ro) et le Centrul StrING.

## Résumé
Une carte 2D interactive de l'univers observable en un seul fichier, à l'échelle logarithmique, avec 111 galaxies (plus le fond CMB = 112 entrées), des données JWST (catalogue daté de mai 2026), visite guidée, quiz avec classement local, Puissances de 10, écran partagé, simulation d'Andromède, modes pour daltoniens, export CSV/PNG et une « Flat Earth Edition » satirique avec guide intégré. 8 langues. Préférences stockées dans localStorage ; aucune requête de données vers des tiers. Licence Apache-2.0.

Tour 3 : 2026-10-11 — formulations « à la date du catalogue », DOI fictif supprimé du guide, étiquettes bilingues pour les curseurs de filtrage.
