import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

export default function ProgressDashboardScreen({ navigation }: any) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.progress.dashboard(30).then(setData).catch(() => {});
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Progress</Text>
        <Text style={styles.subtitle}>Wellness insights</Text>
      </View>
      {data && (
        <>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Mind Score Today</Text>
            <Text style={styles.score}>{data.mind_score_today ?? '--'} / {data.mind_score_max ?? 100}</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Wellness trend</Text>
            <Text style={styles.trend}>{data.wellness_trend || 'stable'}</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Emotional forecast</Text>
            <Text style={styles.trend}>{data.emotional_forecast || 'neutral'}</Text>
          </View>
          {data.preventive_suggestions?.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Suggestions</Text>
              {data.preventive_suggestions.map((s: string, i: number) => (
                <Text key={i} style={styles.suggestion}>• {s}</Text>
              ))}
            </View>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 40 },
  header: { marginBottom: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  card: { backgroundColor: colors.backgroundCard, padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.md },
  cardTitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 8 },
  score: { fontSize: 28, fontWeight: '700', color: colors.primary },
  trend: { fontSize: 16, color: colors.text, textTransform: 'capitalize' },
  suggestion: { fontSize: 15, color: colors.textSecondary, marginTop: 4 },
});
