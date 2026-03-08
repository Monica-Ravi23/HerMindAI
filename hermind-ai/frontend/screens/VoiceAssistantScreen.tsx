import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

export default function VoiceAssistantScreen({ navigation }: any) {
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const sendText = async () => {
    const t = transcript.trim();
    if (!t || loading) return;
    setLoading(true);
    setResponse('');
    try {
      const res = await api.ai.voiceAssistant(t);
      setResponse(res.response || '');
      if (res.response && Speech.speak) {
        Speech.speak(res.response, { language: 'en', rate: 0.9 });
      }
    } catch (e: any) {
      setResponse('Sorry, I could not process that. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Voice Assistant</Text>
        <Text style={styles.subtitle}>Type or speak your question</Text>
      </LinearGradient>

      <View style={styles.waveBox}>
        <Text style={styles.waveEmoji}>🎤</Text>
        <Text style={styles.waveHint}>Ask: "How am I likely to feel today?" or "Suggest food for stress" or "Guide me through 2 minutes of calm breathing"</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Type your question..."
        placeholderTextColor={colors.textMuted}
        value={transcript}
        onChangeText={setTranscript}
        multiline
      />
      <TouchableOpacity onPress={sendText} disabled={loading} activeOpacity={0.8}>
        <LinearGradient colors={[colors.accent, colors.accentLight]} style={styles.button}>
          <Text style={styles.buttonText}>{loading ? 'Thinking...' : 'Send'}</Text>
        </LinearGradient>
      </TouchableOpacity>

      {response ? (
        <View style={styles.responseCard}>
          <Text style={styles.responseLabel}>Response</Text>
          <Text style={styles.responseText}>{response}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingTop: 48, paddingBottom: 24 },
  back: { position: 'absolute', left: spacing.lg, top: 48 },
  backText: { color: colors.white, fontSize: 16 },
  title: { fontSize: 22, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  waveBox: { alignItems: 'center', padding: spacing.xl, backgroundColor: colors.surface, margin: spacing.lg, borderRadius: borderRadius.lg },
  waveEmoji: { fontSize: 48, marginBottom: 12 },
  waveHint: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', lineHeight: 20 },
  input: { backgroundColor: colors.backgroundCard, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: 14, borderRadius: borderRadius.md, minHeight: 80, textAlignVertical: 'top' },
  button: { marginHorizontal: spacing.lg, paddingVertical: 16, borderRadius: borderRadius.lg, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '600' },
  responseCard: { margin: spacing.lg, marginTop: spacing.xl, backgroundColor: colors.backgroundCard, padding: spacing.lg, borderRadius: borderRadius.lg },
  responseLabel: { fontSize: 14, color: colors.textMuted, marginBottom: 8 },
  responseText: { fontSize: 16, color: colors.text, lineHeight: 24 },
});
