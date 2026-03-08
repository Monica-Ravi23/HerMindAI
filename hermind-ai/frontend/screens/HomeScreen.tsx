import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

const MOOD_OPTIONS = ['Sad', 'Anxious', 'Neutral', 'Happy', 'Excited', 'Irritated', 'Overwhelmed', 'Tired'];

export default function HomeScreen({ navigation }: any) {
  const [profile, setProfile] = useState<{ name?: string } | null>(null);
  const [mindScore, setMindScore] = useState<number | null>(null);
  const [dailyPlan, setDailyPlan] = useState<any>(null);
  const [cyclePhase, setCyclePhase] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const load = async () => {
    try {
      const [p, ms, dp, pred] = await Promise.all([
        api.auth.profile(),
        api.progress.mindScore().catch(() => ({ mind_score: 65 })),
        api.recommendations.dailyPlan().catch(() => null),
        api.cycle.predictions().catch(() => ({ current_phase: null })),
      ]);
      setProfile(p);
      setMindScore(ms?.mind_score ?? 65);
      setDailyPlan(dp);
      setCyclePhase(pred?.current_phase ?? null);
    } catch (_) {}
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const onMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    navigation.navigate('MoodCheckIn', { mood });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
    >
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.greeting}>{greeting()} {profile?.name || 'there'} 🌸</Text>
        <Text style={styles.tagline}>Your AI companion for emotional wellness</Text>
      </LinearGradient>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Mind Score</Text>
        <Text style={styles.score}>{mindScore ?? '--'}<Text style={styles.scoreMax}> / 100</Text></Text>
      </View>

      {cyclePhase && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cycle phase</Text>
          <Text style={styles.phaseText}>{cyclePhase}</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How are you feeling?</Text>
        <View style={styles.moodRow}>
          {MOOD_OPTIONS.map((m) => (
            <TouchableOpacity key={m} onPress={() => onMoodSelect(m)} style={[styles.moodChip, selectedMood === m && styles.moodChipActive]}>
              <Text style={[styles.moodChipText, selectedMood === m && styles.moodChipTextActive]}>{m}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {dailyPlan && (
        <>
          {dailyPlan.diet?.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Today's diet ideas</Text>
              <Text style={styles.listText}>{dailyPlan.diet.slice(0, 4).join(', ')}</Text>
            </View>
          )}
          {dailyPlan.exercise?.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Movement</Text>
              <Text style={styles.listText}>{dailyPlan.exercise.slice(0, 3).join(', ')}</Text>
            </View>
          )}
        </>
      )}

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => navigation.navigate('VoiceAssistant')} style={styles.actionBtn}>
          <LinearGradient colors={[colors.accent, colors.accentLight]} style={styles.actionGradient}>
            <Text style={styles.actionEmoji}>🎤</Text>
            <Text style={styles.actionText}>Voice Assistant</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('AICoach')} style={styles.actionBtn}>
          <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.actionGradient}>
            <Text style={styles.actionEmoji}>💬</Text>
            <Text style={styles.actionText}>AI Coach</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: spacing.xxl },
  header: { padding: spacing.lg, paddingTop: 48, paddingBottom: 24 },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.white },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  card: { backgroundColor: colors.backgroundCard, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.lg, borderRadius: borderRadius.lg, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  cardTitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 8 },
  score: { fontSize: 36, fontWeight: '700', color: colors.primary },
  scoreMax: { fontSize: 18, fontWeight: '400', color: colors.textMuted },
  phaseText: { fontSize: 16, color: colors.text, textTransform: 'capitalize' },
  moodRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  moodChip: { backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 8, borderRadius: borderRadius.full },
  moodChipActive: { backgroundColor: colors.primary },
  moodChipText: { fontSize: 14, color: colors.text },
  moodChipTextActive: { color: colors.white },
  listText: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
  actions: { flexDirection: 'row', padding: spacing.lg, gap: spacing.md },
  actionBtn: { flex: 1, borderRadius: borderRadius.lg, overflow: 'hidden' },
  actionGradient: { padding: spacing.lg, alignItems: 'center' },
  actionEmoji: { fontSize: 28, marginBottom: 4 },
  actionText: { color: colors.white, fontWeight: '600', fontSize: 14 },
});
