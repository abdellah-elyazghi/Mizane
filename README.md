<p align="center">
  <img src="assets/icon.png" alt="Logo Mizane : une balance, un code-barres et une feuille" width="150">
</p>

<h1 align="center">Mizane · ميزان</h1>

<p align="center"><b>Une appli mobile qui pèse ce que vous mangez et ce que vous dépensez : scan de code-barres, catalogue hors ligne, exercices et bilan du jour.</b></p>

<p align="center">
  Projet de développement mobile (React Native) · EMSI Campus Casa Anfa · 4IIRA G1 · 2026-2027
</p>

<p align="center">
  <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo%20SDK-58-000020?logo=expo">
  <img alt="React Native 0.88" src="https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=white">
  <img alt="Tests : 93 réussis" src="https://img.shields.io/badge/tests-93%20r%C3%A9ussis-2F6B4F">
  <img alt="Version 1.2.0" src="https://img.shields.io/badge/version-1.2.0-D9622B">
  <img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-lightgrey">
</p>

---

*Mizane* veut dire « balance » en arabe et en darija. L'application met en balance ce que vous consommez (repas, eau) et ce que vous brûlez (exercices), jour après jour.

```
Scanner un code-barres ──► Open Food Facts ──► fiche produit ──► journal du jour
Chercher « tajine »    ──► catalogue hors ligne (sans réseau) ──┘        │
Choisir un exercice    ──► calories brûlées estimées ───────────────────►│
                                                                         ▼
                                   Bilan du jour · corps 3D · historique · exports
```

Tout est enregistré **sur le téléphone** : il n'y a pas de serveur Mizane. Le journal fonctionne sans connexion.

| Aujourd'hui | Historique | Exercices |
|---|---|---|
| <img src="docs/captures/aujourdhui.png" width="240" alt="Écran Aujourd'hui : calories, macros, eau et corps en 3D"> | <img src="docs/captures/historique.png" width="240" alt="Écran Historique : calories et macros sur 7 jours"> | <img src="docs/captures/exercices.png" width="240" alt="Écran Exercices : recherche dans le catalogue"> |

*Captures de la version web, avec les données de démonstration de l'application.*

## Ce que fait Mizane

| Zone | Ce que l'on peut faire |
|---|---|
| **Aujourd'hui** | Calories restantes, macros, sucre, sel, fibres, eau. Repas par section (petit-déjeuner, déjeuner, dîner, collation). Ajout rapide, combos, copie d'un jour entier, suppression par glissement avec confirmation. |
| **Bilan du jour** | Repas − exercices = calories nettes, avec l'état du jour : *déficit*, *objectif atteint* ou *surplus*. |
| **Corps 3D** | Une silhouette à cinq couches (peau, nerfs, muscles, organes, os) dont les zones changent de couleur selon vos objectifs. On la tourne en glissant, on **zoome** en pinçant (ou avec les boutons + / −) et on touche un organe pour son détail. |
| **Scan** | Code-barres par la caméra (avec lampe), saisie manuelle, recherche par nom, favoris et récents. Un code scanné sans réseau est récupéré au retour de la connexion. |
| **Catalogue hors ligne** | Recherche sans réseau, tolérante aux accents et aux fautes d'écriture, avec portions usuelles (verre, cuillère, part…). |
| **Exercices** | Catalogue d'exercices avec images, filtre par muscle, durée de la séance et calories brûlées estimées. |
| **Historique** | Vue *Classique* (7 / 28 jours, carte de chaleur, poids, macros par jour) et vue *Advanced* (graphiques Chart.js). |
| **Profil** | Objectifs (calculateur Mifflin-St Jeor), **rappels d'hydratation et de repas aux horaires de votre choix**, thème clair ou sombre, données de démonstration, introduction à revoir. |
| **Données** | Export CSV, export PDF, sauvegarde et restauration JSON. |

## Le catalogue hors ligne

Quand le réseau manque, Mizane cherche dans des tables embarquées. L'ordre de recherche est : cache local, puis catalogue local, puis Open Food Facts.

