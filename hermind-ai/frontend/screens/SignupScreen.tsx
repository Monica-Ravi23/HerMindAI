import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api, setToken } from '../services/api';

export default function SignupScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSignup = async () => {
    const trimName = name.trim();
    const trimEmail = email.trim().toLowerCase();
    const trimPassword = password.trim();
    if (!trimName || !trimEmail || !trimPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) {
      Alert.alert('Invalid email', 'Please enter a valid email (e.g. name@example.com)');
      return;
    }
    if (!/^.{6,24}$/.test(trimPassword)) {
      Alert.alert('Invalid password', 'Password must be 6–24 characters');
      return;
    }
    if (!/[A-Z]/.test(trimPassword)) {
      Alert.alert('Invalid password', 'Password must contain at least one capital letter');
      return;
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(trimPassword)) {
      Alert.alert('Invalid password', 'Password must contain at least one special character (e.g. !@#$%)');
      return;
    }
    setLoading(true);
    try {
      const { access_token } = await api.auth.signup({ name: trimName, email: trimEmail, password: trimPassword });
      await setToken(access_token);
      navigation.replace('Personalization');
    } catch (e: any) {
      Alert.alert('Signup failed', e?.message || 'Could not create account. Use 6–24 characters, 1 capital, 1 special character, and a valid email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Personalize your wellness journey</Text>
      </LinearGradient>
      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Name" placeholderTextColor={colors.textMuted} value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor={colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor={colors.textMuted} value={password} onChangeText={setPassword} secureTextEntry />
        <Text style={styles.passwordHint}>6–24 characters, 1 capital letter, 1 special character</Text>
        <TouchableOpacity onPress={onSignup} disabled={loading} activeOpacity={0.8}>
          <LinearGradient colors={[colors.primary, colors.accent]} style={styles.button}>
            <Text style={styles.buttonText}>{loading ? 'Creating...' : 'Sign Up'}</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.link}>
          <Text style={styles.linkText}>Already have an account? Sign in</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, paddingTop: 56, paddingBottom: 32 },
  title: { fontSize: 28, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.9)', marginTop: spacing.sm },
  form: { padding: spacing.lg, flex: 1 },
  input: { backgroundColor: colors.backgroundCard, borderRadius: borderRadius.md, padding: 16, marginBottom: spacing.sm, fontSize: 16 },
  passwordHint: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.md },
  button: { paddingVertical: 16, borderRadius: borderRadius.lg, alignItems: 'center', marginTop: spacing.sm },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '600' },
  link: { marginTop: spacing.lg, alignItems: 'center' },
  linkText: { color: colors.primary, fontSize: 16 },
});
