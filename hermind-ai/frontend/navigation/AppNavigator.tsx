import React from 'react';
import { Text, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '../theme';

// Web: use emoji to avoid loading expo-font (registerWebModule error). Native: load TabIconNative (Ionicons).
const TAB_ICONS: Record<string, string> = {
  home: '🏠',
  heart: '❤️',
  chatbubbles: '💬',
  leaf: '🌿',
  person: '👤',
};
function TabIcon({ name, color, size }: { name: string; color: string; size: number }) {
  if (Platform.OS === 'web') {
    return <Text style={{ fontSize: size, color }}>{TAB_ICONS[name] || '•'}</Text>;
  }
  const TabIconNative = require('./TabIconNative').default;
  return <TabIconNative name={name} color={color} size={size} />;
}

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import PersonalizationScreen from '../screens/PersonalizationScreen';
import HomeScreen from '../screens/HomeScreen';
import MoodScreen from '../screens/MoodScreen';
import MoodCheckInScreen from '../screens/MoodCheckInScreen';
import AICoachScreen from '../screens/AICoachScreen';
import RelaxScreen from '../screens/RelaxScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CycleTrackerScreen from '../screens/CycleTrackerScreen';
import VoiceAssistantScreen from '../screens/VoiceAssistantScreen';
import ProgressDashboardScreen from '../screens/ProgressDashboardScreen';
import BubbleBreathingGame from '../screens/games/BubbleBreathingGame';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabBarOptions = {
  activeTintColor: colors.primary,
  inactiveTintColor: colors.textMuted,
  style: { backgroundColor: colors.backgroundCard, borderTopColor: colors.border },
  labelStyle: { fontSize: 12 },
};

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ ...tabBarOptions, headerShown: false }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ color, size }) => <TabIcon name="home" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="Mood"
        component={MoodScreen}
        options={{ tabBarIcon: ({ color, size }) => <TabIcon name="heart" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="AICoach"
        component={AICoachScreen}
        options={{ tabBarLabel: 'Coach', tabBarIcon: ({ color, size }) => <TabIcon name="chatbubbles" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="Relax"
        component={RelaxScreen}
        options={{ tabBarIcon: ({ color, size }) => <TabIcon name="leaf" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ color, size }) => <TabIcon name="person" color={color} size={size} /> }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Personalization" component={PersonalizationScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="MoodCheckIn" component={MoodCheckInScreen} />
        <Stack.Screen name="CycleTracker" component={CycleTrackerScreen} />
        <Stack.Screen name="VoiceAssistant" component={VoiceAssistantScreen} />
        <Stack.Screen name="ProgressDashboard" component={ProgressDashboardScreen} />
        <Stack.Screen name="BubbleBreathingGame" component={BubbleBreathingGame} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
