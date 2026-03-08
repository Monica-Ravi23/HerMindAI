import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';

const { width } = Dimensions.get('window');
const slides = [
  { title: 'Understand your emotions', body: 'Track your mood and discover patterns with gentle, AI-powered insights.', emoji: '🌸' },
  { title: 'AI-powered recommendations', body: 'Get personalized diet, exercise, and relaxation suggestions that adapt to you.', emoji: '✨' },
  { title: 'Menstrual and wellness support', body: 'Cycle-aware insights and support for your whole wellness journey.', emoji: '🦋' },
  { title: 'Daily balance through care', body: 'Your calm companion for mind, body, and emotional balance every day.', emoji: '💜' },
];

export default function OnboardingScreen({ navigation }: any) {
  const [index, setIndex] = useState(0);
  const onEnd = () => navigation.replace('Login');

  return (
    <View style={styles.container}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.logo}>HerMindAI</Text>
      </LinearGradient>
      <ScrollView
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        style={styles.scroll}
      >
        {slides.map((s, i) => (
          <View key={i} style={[styles.slide, { width }]}>
            <Text style={styles.emoji}>{s.emoji}</Text>
            <Text style={styles.title}>{s.title}</Text>
            <Text style={styles.body}>{s.body}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, index === i && styles.dotActive]} />
          ))}
        </View>
        <TouchableOpacity onPress={index < slides.length - 1 ? () => setIndex(index + 1) : onEnd} activeOpacity={0.8}>
          <LinearGradient colors={[colors.primary, colors.accent]} style={styles.button}>
            <Text style={styles.buttonText}>{index < slides.length - 1 ? 'Next' : 'Get Started'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: 48, paddingBottom: 16, alignItems: 'center' },
  logo: { fontSize: 22, fontWeight: '700', color: colors.white },
  scroll: { flex: 1 },
  slide: { padding: spacing.xl, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 56, marginBottom: spacing.lg },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, textAlign: 'center', marginBottom: spacing.md },
  body: { fontSize: 16, color: colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  footer: { padding: spacing.lg, paddingBottom: 40 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border, marginHorizontal: 4 },
  dotActive: { backgroundColor: colors.primary, width: 24 },
  button: { paddingVertical: 16, borderRadius: borderRadius.lg, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '600' },
});
