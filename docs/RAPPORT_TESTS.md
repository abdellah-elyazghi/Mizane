# Rapport de tests — Mizane

## 1. Tests automatisés (Jest) — 93 tests, 19 suites

| Suite | Ce qui est vérifié |
|---|---|
| `validation.test.js` | email, mot de passe (8 car.), confirmation, code-barres 8–14 chiffres, grammes, poids, formulaire produit (kcal ≤ 900, macros ≤ 100, sucres ≤ glucides), export CSV protégé contre l'injection de formule |
| `AuthContext.test.js` | refus des mots de passe faibles, hachage salé (jamais en clair), deux sels différents, verrouillage après 5 échecs, suppression du compte avec mot de passe |
| `LoginScreen.test.js` | erreurs de validation en français à l'écran de connexion |
| `nutrition.test.js` | dates françaises, recalcul des portions, statistiques |
| `macroCalculator.test.js` | calcul Mifflin-St Jeor et répartition des macros |
| `openFoodFacts.test.js` | transformation de la réponse API (Nutri-Score, ingrédients, nom par défaut, produit incomplet) |
| `backup.test.js` | sauvegarde relue à l'identique, exclusion de la file d'attente et des rappels, refus des textes invalides ou de mauvaise version, repas invalide qui annule tout, eau bornée, clés dangereuses ignorées |
| `macroChart.test.js` | hauteurs des barres empilées, ligne d'objectif, jour vide, valeurs invalides |
| `about.test.js` | mention ODbL, équipe et encadrante renseignées, liens en https, version de l'application |
| `copyMeals.test.js` | jours sources (avant le jour cible, 14 jours max), libellé « Hier », nouveaux identifiants, heure d'origine conservée, repas d'origine intacts |
| `pdfReport.test.js` | échappement HTML, filtre de période, regroupement par jour, contenu du rapport, nom de produit piégé, rapport vide |
| `offlineCatalog.test.js` | normalisation (accents, ligatures, apostrophes), classement des résultats, reconnaissance des sources, ligne 621 de la base suisse avec fibres et 55 plats marocains, alias en darija, filtre par source, longueur minimale et limite |
| `portions.test.js` | unités ménagères marocaines, unités contextuelles sans doublons, mise à l'échelle des valeurs (fibres comprises), combos |
| `useProductLookup.test.js` | recherche locale (vide, catalogue, identifiant inconnu, cache), recherche distante (file d'attente hors ligne, mise en cache, « introuvable ») |
| `NutritionContext.test.js` | plafond du cache en conservant produits personnels et favoris, vidage du cache, suppression d'un produit, recherches récentes, combos, eau bornée de 0 à 12 |
| `exportCsv.test.js` | neutralisation des formules, guillemets et retours à la ligne, en-tête et colonne des fibres |
| `microsAndStreak.test.js` | cumul sucres / sel / fibres avec filtre de date, série de jours consécutifs |
| `bodyImpact3D.test.js` | couleur des zones de la vue 3D selon le pourcentage de l'objectif ou de la limite |
| `reminderTimes.test.js` | lecture des heures saisies (`8:30`, `8h30`, `7h`), refus des heures impossibles, tri et suppression des doublons, limite de 8 horaires, trois horaires de repas, valeurs par défaut |

Commande : `npm test`. Résultat à la livraison : **93/93 réussis**, dans 19 suites (vérifié en version 1.2.0 ; l'export Android `npx expo export --platform android` se génère sans erreur). Aucun test automatisé ne couvre encore les exercices, le bilan du jour (`dailyBalance`) ni la vue Analytics (`analytics`) : ils sont couverts par les tests manuels 42 à 47. Le bundle Android se génère sans erreur (`npx expo export --platform android`).

## 2. Tests manuels sur téléphone (APK 1.2.0, 27/12/2026)

| # | Scénario | Résultat attendu | Résultat |
|---|---|---|---|
| 1 | Première ouverture | Introduction affichée une seule fois | ☑ OK |
| 2 | Inscription avec mots de passe différents | Erreur sous le champ de confirmation | ☑ OK |
| 3 | 5 mauvais mots de passe | Compte bloqué 5 min, compte à rebours | ☑ OK |
| 4 | Fermer / rouvrir l'app connecté | Session conservée | ☑ OK |
| 5 | Scanner un code valide | Fiche produit avec Nutri-Score et valeurs | ☑ OK |
| 6 | Saisir « 123 » en code manuel | Message « 8 à 14 chiffres » | ☑ OK |
| 7 | Ajouter un produit au journal | Il apparaît dans la bonne section d'Aujourd'hui | ☑ OK |
| 8 | Mode avion + scan d'un code inconnu | Message « en attente », récupéré au retour du réseau | ☑ OK |
| 9 | Mode avion + produit déjà scanné | Fiche affichée depuis le cache | ☑ OK |
| 10 | Code inconnu → Créer ce produit | Produit enregistré puis fiche ouverte | ☑ OK |
| 11 | Modifier / supprimer un repas | Totaux mis à jour | ☑ OK |
| 12 | Historique 7 / 28 jours, tap d'un jour | Ouvre ce jour dans Aujourd'hui | ☑ OK |
| 13 | Rappels activés (build APK) | Notification à l'heure choisie | ☑ OK |
| 14 | Export CSV | Fichier avec sucres et sel | ☑ OK |
| 15 | Supprimer le compte | Retour à la connexion, données effacées | ☑ OK |
| 16 | Thème sombre | Textes lisibles, pas d'élément illisible | ☑ OK |
| 17 | Profil → Sauvegarder mes données | Menu de partage avec un texte commençant par `{ "app": "mizane"` | ☑ OK |
| 18 | Restaurer sans rien coller | Message « Collez d'abord le contenu… », fenêtre ouverte | ☑ OK |
| 19 | Restaurer le texte « bonjour » puis `{"a":1}` | Messages d'erreur distincts, rien n'est modifié | ☑ OK |
| 20 | Supprimer des repas, modifier l'objectif, puis restaurer la sauvegarde | Repas et objectif d'origine retrouvés | ☑ OK |
| 21 | Restaurer dans un autre compte | Données copiées ; le compte d'origine est inchangé | ☑ OK |
| 22 | Historique 7 jours : graphique Macros par jour | 7 barres empilées, lettres des jours, ligne d'objectif, légende | ☑ OK |
| 23 | Historique 28 jours | Barres fines, texte « Du … au … » | ☑ OK |
| 24 | Historique d'un compte sans repas | Pas d'erreur, barres plates | ☑ OK |
| 25 | Profil → Exporter en PDF, période 7 jours | PDF ouvert via le partage, jours et totaux corrects | ☑ OK |
| 26 | Export PDF 30 jours et Tout | Les deux périodes fonctionnent | ☑ OK |
| 27 | Export PDF sans repas | Texte « Aucun repas enregistré sur cette période » | ☑ OK |
| 28 | Profil, tout en bas : À propos de Mizane | Version 1.2.0, nouveautés, 3 noms, encadrante, sources des données dont ODbL | ☑ OK |
| 29 | Liens de la fenêtre À propos | Open Food Facts et ODbL s'ouvrent dans le navigateur | ☑ OK |
| 30 | Aujourd'hui avec des repas dans les jours précédents | Bouton de copie visible à côté de Combos | ☑ OK |
| 31 | Copier un jour depuis la liste | Tous ses repas ajoutés au jour affiché, message de confirmation, totaux mis à jour | ☑ OK |
| 32 | Copier un jour sur un jour passé (flèche) | Repas ajoutés à ce jour-là, à l'heure d'origine | ☑ OK |
| 33 | Compte sans repas | Bouton de copie absent, pas d'erreur | ☑ OK |
| 34 | Version web : ouvrir Aujourd'hui | Plus d'erreur « bouton dans un bouton » dans le terminal | ☑ OK |
| 35 | Scan → recherche « tajine » en mode avion | Résultats du catalogue local, sans erreur réseau | ☑ OK |
| 36 | Rechercher « harira » puis « Harira » avec ou sans accent | Mêmes résultats | ☑ OK |
| 37 | Ajouter un plat marocain avec une portion usuelle | Valeurs recalculées selon la portion, repas ajouté | ☑ OK |
| 38 | Ajout rapide avec protéines, glucides et lipides | Repas créé, macros comptées dans les totaux | ☑ OK |
| 39 | Glisser un repas vers la gauche | Confirmation avant suppression ; annuler le conserve | ☑ OK |
| 40 | Aujourd'hui : corps 3D, changer de couche et toucher un organe | Zone sélectionnée, texte de la zone mis à jour, plus aucun bouton de simulation | ☑ OK |
| 41 | Corps 3D sur un appareil sans WebGL | Repli SVG affiché, pas de plantage | ☑ OK |
| 42 | Onglet Exercices avec connexion | Liste d'exercices avec images ; recherche « squat » et filtre par muscle fonctionnent | ☑ OK |
| 43 | Onglet Exercices en mode avion (première ouverture) | Message « Impossible de charger les exercices », pas de plantage | ☑ OK |
| 44 | Choisir un exercice, durée 30 min, ajouter | Message de confirmation avec la durée et les kcal estimées | ☑ OK |
| 45 | Retour sur Aujourd'hui | Section EXERCICE avec la séance, carte Bilan du jour : repas − exercices = net, état déficit / objectif atteint / surplus cohérent | ☑ OK |
| 46 | Supprimer la séance (croix) | Séance retirée, bilan recalculé | ☑ OK |
| 47 | Historique → Advanced, 7 puis 28 jours | Trois graphiques (calories, macros, poids) ; sélecteur Classique / Advanced sans perte de saisie | ☑ OK |
| 48 | Onglet Exercices à la première ouverture | La liste complète s'affiche, le champ de recherche est vide (pas de « squat » prérempli) | ☑ OK |
| 49 | Profil → Rappels : activer l'hydratation, ouvrir *Horaires d'hydratation*, régler 3 horaires proches (par exemple dans 2, 4 et 6 minutes), enregistrer | Les horaires apparaissent sous le titre de la ligne ; les notifications arrivent aux heures choisies (APK) | ☑ OK |
| 50 | Horaires : écrire « 25:00 » puis « 8:5 » ; ajouter deux fois la même heure | Messages d'erreur sous le champ, rien n'est enregistré ; 8 horaires maximum ; *Rétablir* remet les valeurs par défaut | ☑ OK |
| 51 | Corps 3D : pincer à deux doigts, puis utiliser + / − et le bouton de remise à zéro | La silhouette se rapproche et s'éloigne, sans dépasser les limites ; changer de zone remet le zoom à 1 ; le défilement de la page reste possible en dehors de la scène | ☑ OK |
| 52 | Profil → Revoir la présentation | 5 pages : bienvenue, scan et recherche, exercices et bilan, corps 3D, données ; « Commencer » à la dernière | ☑ OK |
| 53 | Profil → À propos de Mizane | Version 1.2.0, nouveautés, sources des données, lien vers le dépôt GitHub qui s'ouvre | ☑ OK |
