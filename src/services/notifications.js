import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { MEAL_LABELS, normalizeHydrationTimes, normalizeMealTimes } from '../utils/reminderTimes';

// Rappels locaux (aucun serveur) : programmés chaque jour, aux horaires choisis par l'utilisateur
// (par défaut : 10:30, 14:30 et 17:30 pour l'eau ; 08:00, 12:30 et 19:30 pour les repas).

const CHANNEL_ID = 'mizane-rappels';

try {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
} catch {
  // Environnement sans notifications (tests, web) : on ignore.
}

async function ensureChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Rappels Mizane',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

// Demande l'autorisation si nécessaire. Renvoie true si les notifications sont autorisées.
export async function ensurePermission() {
  try {
    await ensureChannel();
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    if (current.canAskAgain === false) return false;
    const asked = await Notifications.requestPermissionsAsync();
    return Boolean(asked.granted);
  } catch {
    return false;
  }
}

export async function cancelAllReminders() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    return true;
  } catch {
    return false;
  }
}

function dailyTrigger({ hour, minute }) {
  return {
    type: Notifications.SchedulableTriggerInputTypes.DAILY,
    hour,
    minute,
    channelId: CHANNEL_ID,
  };
}

// Reprogramme tous les rappels selon les interrupteurs et les horaires choisis.
// Renvoie { ok: true } ou { ok: false, reason: 'PERMISSION' | 'ERROR' }.
export async function scheduleReminders({ hydration = false, meals = false, hydrationTimes, mealTimes }) {
  try {
    await cancelAllReminders();
    if (!hydration && !meals) return { ok: true };

    const granted = await ensurePermission();
    if (!granted) return { ok: false, reason: 'PERMISSION' };

    if (hydration) {
      for (const time of normalizeHydrationTimes(hydrationTimes)) {
        await Notifications.scheduleNotificationAsync({
          content: { title: 'Pensez à boire', body: 'Un verre d’eau pour rester hydraté.' },
          trigger: dailyTrigger(time),
        });
      }
    }
    if (meals) {
      const times = normalizeMealTimes(mealTimes);
      for (let i = 0; i < times.length; i++) {
        await Notifications.scheduleNotificationAsync({
          content: { title: 'Mizane', body: `C’est l’heure du ${MEAL_LABELS[i]} : pensez à l’ajouter à votre journal.` },
          trigger: dailyTrigger(times[i]),
        });
      }
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'ERROR' };
  }
}