| Source | Contenu | État |
|---|---|---|
| Base suisse de composition des aliments V 7.1 (OSAV) | 1 216 aliments | Intégrée |
| Plats marocains (`ma:`) | 55 plats, valeurs **estimées** | Intégrée |
| Ciqual (Anses) | Table française | Tableau vide, import prévu (`scripts/import-ciqual.ps1`) |
| TMCA (HCP / FAO) | Table marocaine de composition | Tableau vide, import prévu |
| Open Food Facts | Produits par code-barres | En ligne |

Chaque identifiant porte un préfixe (`swiss:`, `ma:`, `ciqual:`, `tmca:`) qui permet de retrouver la source et son attribution.

## Comment sont calculées les valeurs

| Valeur | Méthode |
|---|---|
| Objectifs | Formule de Mifflin-St Jeor, multipliée par le niveau d'activité, puis répartition en macros selon le plan |
| Calories brûlées | `MET × poids (kg) × durée (h)`. MET : force 5, cardio 8, boxe 9, marche 3,5, étirements 2,5 |
| État du jour | *déficit* s'il reste plus de 150 kcal, *surplus* si l'on dépasse de plus de 150 kcal, sinon *objectif atteint* |
| Couleur d'une zone 3D | vert à 85 % de l'objectif ou plus, orange de 45 % à 84 %, neutre en dessous, rouge au-delà de 105 % pour une limite |

Ce sont des **estimations**, pas des mesures médicales.

## Démarrer

Prérequis : Node.js 20 ou plus.

```bash
git clone https://github.com/abdellah-elyazghi/Mizane.git
cd Mizane
npm install
npx expo start
```

| Pour tester | Comment |
|---|---|
| Sur téléphone avec **Expo Go** | Scanner le QR code. Téléphone et PC sur le **même Wi-Fi**, sinon `npx expo start --tunnel` |
| Version **web** | `npx expo start --web` (les notifications ne fonctionnent pas sur le web) |
| **APK Android** complet | `npx eas-cli@latest build --platform android --profile preview` (compte Expo requis) |

Expo Go ne permet pas de tout tester : les rappels, par exemple, sont limités sur Android. L'APK contient tous les modules natifs.

Aucun compte n'est fourni : créez-en un dans l'appli (local à votre téléphone), puis **Profil → Charger des données de démo** pour remplir 7 jours d'exemples.

## La démo en 4 minutes

1. **Créer un compte**, puis charger les données de démo dans le Profil.
2. **Scanner** un produit, ou taper « harira » dans la recherche en mode avion : le catalogue répond sans réseau.
3. **Ajouter un exercice** dans l'onglet Exercices : la séance et le bilan du jour apparaissent dans Aujourd'hui.
4. **Ouvrir le corps 3D**, changer de couche, zoomer avec les doigts ou les boutons + / −.
5. **Historique → Advanced** pour les graphiques, puis **Profil → Exporter en PDF**.

## Tests

```bash
npm test
```

**93 tests dans 19 suites** : validation, authentification, calculs nutritionnels, API, sauvegarde, graphique des macros, rapport PDF, À propos, copie de repas, catalogue hors ligne, portions, recherche produit, état global, export CSV, micronutriments, couleurs de la vue 3D, horaires des rappels. Une intégration continue (GitHub Actions) les lance, avec `npm run check:imports`, à chaque pull request vers `main`.

Les exercices, le bilan du jour et la vue Analytics sont vérifiés par les tests manuels 42 à 47 de [`docs/RAPPORT_TESTS.md`](docs/RAPPORT_TESTS.md), pas encore par des tests automatiques.

## Sécurité et vie privée

- Les mots de passe ne sont jamais stockés en clair : sel aléatoire par compte, puis SHA-256.
- Après 5 mots de passe erronés, la connexion est bloquée 5 minutes.
- La session est gardée dans le stockage sécurisé du téléphone (SecureStore).
- Seul le code-barres (ou le texte cherché) est envoyé à Open Food Facts.
- Supprimer un compte efface aussi toutes ses données.
- Le dépôt ne contient aucune clé. Les fichiers `.env` sont ignorés par Git.

Politique complète : [`SECURITY.md`](SECURITY.md).

