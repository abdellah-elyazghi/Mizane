import {
  DEFAULT_HYDRATION_TIMES,
  DEFAULT_MEAL_TIMES,
  MAX_HYDRATION_TIMES,
  formatTime,
  parseTime,
  normalizeHydrationTimes,
  normalizeMealTimes,
  summarizeTimes,
} from '../src/utils/reminderTimes';

describe('horaires des rappels', () => {
  test('parseTime comprend les écritures usuelles', () => {
    expect(parseTime('8:30')).toEqual({ hour: 8, minute: 30 });
    expect(parseTime('08:05')).toEqual({ hour: 8, minute: 5 });
    expect(parseTime('19h45')).toEqual({ hour: 19, minute: 45 });
    expect(parseTime('7h')).toEqual({ hour: 7, minute: 0 });
    expect(parseTime(' 12 ')).toEqual({ hour: 12, minute: 0 });
  });

  test('parseTime refuse les heures impossibles ou ambiguës', () => {
    ['', 'abc', '24:00', '12:60', '8:5', '-1:00', '12:30:10', null, undefined].forEach((v) =>
      expect(parseTime(v)).toBeNull()
    );
  });

  test('formatTime ajoute les zéros', () => {
    expect(formatTime({ hour: 8, minute: 5 })).toBe('08:05');
    expect(summarizeTimes(DEFAULT_MEAL_TIMES)).toBe('08:00 · 12:30 · 19:30');
  });

  test('normalizeHydrationTimes trie, enlève doublons et valeurs invalides', () => {
    const out = normalizeHydrationTimes([
      { hour: 17, minute: 0 },
      { hour: 9, minute: 15 },
      { hour: 9, minute: 15 },
      { hour: 30, minute: 0 },
      null,
    ]);
    expect(out).toEqual([{ hour: 9, minute: 15 }, { hour: 17, minute: 0 }]);
  });

  test('normalizeHydrationTimes limite le nombre et retombe sur les valeurs par défaut', () => {
    const many = Array.from({ length: 12 }, (_, i) => ({ hour: 6 + i, minute: 0 }));
    expect(normalizeHydrationTimes(many)).toHaveLength(MAX_HYDRATION_TIMES);
    expect(normalizeHydrationTimes([])).toEqual(DEFAULT_HYDRATION_TIMES);
    expect(normalizeHydrationTimes(undefined)).toEqual(DEFAULT_HYDRATION_TIMES);
  });

  test('normalizeMealTimes garde trois horaires et corrige les valeurs invalides', () => {
    expect(normalizeMealTimes(undefined)).toEqual(DEFAULT_MEAL_TIMES);
    const out = normalizeMealTimes([{ hour: 7, minute: 15 }, { hour: 99, minute: 0 }]);
    expect(out).toHaveLength(3);
    expect(out[0]).toEqual({ hour: 7, minute: 15 });
    expect(out[1]).toEqual(DEFAULT_MEAL_TIMES[1]);
    expect(out[2]).toEqual(DEFAULT_MEAL_TIMES[2]);
  });
});
