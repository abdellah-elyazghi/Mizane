# Équipe et suivi du projet — Mizane

**Établissement** : EMSI — Campus Casa Anfa · **Classe** : 4IIRA G1 · **Année** : 2026-2027
**Module** : Développement mobile (React Native) · **Encadrante** : Mme Fatima Zahra Fagroud
**Dépôt GitHub (public)** : https://github.com/abdellah-elyazghi/Mizane
**Projet Expo** : organisation `abdo05s-team` (projet `mizane`)

## Membres

| Membre | GitHub | Expo | Rôle | Responsabilités principales |
|---|---|---|---|---|
| Abdellah El Yazghi | abdellah-elyazghi | abdo05 | Chef de groupe | Coordination, navigation, authentification, Profil, export et sauvegarde des données, documentation |
| Achraf Nasser-eddine | achrafnassereddine | buggyeater | Développeur | Scan, fiche produit, création de produit, API Open Food Facts, catalogue hors ligne, intégration continue |
| Bilal Dafir | bilaldafir | bilaldafir | Développeur | Aujourd'hui, Historique, modification d'un repas, tests, exercices et bilan du jour, vue Analytics (Chart.js) |

> Les responsabilités ci-dessus sont la répartition prévue. Modifiez-la si, dans les faits, quelqu'un a travaillé sur autre chose : la fiche doit refléter ce qui a vraiment été fait.

## Fiche de tâches par étudiant

Consigne du cours : chaque membre doit pouvoir expliquer tout le code qu'il présente. Colonne « Commits » : à remplir avec `git log --author="nom" --oneline`.

### Abdellah El Yazghi
| Tâche | Fichiers | Dates | Commits |
|---|---|---|---|
| Navigation (stack + onglets) | `src/navigation/RootNavigator.js` | 21/12/2026 | `96d6898` |
| Authentification (inscription, connexion, session, verrouillage) | `src/context/AuthContext.js`, `src/screens/LoginScreen.js`, `RegisterScreen.js` | 21/12/2026 | `96d6898` |
| Introduction | `src/screens/IntroScreen.js` | 21/12/2026, 27/12/2026 | `96d6898`, `318f7a4` |
| Profil (objectifs, rappels, suppression du compte) | `src/screens/ProfileScreen.js`, `src/components/profile/*` | 21/12/2026, 27/12/2026 | `96d6898`, `318f7a4` |
| Sauvegarde et restauration JSON | `src/utils/backup.js`, `src/components/profile/RestoreModal.js`, `DataSection.js` | 22/12/2026 | `6b07d3f` |
| Graphique des macros par jour | `src/utils/macroChart.js`, `src/components/MacroChart.js` | 22/12/2026 | `eb6c4fd` |
| Export PDF du profil et des repas | `src/utils/pdfReport.js`, `src/components/profile/PdfExportModal.js` | 22/12/2026 | `8cf8769` |
| Écran À propos | `src/components/profile/AboutModal.js`, `src/constants/about.js` | 22/12/2026, 27/12/2026 | `9e32304`, `a869586`, `318f7a4` |
| Copie d'un jour entier | `src/utils/copyMeals.js`, `src/components/today/CopyDayModal.js` | 22/12/2026 | `f7e37c0`, `a869586` |
| Réparation de `main` après l'écrasement de la PR n°6 (PR n°10) | 24 fichiers (voir la PR) | 23/12/2026 | `79423c8` |
| Version 1.2.0 : zoom du corps 3D, rappels aux horaires choisis, introduction et À propos mis à jour | `body3d/scene.js`, `src/components/profile/ReminderTimesModal.js`, `src/utils/reminderTimes.js`, `src/screens/IntroScreen.js`, `src/constants/about.js` | 27/12/2026 | `318f7a4` |
| Configuration EAS / Expo, SECURITY.md, documentation | `eas.json`, `app.json`, `SECURITY.md`, `README.md`, `docs/*` | 21/12 → 27/12/2026 | `f0cd228`, `1e36117`, `dbf90e5`, `668c5ba`, `d23cf8d`, `f8527a8`, `4859aa3`, documentation : `add087a`, `98eeaa7`, `77a13fb`, `5f90e31` |

