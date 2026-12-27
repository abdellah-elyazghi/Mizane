import {
  SCHOOL,
  SUPERVISOR,
  TEAM,
  LINKS,
  OPEN_FOOD_FACTS_CREDIT,
  PRIVACY_POINTS,
  WHATS_NEW,
  DATA_CREDITS,
  TAGLINE,
} from '../src/constants/about';
import appJson from '../app.json';

describe('écran À propos', () => {
  test('la mention Open Food Facts cite la licence ODbL', () => {
    expect(OPEN_FOOD_FACTS_CREDIT).toContain('Open Food Facts');
    expect(OPEN_FOOD_FACTS_CREDIT).toContain('ODbL');
  });

  test('toute l’équipe et l’encadrante sont renseignées', () => {
    expect(TEAM).toHaveLength(3);
    TEAM.forEach((m) => {
      expect(m.name.trim()).not.toBe('');
      expect(m.role.trim()).not.toBe('');
    });
    expect(SUPERVISOR).toContain('Fagroud');
    expect(SCHOOL.classe).toBe('4IIRA G1');
  });

  test('les liens sont des adresses https', () => {
    Object.values(LINKS).forEach((url) => expect(url).toMatch(/^https:\/\//));
  });

  test('l’application a un numéro de version et des points de confidentialité', () => {
    expect(appJson.expo.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(PRIVACY_POINTS.length).toBeGreaterThan(3);
  });

  test('les nouveautés et les sources de données sont renseignées', () => {
    expect(TAGLINE.trim()).not.toBe('');
    expect(WHATS_NEW.length).toBeGreaterThanOrEqual(5);
    WHATS_NEW.concat(DATA_CREDITS).forEach((line) => expect(line.trim()).not.toBe(''));
    expect(DATA_CREDITS.join(' ')).toContain('Open Food Facts');
    expect(DATA_CREDITS.join(' ')).toContain('free-exercise-db');
  });

  test('les nouveautés citent les fonctions ajoutées dans cette version', () => {
    const all = WHATS_NEW.join(' ').toLowerCase();
    ['exercices', 'bilan du jour', 'zoom', 'rappels'].forEach((word) => expect(all).toContain(word));
  });
});
