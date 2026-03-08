import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

export default function CycleTrackerScreen({ navigation }: any) {
  const [history, setHistory] = useState<any[]>([]);
  const [predictions, setPredictions] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);
  const [showLog, setShowLog] = useState(false);
  const [periodStart, setPeriodStart] = useState('');
  const [flowLevel, setFlowLevel] = useState('medium');
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    api.cycle.history().then(setHistory).catch(() => {});
    api.cycle.predictions().then(setPredictions).catch(() => {});
    api.cycle.insights().then(setInsights).catch(() => {});
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onLogPeriod = async () => {
    if (!periodStart.trim()) {
      Alert.alert('Enter date', 'Please enter period start date (e.g. 2025-03-01).');
      return;
    }
    setSaving(true);
    try {
      await api.cycle.log({ period_start: new Date(periodStart).toISOString(), flow_level: flowLevel });
      setShowLog(false);
      setPeriodStart('');
      load();
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Could not save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Cycle tracker</Text>
        <Text style={styles.subtitle}>Periods, predictions, and insights</Text>
      </View>

      {predictions && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Predictions</Text>
          <Text style={styles.rowLabel}>Current phase: {predictions.current_phase || 'unknown'}</Text>
          {predictions.next_period_start && <Text style={styles.rowLabel}>Next period: {String(predictions.next_period_start)}</Text>}
          {predictions.next_ovulation && <Text style={styles.rowLabel}>Next ovulation: {String(predictions.next_ovulation)}</Text>}
        </View>
      )}

      {insights && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Insights</Text>
          <Text style={styles.insightText}>{insights.phase_insight}</Text>
          {insights.diet_suggestions?.length > 0 && <Text style={styles.rowLabel}>Diet: {insights.diet_suggestions.join(', ')}</Text>}
          {insights.exercise_suggestions?.length > 0 && <Text style={styles.rowLabel}>Exercise: {insights.exercise_suggestions.join(', ')}</Text>}
        </View>
      )}

      {showLog ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Log period</Text>
          <TextInput
            style={styles.input}
            placeholder="Start date (YYYY-MM-DD)"
            placeholderTextColor={colors.textMuted}
            value={periodStart}
            onChangeText={setPeriodStart}
          />
          <View style={styles.flowRow}>
            {['light', 'medium', 'heavy'].map((f) => (
              <TouchableOpacity key={f} onPress={() => setFlowLevel(f)} style={[styles.flowBtn, flowLevel === f && styles.flowBtnActive]}>
                <Text style={[styles.flowBtnText, flowLevel === f && styles.flowBtnTextActive]}>{f}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity onPress={onLogPeriod} disabled={saving} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>{saving ? 'Saving...' : 'Save'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowLog(false)} style={styles.cancelBtn}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity onPress={() => setShowLog(true)} style={styles.addCard}>
          <Text style={styles.addCardText}>+ Log period</Text>
        </TouchableOpacity>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Period history</Text>
        {history.length === 0 ? (
          <Text style={styles.empty}>No entries yet. Log your period to get predictions.</Text>
        ) : (
          history.slice(0, 10).map((e: any, i: number) => (
            <View key={i} style={styles.entry}>
              <Text style={styles.entryText}>{new Date(e.period_start).toLocaleDateString()} - {e.flow_level || '-'}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 40 },
  header: { marginBottom: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  card: { backgroundColor: colors.backgroundCard, padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.lg },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.primary, marginBottom: 12 },
  rowLabel: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },
  insightText: { fontSize: 15, color: colors.text, lineHeight: 22 },
  empty: { fontSize: 14, color: colors.textMuted },
  entry: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  entryText: { fontSize: 15, color: colors.text },
  input: { backgroundColor: colors.surface, borderRadius: borderRadius.md, padding: 12, marginBottom: 12, fontSize: 16 },
  flowRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  flowBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: borderRadius.full, backgroundColor: colors.surface },
  flowBtnActive: { backgroundColor: colors.primary },
  flowBtnText: { fontSize: 14, color: colors.text },
  flowBtnTextActive: { fontSize: 14, color: colors.white },
  saveBtn: { backgroundColor: colors.primary, padding: 14, borderRadius: borderRadius.md, alignItems: 'center', marginBottom: 8 },
  saveBtnText: { color: colors.white, fontWeight: '600' },
  cancelBtn: { alignItems: 'center' },
  cancelBtnText: { color: colors.textMuted },
  addCard: { backgroundColor: colors.primary, padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.lg, alignItems: 'center' },
  addCardText: { color: colors.white, fontSize: 16, fontWeight: '600' },
});
