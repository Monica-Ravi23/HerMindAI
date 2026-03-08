import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api } from '../services/api';

type Message = { role: 'user' | 'assistant'; text: string };

export default function AICoachScreen() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const flatRef = useRef<FlatList>(null);

  useEffect(() => {
    if (messages.length) flatRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    setMessages((p) => [...p, { role: 'user', text }]);
    setLoading(true);
    try {
      const { response } = await api.ai.coach(text);
      setMessages((p) => [...p, { role: 'assistant', text: response }]);
    } catch (e: any) {
      setMessages((p) => [...p, { role: 'assistant', text: 'Sorry, I could not respond right now. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={80}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.title}>AI Coach</Text>
        <Text style={styles.subtitle}>Your emotional wellness companion</Text>
      </LinearGradient>
      {messages.length === 0 && (
        <View style={styles.welcome}>
          <Text style={styles.welcomeText}>Share how you feel. I will listen and offer support, breathing tips, diet and exercise ideas, and cycle-aware advice when relevant.</Text>
        </View>
      )}
      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.bubbleUser : styles.bubbleAssistant]}>
            <Text style={[styles.bubbleText, item.role === 'user' && styles.bubbleTextUser]}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.footer}>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          placeholderTextColor={colors.textMuted}
          value={input}
          onChangeText={setInput}
          multiline
          maxLength={500}
        />
        <TouchableOpacity onPress={send} disabled={loading || !input.trim()} activeOpacity={0.8}>
          <LinearGradient colors={[colors.primary, colors.accent]} style={styles.sendBtn}>
            <Text style={styles.sendBtnText}>{loading ? '...' : 'Send'}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingTop: 48, paddingBottom: 20 },
  title: { fontSize: 22, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  welcome: { padding: spacing.lg, backgroundColor: colors.surface, margin: spacing.lg, borderRadius: borderRadius.lg },
  welcomeText: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
  listContent: { padding: spacing.lg, paddingBottom: 16 },
  bubble: { maxWidth: '85%', padding: 14, borderRadius: borderRadius.lg, marginBottom: 8, alignSelf: 'flex-start' },
  bubbleUser: { backgroundColor: colors.primary, alignSelf: 'flex-end' },
  bubbleAssistant: { backgroundColor: colors.backgroundCard },
  bubbleText: { fontSize: 15, color: colors.text },
  bubbleTextUser: { color: colors.white },
  footer: { flexDirection: 'row', padding: spacing.md, alignItems: 'flex-end', gap: 8, backgroundColor: colors.backgroundCard },
  input: { flex: 1, backgroundColor: colors.surface, borderRadius: borderRadius.md, paddingHorizontal: 14, paddingVertical: 12, maxHeight: 100 },
  sendBtn: { paddingHorizontal: 20, paddingVertical: 14, borderRadius: borderRadius.md, justifyContent: 'center' },
  sendBtnText: { color: colors.white, fontWeight: '600' },
});
