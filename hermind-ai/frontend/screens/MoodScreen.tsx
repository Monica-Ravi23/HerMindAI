import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

const chartConfig = {
  backgroundGradientFrom: colors.backgroundCard,
  backgroundGradientTo: colors.backgroundCard,
  color: (opacity = 1) => `rgba(106, 63, 160, ${opacity})`,
  labelColor: () => colors.textMuted,
  strokeWidth: 2,
};

const MOOD_MAP: Record<string, number> = { sad: 1, anxious: 2, tired: 3, irritated: 4, overwhelmed: 5, neutral: 6, happy: 7, excited: 8 };

export default function MoodScreen({ navigation }: any) {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.mood.history(14).then(setHistory).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const weekly = history.slice(0, 7).reverse();
  const chartData = {
    labels: weekly.map((_, i) => (i === 0 ? 'Mon' : i === 6 ? 'Sun' : '')),
    datasets: [{ data: weekly.map((e) => MOOD_MAP[e.mood?.toLowerCase()] ?? 5) }],
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Mood tracking</Text>
        <Text style={styles.subtitle}>Your emotional trend</Text>
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('MoodCheckIn')} activeOpacity={0.8}>
        <View style={styles.logCard}>
          <Text style={styles.logCardTitle}>Log how you feel</Text>
          <Text style={styles.logCardSub}>Tap to check in now</Text>
        </View>
      </TouchableOpacity>
      {!loading && weekly.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weekly mood</Text>
          <LineChart
            data={chartData}
            width={Dimensions.get('window').width - spacing.lg * 4}
            height={160}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            withDots
            withInnerLines={false}
          />
        </View>
      )}
      {history.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent entries</Text>
          {history.slice(0, 5).map((e, i) => (
            <View key={i} style={styles.entry}>
              <Text style={styles.entryMood}>{e.mood}</Text>
              <Text style={styles.entryTime}>{new Date(e.timestamp).toLocaleDateString()}</Text>
            </View>
          ))}
        </View>
      )}
      {!loading && history.length === 0 && (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No mood entries yet. Check in to see your trend.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 80 },
  header: { marginBottom: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  logCard: { backgroundColor: colors.primary, padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.lg },
  logCardTitle: { fontSize: 18, fontWeight: '600', color: colors.white },
  logCardSub: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  card: { backgroundColor: colors.backgroundCard, padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.lg },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 12 },
  chart: { borderRadius: borderRadius.md },
  entry: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  entryMood: { fontSize: 16, color: colors.text },
  entryTime: { fontSize: 14, color: colors.textMuted },
  empty: { padding: spacing.xl, alignItems: 'center' },
  emptyText: { fontSize: 16, color: colors.textMuted, textAlign: 'center' },
});
