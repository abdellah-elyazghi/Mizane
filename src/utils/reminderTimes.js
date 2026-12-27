// Horaires des rappels : valeurs par défaut, lecture d'une heure saisie, normalisation.
// Aucune dépendance native : testé avec Jest.

export const DEFAULT_HYDRATION_TIMES = [
  { hour: 10, minute: 30 },
  { hour: 14, minute: 30 },
  { hour: 17, minute: 30 },
];

export const MEAL_LABELS = ['petit-déjeuner', 'déjeuner', 'dîner'];

export const DEFAULT_MEAL_TIMES = [
  { hour: 8, minute: 0 },
  { hour: 12, minute: 30 },
  { hour: 19, minute: 30 },
];

export const MAX_HYDRATION_TIMES = 8;

const pad = (n) => String(n).padStart(2, '0');

export function formatTime({ hour, minute }) {
  return `${pad(hour)}:${pad(minute)}`;
}

export function isValidTime(t) {
  return (
    Boolean(t) &&
    Number.isInteger(t.hour) && t.hour >= 0 && t.hour <= 23 &&
    Number.isInteger(t.minute) && t.minute >= 0 && t.minute <= 59
  );
}

// Accepte « 8:30 », « 08:30 », « 8h30 », « 8h », « 8.30 » ; renvoie null si l'heure n'a pas de sens.
export function parseTime(text) {
  const m = String(text ?? '').trim().toLowerCase().match(/^(\d{1,2})\s*(?:[:h.]\s*(\d{1,2})?)?$/);
  if (!m) return null;
  const t = { hour: Number(m[1]), minute: m[2] === undefined ? 0 : Number(m[2]) };
  if (m[2] !== undefined && m[2].length !== 2) return null; // « 8:5 » est ambigu
  return isValidTime(t) ? t : null;
}

const byTime = (a, b) => a.hour * 60 + a.minute - (b.hour * 60 + b.minute);

// Liste d'horaires d'hydratation : valides, sans doublon, triés, entre 1 et MAX ; sinon valeurs par défaut.
export function normalizeHydrationTimes(list) {
  if (!Array.isArray(list)) return DEFAULT_HYDRATION_TIMES;
  const seen = new Set();
  const clean = list
    .filter(isValidTime)
    .map(({ hour, minute }) => ({ hour, minute }))
    .filter((t) => {
      const key = formatTime(t);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort(byTime)
    .slice(0, MAX_HYDRATION_TIMES);
  return clean.length ? clean : DEFAULT_HYDRATION_TIMES;
}

// Trois horaires de repas (petit-déjeuner, déjeuner, dîner) ; une entrée invalide reprend sa valeur par défaut.
export function normalizeMealTimes(list) {
  return DEFAULT_MEAL_TIMES.map((fallback, i) => {
    const t = Array.isArray(list) ? list[i] : null;
    return isValidTime(t) ? { hour: t.hour, minute: t.minute } : fallback;
  });
}

export function summarizeTimes(times) {
  return times.map(formatTime).join(' · ');
}
