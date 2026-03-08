/**
 * Only used on native (not web). Keeps @expo/vector-icons out of the web bundle
 * to avoid expo-font registerWebModule error.
 */
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

type Props = { name: string; color: string; size: number };

export default function TabIconNative({ name, color, size }: Props) {
  return (
    <Ionicons
      name={name as 'home' | 'heart' | 'chatbubbles' | 'leaf' | 'person'}
      size={size}
      color={color}
    />
  );
}