### Achraf Nasser-eddine
| Tâche | Fichiers | Dates | Commits |
|---|---|---|---|
| Scan (caméra, saisie manuelle, recherche, favoris et récents) | `src/screens/ScanScreen.js`, `src/components/scan/*` | 21/12/2026 | `0555415` |
| Fiche produit | `src/screens/ProductDetailScreen.js` |  | — |
| Création / modification de produit | `src/screens/CreateProductScreen.js` |  | — |
| Service API et file d'attente hors ligne | `src/services/openFoodFacts.js`, `src/hooks/useProductLookup.js`, `useQueueSync.js` | 22/12/2026 | `ffb1d52` |
| Correctif du scan (remise à zéro de la portion) | branche `feat/achraf-…` (PR n°1) | 21/12/2026 | `0555415` |
| Catalogue hors ligne (base suisse V7.1, plats marocains, Ciqual / TMCA), portions, recherche | `src/data/*`, `src/utils/portions.js`, `src/hooks/useProductLookup.js` | 22/12/2026 | `e153743`, `ad9b208`, `ffb1d52`, `f7506df` |
| Barre « Terminé » du clavier, suppression par glissement avec confirmation | `src/components/KeyboardDoneBar.js`, `MealRow.js` | 22/12/2026 | `1ffe291`, `8811e0e`, `f7506df` |
| Intégration continue, version 1.1.0, outils (`check-imports`) | `.github/workflows/ci.yml`, `scripts/check-imports.js`, `app.json` | 22/12/2026 | `08d9849`, `6430652`, `9041e27`, `87e8c91` |
| Validation uniforme, retours haptiques, fermeture du clavier (PR n°2) | formulaires et modales | 22/12/2026 | `834352f` |
| Accessibilité : attributs d'autofill, annonces iOS (PR n°3) | écrans de connexion et formulaires | 22/12/2026 | `ef164bb` |

### Bilal Dafir
| Tâche | Fichiers | Dates | Commits |
|---|---|---|---|
| Écran Aujourd'hui | `src/screens/TodayScreen.js`, `src/components/today/*` |  | — |
| Historique (7 / 28 jours, graphiques, poids) | `src/screens/HistoryScreen.js` |  | — |
| Modifier le repas | `src/screens/EditMealScreen.js` |  | — |
| Tests automatisés | `__tests__/*` |  | — |
| Ajout rapide avec macros, corps 3D, graphiques Chart.js | `src/components/today/QuickAddModal.js`, `BodyImpact3D.js`, `src/components/history/*` | 22/12/2026 | `833a138` |
| Exercices (catalogue, durée, calories brûlées) | `src/screens/ExercisesScreen.js`, `src/services/exercisesApi.js` | 23/12/2026 | `ef8ed6e` |
| Bilan du jour | `src/components/today/DailyBalanceCard.js`, `src/utils/dailyBalance.js` | 23/12/2026 | `ef8ed6e` |
| Onglet Historique Classique / Advanced | `src/screens/HistoryTabScreen.js`, `src/utils/analytics.js` | 23/12/2026 | `ef8ed6e` |
| Mise à jour du README (PR n°11, premier cycle complet branche → PR → fusion) | `README.md` | 23/12/2026 | `b030608` |

### Travaux fusionnés par pull request
Dates et auteurs de fusion d'après l'API GitHub (les PR n°1 à n°14 sont toutes fusionnées). Le compte d'Abdellah, d'abord `elyazghiabdellah05-code`, s'appelle maintenant `abdellah-elyazghi` : l'historique garde les deux noms.

