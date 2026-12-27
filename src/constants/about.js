// Informations affichées dans l'écran « À propos » : modifiez-les ici, pas dans l'écran.

export const SCHOOL = {
  name: 'EMSI — Campus Casa Anfa',
  classe: '4IIRA G1',
  year: '2026-2027',
  module: 'Développement mobile (React Native)',
};

export const SUPERVISOR = 'Mme Fatima Zahra Fagroud';

export const TEAM = [
  { name: 'Abdellah El Yazghi', role: 'Chef de groupe' },
  { name: 'Achraf Nasser-eddine', role: 'Développeur' },
  { name: 'Bilal Dafir', role: 'Développeur' },
];

export const TAGLINE = 'Votre balance nutritionnelle et sportive';

export const LINKS = {
  openFoodFacts: 'https://world.openfoodfacts.org',
  odbl: 'https://opendatacommons.org/licenses/odbl/1-0/',
  exerciseDb: 'https://github.com/yuhonas/free-exercise-db',
  sourceCode: 'https://github.com/abdellah-elyazghi/Mizane',
  securityPolicy: 'https://github.com/abdellah-elyazghi/Mizane/security/policy',
};

// Nouveautés de la version en cours, affichées dans « À propos ».
export const WHATS_NEW = [
  'Exercices : un catalogue avec recherche et filtre par muscle, et les calories brûlées estimées.',
  'Bilan du jour : repas moins exercices, avec l’état du jour (déficit, objectif atteint, surplus).',
  'Corps 3D : zoom par pincement ou boutons + / −.',
  'Rappels : choisissez vos propres horaires d’hydratation et de repas.',
  'Historique : vue Advanced avec des graphiques Chart.js (calories, macros, poids).',
  'Catalogue hors ligne : recherche sans réseau dans les aliments suisses et 55 plats marocains.',
  'Données : export PDF, sauvegarde et restauration JSON, copie d’un jour entier.',
];

export const DATA_CREDITS = [
  'Produits : Open Food Facts (licence ODbL).',
  'Aliments génériques : base suisse de composition des aliments V 7.1 (OSAV).',
  'Plats marocains : valeurs estimées par l’équipe.',
  'Exercices : catalogue free-exercise-db.',
];

export const OPEN_FOOD_FACTS_CREDIT =
  'Les données produits viennent d’Open Food Facts, base collaborative libre. © Open Food Facts contributors, licence ODbL (Open Database License). Les valeurs nutritionnelles sont données à titre indicatif.';

export const PRIVACY_POINTS = [
  'Vos données restent sur votre téléphone : il n’y a pas de serveur Mizane.',
  'Vos séances d’exercice restent aussi sur votre téléphone.',
  'Les mots de passe ne sont jamais stockés en clair : ils sont salés puis hachés (SHA-256).',
  'La session est gardée dans le stockage sécurisé du téléphone.',
  'Après 5 mots de passe erronés, la connexion est bloquée 5 minutes.',
  'Seul le code-barres d’un produit (ou le texte cherché) est envoyé à Open Food Facts pour le retrouver.',
  'Le catalogue d’exercices est téléchargé depuis internet : aucune donnée personnelle n’est envoyée.',
  'Supprimer le compte efface aussi toutes ses données.',
];
