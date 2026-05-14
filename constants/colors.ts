/**
 * Nearo color system — neutral-first, dark-mode symmetric semantics.
 * Use `Colors[scheme].*` in RN styles; pair with `useColorScheme` / `useThemeColor`.
 */

/** Raw ramp (Zinc-like): surfaces, borders, and type hierarchy. */
export const palette = {
  white: '#FFFFFF',
  z50: '#FAFAFA',
  z100: '#F4F4F5',
  z200: '#E4E4E7',
  z300: '#D4D4D8',
  z400: '#A1A1AA',
  z500: '#71717A',
  z600: '#52525B',
  z700: '#3F3F46',
  z800: '#27272A',
  z900: '#18181B',
  z950: '#09090B',
} as const;

/**
 * Theme-aware tokens. Light / dark share the same keys so hooks stay type-safe.
 */
export const Colors = {
  light: {
    text: palette.z900,
    background: palette.white,
    surface: palette.z50,
    border: palette.z200,
    muted: palette.z500,
    icon: palette.z500,
    tint: palette.z900,
    tabIconDefault: palette.z400,
    tabIconSelected: palette.z900,
    /** Bottom tab bar — softer active than body `tint` */
    tabBarSurface: palette.white,
    tabBarDivider: palette.z200,
    tabBarActive: palette.z700,
    tabBarInactive: palette.z400,
    link: '#2563EB',
  },
  dark: {
    text: palette.z50,
    background: palette.z950,
    surface: palette.z900,
    border: palette.z800,
    muted: palette.z400,
    icon: palette.z400,
    tint: palette.z50,
    tabIconDefault: palette.z500,
    tabIconSelected: palette.z50,
    tabBarSurface: palette.z950,
    tabBarDivider: palette.z800,
    tabBarActive: palette.z300,
    tabBarInactive: palette.z500,
    link: '#60A5FA',
  },
} as const;

/** Minimal elevation — low opacity, tight radius (Linear / Notion-style restraint). */
export const shadow = {
  card: {
    shadowColor: palette.z950,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
} as const;
