import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../../theme';

const { width } = Dimensions.get('window');
const BUBBLE_MAX = 120;
const CYCLE_MS = 8000;

export default function BubbleBreathingGame({ navigation }: any) {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [size, setSize] = useState(40);
  const [count, setCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const step = CYCLE_MS / 3;
    setPhase('inhale');
    setSize(40);
    let t = 0;
    intervalRef.current = setInterval(() => {
      t += 500;
      if (t <= step) {
        setPhase('inhale');
        setSize(40 + (t / step) * (BUBBLE_MAX - 40));
      } else if (t <= step * 2) {
        setPhase('hold');
        setSize(BUBBLE_MAX);
      } else if (t <= step * 3) {
        setPhase('exhale');
        setSize(BUBBLE_MAX - ((t - step * 2) / step) * (BUBBLE_MAX - 40));
      }
      if (t >= CYCLE_MS) {
        t = 0;
        setCount((c) => c + 1);
      }
    }, 500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [count]);

  return (
    <LinearGradient colors={[colors.background, colors.surface]} style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <Text style={styles.backText}>← Close</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Bubble Breathing</Text>
      <Text style={styles.phase}>{phase === 'inhale' ? 'Breathe in' : phase === 'hold' ? 'Hold' : 'Breathe out'}</Text>
      <View style={styles.bubbleWrap}>
        <View style={[styles.bubble, { width: size, height: size, borderRadius: size / 2 }]} />
      </View>
      <Text style={styles.count}>Cycle {count + 1}</Text>
      <Text style={styles.hint}>Follow the bubble. Inhale as it grows, hold, then exhale as it shrinks.</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 48, padding: spacing.lg },
  back: { marginBottom: spacing.lg },
  backText: { fontSize: 16, color: colors.primary },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: 8 },
  phase: { fontSize: 20, color: colors.primary, marginBottom: spacing.xl },
  bubbleWrap: { alignItems: 'center', justifyContent: 'center', height: 200, marginVertical: spacing.xl },
  bubble: { backgroundColor: colors.accent, opacity: 0.7 },
  count: { fontSize: 16, color: colors.textMuted, textAlign: 'center' },
  hint: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.lg, paddingHorizontal: spacing.lg },
});
