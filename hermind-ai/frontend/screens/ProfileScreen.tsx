import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme';
import { api, clearToken } from '../services/api';

export default function ProfileScreen({ navigation }: any) {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    api.auth.profile().then(setProfile).catch(() => {});
  }, []);

  const onLogout = () => {
    Alert.alert('Log out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: async () => { await clearToken(); navigation.reset({ index: 0, routes: [{ name: 'Splash' }] }); } },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.header}>
        <Text style={styles.avatar}>{profile?.name?.charAt(0) || '?'}</Text>
        <Text style={styles.name}>{profile?.name || 'User'}</Text>
        <Text style={styles.email}>{profile?.email || ''}</Text>
      </LinearGradient>

      <TouchableOpacity onPress={() => navigation.navigate('Personalization')} style={styles.row}>
        <Text style={styles.rowText}>Personalization</Text>
        <Text style={styles.rowArrow}>›</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('CycleTracker')} style={styles.row}>
        <Text style={styles.rowText}>Cycle tracker</Text>
        <Text style={styles.rowArrow}>›</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('ProgressDashboard')} style={styles.row}>
        <Text style={styles.rowText}>Progress dashboard</Text>
        <Text style={styles.rowArrow}>›</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <TouchableOpacity onPress={onLogout} activeOpacity={0.8}>
          <View style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Log out</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 80 },
  header: { padding: spacing.xl, paddingTop: 48, alignItems: 'center', marginBottom: spacing.lg },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.3)', textAlign: 'center', lineHeight: 72, fontSize: 32, color: colors.white, fontWeight: '600' },
  name: { fontSize: 22, fontWeight: '700', color: colors.white, marginTop: 12 },
  email: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.backgroundCard, padding: spacing.lg, marginHorizontal: spacing.lg, marginBottom: 8, borderRadius: borderRadius.md },
  rowText: { fontSize: 16, color: colors.text },
  rowArrow: { fontSize: 20, color: colors.textMuted },
  footer: { marginTop: spacing.xl, padding: spacing.lg },
  logoutBtn: { padding: spacing.lg, alignItems: 'center', borderRadius: borderRadius.md, borderWidth: 1, borderColor: colors.error },
  logoutText: { color: colors.error, fontSize: 16, fontWeight: '600' },
});