| PR | Contenu | Fusionnée par | Date |
|---|---|---|---|
| n°1 | Correctif du scan : remise à zéro de la portion | Achraf | 22/12/2026 |
| n°2 | Validation uniforme, retours haptiques, clavier | Achraf | 22/12/2026 |
| n°3 | Accessibilité : attributs d'autofill (mots de passe, champs) | Achraf | 22/12/2026 |
| n°4 | Données nutritionnelles hors ligne (CIQUAL / TMCA), correctifs du clavier | Achraf | 22/12/2026 |
| n°5 | Ajout rapide avec macros, corps 3D et graphiques Chart.js (branche `feat/ajout-rapide-et-historique`) | Bilal | 22/12/2026 |
| n°6 | Catalogues hors ligne (base suisse, plats marocains), portions, barre clavier, suppression par glissement ; version 1.1.0 | Abdellah (PR créée par Abdellah, code d'Achraf) | 22/12/2026 |
| n°7 | Intégration continue (tests et vérification des imports sur chaque PR) | Achraf | 22/12/2026 |
| n°8 | Nettoyage natif : correctifs `expo-doctor`, permissions Android, `ios.buildNumber` | Abdellah (PR d'Achraf) | 23/12/2026 |
| n°9 | Documentation et outils : comptes du catalogue, scripts npm, import Ciqual | Achraf | 22/12/2026 |
| n°10 | **Réparation de `main`** : le commit `ef8ed6e` (poussé directement sur `main` depuis une copie du projet sans Git) avait écrasé la PR n°6 ; la réparation la restaure et conserve les exercices et le bilan du jour | Abdellah | 23/12/2026 |
| n°11 | Mise à jour du README | Bilal | 23/12/2026 |
| n°12 | Mise à jour de la documentation (exercices, bilan du jour, Analytics, tableau des PR) | Abdellah | 23/12/2026 |
| n°13 | Avant passage en public : `SECURITY.md` corrigé, `.env` ignoré, licence au nom de l'équipe | Abdellah | 25/12/2026 |
| n°14 | Dépendances vulnérables corrigées, captures d'écran ajoutées au README | Abdellah | 26/12/2026 |

Leçon retenue : un push direct sur `main` depuis une copie qui n'était pas à jour a supprimé du travail pendant plusieurs heures. D'où la règle « une branche, une pull request, jamais de push direct ».

### Total des commits
**53 commits** sur `main` au 27/12/2026 (38 commits de travail et 15 fusions de pull requests). Pour retrouver les commits d'une personne : `git log --author="nom" --oneline --no-merges`.

## Journal des réunions

Le détail de chaque réunion est dans `docs/REUNIONS.md`. Résumé :

| N° | Date | Présents | Décisions | Actions (qui / quoi / pour quand) |
|---|---|---|---|---|
| 1 | 21/12/2026 | Abdellah, Achraf, Bilal | Nom Mizane, thème « Papier vert », liste des écrans ; création du dépôt GitHub | Chacun accepte l'invitation GitHub et clone le dépôt |
| 2 | 22/12/2026 | Abdellah, Achraf, Bilal | Répartition des fonctionnalités : catalogue hors ligne, intégration continue, sauvegarde, export PDF, graphiques | Achraf : catalogues et CI · Bilal : corps 3D et Chart.js · Abdellah : sauvegarde, PDF, À propos |
| 3 | 23/12/2026 | Abdellah, Achraf, Bilal | Réparation de `main` ; règle « une branche, une PR, jamais de push direct » ; exercices et bilan du jour | Abdellah : PR n°10 · Bilal : synchroniser son dossier, README |
| 4 | 25/12/2026 | Abdellah, Achraf, Bilal | Passage du dépôt en public après contrôle de l'historique | Abdellah : SECURITY.md, `.env`, licence (PR n°13) |
| 5 | 26/12/2026 | Abdellah, Achraf, Bilal | Correction des dépendances vulnérables ; captures d'écran pour le README | Abdellah : PR n°14 |
| 6 | 27/12/2026 | Abdellah, Achraf, Bilal | Version 1.2.0 : zoom 3D, rappels réglables, introduction et À propos ; APK et mise à jour à distance | Abdellah : PR n°15, build EAS · tous : tests sur le téléphone |

> Dates reconstituées d'après les jours de commit : vérifiez les présents et le contenu de chaque réunion, ils doivent correspondre à ce qui s'est réellement passé.

## Règles de travail Git

- une branche par fonctionnalité (`feat/…`, `fix/…`) ;
- on ne pousse pas directement sur `main` : pull request, relue puis fusionnée ;
- toujours `git pull` avant de pousser (sinon le push est refusé) ;
- messages de commit clairs, au format `feat(zone): description` ou `fix(zone): description` ;
- l'e-mail `git config` doit être celui du compte GitHub, pour que les commits apparaissent sous le bon profil.

Commandes utiles pour la fiche : `git shortlog -sn --all` (nombre de commits par personne) et `git log --author="nom" --oneline`.