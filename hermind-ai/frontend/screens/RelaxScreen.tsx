import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

export default function RelaxScreen({ navigation }: any) {
  const [relax, setRelax] = useState<any[]>([]);
  const [games, setGames] = useState<any[]>([]);

  useEffect(() => {
    api.recommendations.relax().then((r) => setRelax(r?.relaxation || [])).catch(() => {});
    api.recommendations.games().then((r) => setGames(r?.games || [])).catch(() => {});
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.title}>Relax</Text>
        <Text style={styles.subtitle}>Breathing, meditation, and calm games</Text>
      </LinearGradient>

      <Text style={styles.sectionTitle}>Breathing and meditation</Text>
      {Array.isArray(relax) && relax.length > 0 ? (
        relax.slice(0, 4).map((r: any, i: number) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardCategory}>{r.category}</Text>
            <Text style={styles.cardReason}>{r.reason}</Text>
            {r.activities?.length > 0 && <Text style={styles.cardActs}>{r.activities.join(' ')}</Text>}
          </View>
        ))
      ) : (
        <View style={styles.card}>
          <Text style={styles.cardCategory}>Breathing</Text>
          <Text style={styles.cardActs}>4-7-8 breathing, Box breathing, 2-min calm breath</Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Calm mini-games</Text>
      <TouchableOpacity onPress={() => navigation.navigate('BubbleBreathingGame')} activeOpacity={0.8}>
        <LinearGradient colors={[colors.accent, colors.accentLight]} style={styles.gameCard}>
          <Text style={styles.gameEmoji}>Bubble</Text>
          <Text style={styles.gameTitle}>Bubble Breathing</Text>
          <Text style={styles.gameSub}>Follow the bubble to calm your breath</Text>
        </LinearGradient>
      </TouchableOpacity>
      {games.slice(0, 4).map((g: any, i: number) => (
        <TouchableOpacity key={i} style={styles.gameRow}>
          <Text style={styles.gameRowTitle}>{g.name}</Text>
          <Text style={styles.gameRowSub}>{g.reason} - {g.duration_min} min</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 80 },
  header: { padding: spacing.lg, paddingTop: 48, paddingBottom: 20, marginHorizontal: -spacing.lg, marginBottom: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: 12 },
  card: { backgroundColor: colors.backgroundCard, padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.md },
  cardCategory: { fontSize: 16, fontWeight: '600', color: colors.primary },
  cardReason: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  cardActs: { fontSize: 14, color: colors.textMuted, marginTop: 6 },
  gameCard: { padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.md },
  gameEmoji: { fontSize: 24, marginBottom: 8, color: colors.white },
  gameTitle: { fontSize: 18, fontWeight: '600', color: colors.white },
  gameSub: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  gameRow: { backgroundColor: colors.backgroundCard, padding: spacing.md, borderRadius: borderRadius.md, marginBottom: 8 },
  gameRowTitle: { fontSize: 16, fontWeight: '600', color: colors.text },
  gameRowSub: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
});
