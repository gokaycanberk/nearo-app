import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Platform, StyleSheet } from 'react-native';

import { Colors, fontWeight, letterSpacing, typography } from '@/constants/theme';

type Scheme = 'light' | 'dark';

const ANDROID_BAR_MIN = 52;

/**
 * Shared tab bar styling — neutral surface, hairline border, no drop shadow (Android-first).
 */
export function getNearoTabBarScreenOptions(
  scheme: Scheme,
  safeBottomInset: number
): BottomTabNavigationOptions {
  const c = Colors[scheme];
  const baseHeight = Platform.OS === 'android' ? ANDROID_BAR_MIN : 49;
  const tabBarHeight = baseHeight + safeBottomInset;

  return {
    headerShown: false,
    tabBarActiveTintColor: c.tabBarActive,
    tabBarInactiveTintColor: c.tabBarInactive,
    tabBarStyle: {
      backgroundColor: c.tabBarSurface,
      borderTopColor: c.tabBarDivider,
      borderTopWidth: StyleSheet.hairlineWidth,
      height: tabBarHeight,
      paddingBottom: safeBottomInset,
      paddingTop: Platform.OS === 'android' ? 6 : 4,
      elevation: 0,
      shadowOpacity: 0,
    },
    tabBarLabelStyle: {
      fontSize: typography.fontSize['2xs'],
      fontWeight: fontWeight.medium,
      letterSpacing: letterSpacing.wide,
      marginTop: 2,
    },
    tabBarIconStyle: {
      marginTop: Platform.OS === 'android' ? 2 : 0,
    },
    tabBarHideOnKeyboard: true,
  };
}
