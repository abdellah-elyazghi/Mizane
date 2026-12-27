import React, { useState } from 'react';
import { View, Switch } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../context/ThemeContext';
import { useNutrition } from '../../context/NutritionContext';
import { scheduleReminders } from '../../services/notifications';
import { spacing } from '../../theme/tokens';
import Segmented from '../Segmented';
import { SectionTitle, Row } from './ProfileParts';
import { showAlert } from '../../utils/alert';
import { normalizeHydrationTimes, normalizeMealTimes, summarizeTimes } from '../../utils/reminderTimes';
import ReminderTimesModal from './ReminderTimesModal';

const MODES = [
  { key: 'system', label: 'Auto' },
  { key: 'light', label: 'Clair' },
  { key: 'dark', label: 'Sombre' },
];

export default function PreferencesSection({ onReplayIntro }) {
  const { colors, mode, setMode } = useTheme();
  const { reminders, setReminders } = useNutrition();
  const [editing, setEditing] = useState(null); // 'hydration' | 'meals' | null

  const hydrationTimes = normalizeHydrationTimes(reminders.hydrationTimes);
  const mealTimes = normalizeMealTimes(reminders.mealTimes);

  const toggle = async (key, value) => {
    const next = { ...reminders, [key]: value };
    const result = await scheduleReminders(next);
    if (!result.ok) {
      showAlert(
        'Rappels indisponibles',
        result.reason === 'PERMISSION'
          ? 'Les notifications sont désactivées pour Mizane. Autorisez-les dans les réglages de votre téléphone pour recevoir des rappels.'
          : 'Impossible de programmer les rappels pour le moment.'
      );
      return;
    }
    Haptics.selectionAsync();
    setReminders({ [key]: value });
  };

  // Enregistre de nouveaux horaires, puis reprogramme les rappels s'ils sont activés.
  const saveTimes = async (kind, times) => {
    const key = kind === 'meals' ? 'mealTimes' : 'hydrationTimes';
    const normalized = kind === 'meals' ? normalizeMealTimes(times) : normalizeHydrationTimes(times);
    const next = { ...reminders, [key]: normalized };
    if (next.hydration || next.meals) {
      const result = await scheduleReminders(next);
      if (!result.ok) {
        showAlert(
          'Rappels indisponibles',
          result.reason === 'PERMISSION'
            ? 'Les notifications sont désactivées pour Mizane. Autorisez-les dans les réglages de votre téléphone.'
            : 'Impossible de reprogrammer les rappels pour le moment. Vos horaires n’ont pas été modifiés.'
        );
        return;
      }
    }
    Haptics.selectionAsync();
    setReminders({ [key]: normalized });
    setEditing(null);
  };

  // Interrupteur éteint : piste et bouton bien visibles, même en mode sombre.
  const switchProps = (value) => ({
    trackColor: { false: colors.fieldBorder, true: colors.primary },
    thumbColor: value ? colors.onPrimary : colors.secondaryLabel,
    ios_backgroundColor: colors.fieldBorder,
  });

  return (
    <View>
      <SectionTitle>Rappels</SectionTitle>
      <Row
        label="Rappels d’hydratation"
        right={
          <Switch
            accessibilityLabel="Rappels d’hydratation"
            value={reminders.hydration}
            onValueChange={(v) => toggle('hydration', v)}
            {...switchProps(reminders.hydration)}
          />
        }
      />
      <Row
        label="Horaires d’hydratation"
        value={summarizeTimes(hydrationTimes)}
        onPress={() => setEditing('hydration')}
        chevron
      />
      <Row
        label="Rappels de repas"
        right={
          <Switch
            accessibilityLabel="Rappels de repas"
            value={reminders.meals}
            onValueChange={(v) => toggle('meals', v)}
            {...switchProps(reminders.meals)}
          />
        }
      />
      <Row
        label="Horaires des repas"
        value={summarizeTimes(mealTimes)}
        onPress={() => setEditing('meals')}
        chevron
      />

      <ReminderTimesModal
        visible={editing !== null}
        kind={editing || 'hydration'}
        times={editing === 'meals' ? mealTimes : hydrationTimes}
        onSave={(times) => saveTimes(editing, times)}
        onClose={() => setEditing(null)}
      />

      <SectionTitle>Apparence</SectionTitle>
      <View style={{ marginTop: spacing.sm, marginBottom: spacing.xs }}>
        <Segmented options={MODES} value={mode} onChange={setMode} />
      </View>

      <SectionTitle>Aide</SectionTitle>
      <Row label="Revoir la présentation" chevron onPress={onReplayIntro} />
    </View>
  );
}
