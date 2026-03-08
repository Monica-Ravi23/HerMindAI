import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

const MOODS = ['Sad', 'Anxious', 'Neutral', 'Happy', 'Excited', 'Irritated', 'Overwhelmed', 'Tired'];

export default function MoodCheckInScreen({ navigation, route }: any) {
  const presetMood = route.params?.mood as string | undefined;
  const [mood, setMood] = useState(presetMood || '');
  const [intensity, setIntensity] = useState(5);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const submit = async () => {
    if (!mood) {
      Alert.alert('Select a mood', 'Choose how you are feeling.');
      return;
    }
    setLoading(true);
    try {
      await api.mood.log({ mood, intensity, note });
      const analysis = await api.mood.analyze({ mood, intensity, note });
      setResult(analysis);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Could not save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>How are you feeling?</Text>
        <Text style={styles.subtitle}>Select your mood and optional note</Text>
      </View>
      <View style={styles.moodGrid}>
        {MOODS.map((m) => (
          <TouchableOpacity key={m} onPress={() => setMood(m)} style={[styles.moodBtn, mood === m && styles.moodBtnActive]}>
            <Text style={[styles.moodBtnText, mood === m && styles.moodBtnTextActive]}>{m}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.label}>Intensity (1-10): {intensity}</Text>
      <View style={styles.sliderRow}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <TouchableOpacity key={n} onPress={() => setIntensity(n)} style={[styles.sliderDot, intensity === n && styles.sliderDotActive]} />
        ))}
      </View>
      <TextInput
        style={styles.input}
        placeholder="Optional note"
        placeholderTextColor={colors.textMuted}
        value={note}
        onChangeText={setNote}
        multiline
      />
      <TouchableOpacity onPress={submit} disabled={loading} activeOpacity={0.8}>
        <LinearGradient colors={[colors.primary, colors.accent]} style={styles.button}>
          <Text style={styles.buttonText}>{loading ? 'Saving...' : 'Check in'}</Text>
        </LinearGradient>
      </TouchableOpacity>

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Personalized for you</Text>
          {result.motivational_insight ? <Text style={styles.insight}>{result.motivational_insight}</Text> : null}
          {result.diet_suggestions?.length > 0 && <Text style={styles.resultLabel}>Diet: {result.diet_suggestions.slice(0, 3).join(', ')}</Text>}
          {result.exercise_suggestions?.length > 0 && <Text style={styles.resultLabel}>Movement: {result.exercise_suggestions.slice(0, 2).join(', ')}</Text>}
          {result.relaxation_suggestion && <Text style={styles.resultLabel}>Relax: {result.relaxation_suggestion}</Text>}
          {result.mini_game_suggestion && <Text style={styles.resultLabel}>Game: {result.mini_game_suggestion}</Text>}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 40 },
  header: { marginBottom: spacing.lg },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  moodGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.lg },
  moodBtn: { backgroundColor: colors.backgroundCard, paddingHorizontal: 16, paddingVertical: 10, borderRadius: borderRadius.full },
  moodBtnActive: { backgroundColor: colors.primary },
  moodBtnText: { fontSize: 15, color: colors.text },
  moodBtnTextActive: { color: colors.white },
  label: { fontSize: 14, color: colors.textSecondary, marginBottom: 8 },
  sliderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.lg },
  sliderDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.border },
  sliderDotActive: { backgroundColor: colors.primary },
  input: { backgroundColor: colors.backgroundCard, borderRadius: borderRadius.md, padding: 14, marginBottom: spacing.lg, minHeight: 80, textAlignVertical: 'top' },
  button: { paddingVertical: 16, borderRadius: borderRadius.lg, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '600' },
  resultCard: { marginTop: spacing.xl, backgroundColor: colors.surface, padding: spacing.lg, borderRadius: borderRadius.lg },
  resultTitle: { fontSize: 16, fontWeight: '600', color: colors.primary, marginBottom: 8 },
  insight: { fontSize: 15, color: colors.text, marginBottom: 12, fontStyle: 'italic' },
  resultLabel: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
});
