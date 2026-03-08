import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../theme';
import { getToken } from '../services/api';

const logo = require('../assets/logo.png');

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const t = setTimeout(async () => {
      const token = await getToken();
      if (token) navigation.replace('MainTabs');
      else navigation.replace('Onboarding');
    }, 2500);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <LinearGradient colors={[colors.primaryLight, colors.primary, colors.accent]} style={styles.container}>
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
        <Text style={styles.title}>HerMind</Text>
        <Text style={styles.subtitle}>Your AI companion for emotional wellness</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', padding: spacing.xl },
  logo: { width: 120, height: 120, marginBottom: spacing.md },
  title: { fontSize: 32, fontWeight: '700', color: colors.white, letterSpacing: 0.5 },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.9)', marginTop: spacing.sm, textAlign: 'center' },
});
