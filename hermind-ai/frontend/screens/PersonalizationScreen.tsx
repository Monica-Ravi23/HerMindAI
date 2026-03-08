import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

const FIELDS = [
  { key: 'age', label: 'Age', type: 'number' },
  { key: 'sleep_quality', label: 'Sleep quality', placeholder: 'e.g. Good, Poor' },
  { key: 'stress_level', label: 'Stress level', placeholder: 'e.g. Low, Medium, High' },
  { key: 'activity_level', label: 'Activity level', placeholder: 'e.g. Low, Medium, High' },
  { key: 'water_intake', label: 'Water intake', placeholder: 'e.g. Low, Adequate' },
  { key: 'dietary_preference', label: 'Dietary preference', placeholder: 'e.g. Vegetarian, Vegan' },
  { key: 'fitness_preference', label: 'Fitness preference', placeholder: 'e.g. Yoga, Walking' },
  { key: 'wellness_goals', label: 'Wellness goals', placeholder: 'e.g. Better sleep, Less stress' },
  { key: 'preferred_relaxation', label: 'Preferred relaxation', placeholder: 'e.g. Meditation, Music' },
  { key: 'communication_tone', label: 'Communication tone', placeholder: 'e.g. Supportive, Gentle' },
];

export default function PersonalizationScreen({ navigation }: any) {
  const [data, setData] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) => setData((p) => ({ ...p, [key]: value }));

  const onSave = async () => {
    setLoading(true);
    try {
      const payload: Record<string, string | number | undefined> = {};
      FIELDS.forEach((f) => {
        const raw = data[f.key];
        if (raw === undefined || raw === '') return;
        if (f.type === 'number') {
          const n = parseInt(raw, 10);
          if (!Number.isNaN(n)) payload[f.key] = n;
        } else {
          payload[f.key] = raw;
        }
      });
      await api.user.savePersonalization(payload);
      navigation.replace('MainTabs');
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Could not save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.title}>Personalize your experience</Text>
        <Text style={styles.subtitle}>This helps us tailor recommendations for you</Text>
      </LinearGradient>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {FIELDS.map((f) => (
          <View key={f.key} style={styles.field}>
            <Text style={styles.label}>{f.label}</Text>
            <TextInput
              style={styles.input}
              placeholder={f.placeholder || f.label}
              placeholderTextColor={colors.textMuted}
              value={data[f.key] || ''}
              onChangeText={(v) => update(f.key, v)}
              keyboardType={f.type === 'number' ? 'numeric' : 'default'}
            />
          </View>
        ))}
        <TouchableOpacity onPress={onSave} disabled={loading} activeOpacity={0.8}>
          <LinearGradient colors={[colors.primary, colors.accent]} style={styles.button}>
            <Text style={styles.buttonText}>{loading ? 'Saving...' : 'Continue'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, paddingTop: 56, paddingBottom: 24 },
  title: { fontSize: 24, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: spacing.sm },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.lg, paddingBottom: 40 },
  field: { marginBottom: spacing.md },
  label: { fontSize: 14, color: colors.textSecondary, marginBottom: 4 },
  input: { backgroundColor: colors.backgroundCard, borderRadius: borderRadius.md, padding: 14, fontSize: 16 },
  button: { paddingVertical: 16, borderRadius: borderRadius.lg, alignItems: 'center', marginTop: spacing.lg },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '600' },
});
