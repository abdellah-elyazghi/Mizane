import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { spacing, typography } from '../../theme/tokens';
import FormField from '../FormField';
import FormModal from './FormModal';
import PrimaryButton from '../PrimaryButton';
import {
  DEFAULT_HYDRATION_TIMES,
  DEFAULT_MEAL_TIMES,
  MAX_HYDRATION_TIMES,
  MEAL_LABELS,
  formatTime,
  parseTime,
} from '../../utils/reminderTimes';

// Fenêtre de réglage des horaires.
// kind = 'hydration' : de 1 à 8 horaires libres ; kind = 'meals' : trois horaires (un par repas).
export default function ReminderTimesModal({ visible, kind, times, onSave, onClose }) {
  const { colors } = useTheme();
  const meals = kind === 'meals';
  const [fields, setFields] = useState([]);
  const [errors, setErrors] = useState([]);

  // Les champs sont remplis à l'ouverture seulement : une mise à jour du parent ne doit pas effacer la saisie.
  useEffect(() => {
    if (visible) {
      setFields(times.map(formatTime));
      setErrors([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const setField = (i, value) => {
    setFields((f) => f.map((v, k) => (k === i ? value : v)));
    setErrors((e) => e.map((v, k) => (k === i ? '' : v)));
  };

  const addField = () => {
    if (fields.length < MAX_HYDRATION_TIMES) setFields((f) => [...f, '12:00']);
  };
  const removeField = (i) => {
    if (fields.length > 1) {
      setFields((f) => f.filter((_, k) => k !== i));
      setErrors((e) => e.filter((_, k) => k !== i));
    }
  };
  const resetDefaults = () => {
    setFields((meals ? DEFAULT_MEAL_TIMES : DEFAULT_HYDRATION_TIMES).map(formatTime));
    setErrors([]);
  };

  const confirm = () => {
    const parsed = fields.map(parseTime);
    const errs = parsed.map((t) => (t ? '' : 'Heure invalide : écrivez par exemple 08:30 ou 8h30.'));
    if (!meals) {
      const seen = new Set();
      parsed.forEach((t, i) => {
        if (!t || errs[i]) return;
        const key = formatTime(t);
        if (seen.has(key)) errs[i] = 'Cet horaire est déjà dans la liste.';
        seen.add(key);
      });
    }
    setErrors(errs);
    if (errs.some(Boolean)) return;
    onSave(parsed);
  };

  return (
    <FormModal
      visible={visible}
      title={meals ? 'Horaires des repas' : 'Horaires d’hydratation'}
      description={
        meals
          ? 'Choisissez l’heure du rappel pour chaque repas. Format 24 h, par exemple 08:30.'
          : `Ajoutez de 1 à ${MAX_HYDRATION_TIMES} horaires. Un rappel « Pensez à boire » sera envoyé à chacun, tous les jours.`
      }
      confirmLabel="Enregistrer"
      onConfirm={confirm}
      onClose={onClose}
    >
      {fields.map((value, i) => (
        <View key={i} style={styles.line}>
          <View style={styles.input}>
            <FormField
              label={meals ? MEAL_LABELS[i].replace(/^./, (c) => c.toUpperCase()) : `Rappel ${i + 1}`}
              value={value}
              onChangeText={(v) => setField(i, v)}
              error={errors[i]}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              autoCorrect={false}
              placeholder="HH:MM"
            />
          </View>
          {!meals && fields.length > 1 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Supprimer le rappel ${i + 1}`}
              onPress={() => removeField(i)}
              hitSlop={8}
              style={styles.remove}
            >
              <Ionicons name="close-circle-outline" size={26} color={colors.overGoal} />
            </Pressable>
          ) : null}
        </View>
      ))}

      {!meals && fields.length < MAX_HYDRATION_TIMES ? (
        <PrimaryButton title="Ajouter un horaire" onPress={addField} variant="outline" style={styles.gap} />
      ) : null}
      <PrimaryButton title="Rétablir les horaires par défaut" onPress={resetDefaults} variant="outline" style={styles.gap} />
      <Text style={[typography.footnote, styles.note, { color: colors.secondaryLabel }]}>
        Les rappels sont reprogrammés dès l’enregistrement, s’ils sont activés.
      </Text>
    </FormModal>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  input: { flex: 1 },
  remove: { marginTop: 28, minWidth: 32, minHeight: 32, alignItems: 'center', justifyContent: 'center' },
  gap: { marginBottom: spacing.sm },
  note: { marginBottom: spacing.md },
});
