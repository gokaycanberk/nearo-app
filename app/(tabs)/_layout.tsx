import { Tabs } from 'expo-router';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HapticTab } from '@/components/haptic-tab';
import { getNearoTabBarScreenOptions } from '@/components/navigation/nearo-tab-bar-options';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';

const ICON_SIZE = 24;

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const scheme = colorScheme === 'dark' ? 'dark' : 'light';
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        ...getNearoTabBarScreenOptions(scheme, insets.bottom),
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Discover',
          tabBarAccessibilityLabel: 'Discover nearby activities',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={ICON_SIZE} name="map.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarAccessibilityLabel: 'Saved favorites',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={ICON_SIZE} name="heart.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ai-picks"
        options={{
          title: 'AI Picks',
          tabBarAccessibilityLabel: 'AI recommended picks',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={ICON_SIZE} name="sparkles" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
