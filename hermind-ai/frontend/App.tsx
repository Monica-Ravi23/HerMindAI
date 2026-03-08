import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from './components/ErrorBoundary';
import AppNavigator from './navigation/AppNavigator';

const isWeb = Platform.OS === 'web';

export default function App() {
  return (
    <ErrorBoundary>
      <View
        style={[
          styles.root,
          isWeb && { minHeight: '100vh' },
        ]}
      >
        <SafeAreaProvider style={styles.fill}>
          <StatusBar style="light" />
          <AppNavigator />
        </SafeAreaProvider>
      </View>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5ECFA',
  },
  fill: {
    flex: 1,
  },
});