## Technologies

React Native, JavaScript, React Navigation 7 (stack + onglets), Context API + `useReducer`, AsyncStorage et SecureStore, API REST (Open Food Facts, free-exercise-db), caméra (`expo-camera`), notifications locales, `react-native-svg`, WebView pour la vue 3D (three.js) et les graphiques (Chart.js), PDF (`expo-print`, `expo-sharing`), Jest, GitHub Actions, EAS Build.

```mermaid
flowchart LR
  UI[Écrans React Navigation] --> CTX[Context + useReducer]
  CTX --> STO[(AsyncStorage / SecureStore)]
  UI --> OFF[Open Food Facts]
  UI --> EXO[free-exercise-db]
  UI --> CAT[Catalogue local JSON]
  UI --> WV[WebView : corps 3D et Chart.js]
```

## Organisation du dépôt

```
App.js                point d'entrée (providers)
src/navigation/       React Navigation (connexion, onglets, scan, modales)
src/screens/          écrans
src/components/       composants (today/, scan/, profile/, history/)
src/context/          Auth, Nutrition (reducer), Thème
src/services/         Open Food Facts, API exercices, notifications
src/hooks/            recherche produit, file d'attente hors ligne
src/utils/            calculs, bilan du jour, sauvegarde, PDF, graphiques
src/data/             catalogues hors ligne (JSON)
body3d/               source de la scène 3D, empaquetée par scripts/build-body3d.js
scripts/              outils (build 3D, Chart.js, vérification des imports, import Ciqual)
__tests__/            tests Jest
docs/                 documentation (utilisateur, technique, tests, équipe, réunions)
```

Documentation : [guide utilisateur](docs/USER_GUIDE.md) · [documentation technique](docs/TECHNICAL.md) · [rapport de tests](docs/RAPPORT_TESTS.md) · [équipe et suivi](docs/EQUIPE.md)

## Limites

- Les comptes sont **locaux** : pas de récupération de mot de passe, pas de synchronisation entre appareils. SHA-256 salé convient à un projet pédagogique ; une application commerciale utiliserait un algorithme lent (bcrypt, argon2) côté serveur.
- Les **séances d'exercice** sont stockées sous une clé commune à tous les comptes de l'appareil, et ne sont pas encore incluses dans la sauvegarde JSON ni dans les exports.
- Le catalogue d'exercices demande une connexion internet.
- Les tables Ciqual et TMCA sont vides pour l'instant. Les valeurs des plats marocains sont des estimations.
- Les données Open Food Facts viennent de contributeurs bénévoles : certains produits sont incomplets.
- La vue 3D demande WebGL ; sinon un dessin SVG la remplace.
- Conçue d'abord pour Android (APK via EAS). Un build iPhone demande un compte Apple Developer payant et n'a pas été fait.

## Équipe

| Membre | GitHub | Rôle |
|---|---|---|
| Abdellah El Yazghi | [@abdellah-elyazghi](https://github.com/abdellah-elyazghi) | Chef de groupe : navigation, authentification, Profil, exports, documentation |
| Achraf Nasser-eddine | [@achrafnassereddine](https://github.com/achrafnassereddine) | Scan, API Open Food Facts, catalogue hors ligne, intégration continue |
| Bilal Dafir | [@bilaldafir](https://github.com/bilaldafir) | Aujourd'hui, Historique, exercices, bilan du jour, graphiques |

Module encadré par **Mme Fatima Zahra Fagroud**. Le détail des tâches, des pull requests et des réunions est dans [`docs/EQUIPE.md`](docs/EQUIPE.md).

**Travail en équipe** : une branche par fonction (`feat/…`), une pull request vers `main`, jamais de push direct.

## Données et licence

Données produits : © Open Food Facts contributors, licence [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Base suisse des aliments : OSAV. Catalogue d'exercices : [free-exercise-db](https://github.com/yuhonas/free-exercise-db). Code sous licence MIT ([`LICENSE`](LICENSE)).

Projet pédagogique : les valeurs nutritionnelles et les calories brûlées sont indicatives et ne remplacent pas l'avis d'un professionnel de santé.
