import { Platform } from 'react-native';

/**
 * System stacks — iOS SF / Android Roboto via RN defaults; web uses system UI.
 * Use `fontFamily` from `Fonts` when you need explicit family overrides.
 */
export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

/** Mobile-first type ramp — pair fontSize with matching lineHeight. */
export const typography = {
  fontSize: {
    '2xs': 11,
    xs: 13,
    sm: 15,
    base: 17,
    md: 20,
    lg: 24,
    xl: 28,
    '2xl': 34,
    '3xl': 40,
  },
  lineHeight: {
    '2xs': 14,
    xs: 18,
    sm: 22,
    base: 24,
    md: 28,
    lg: 32,
    xl: 36,
    '2xl': 40,
    '3xl': 44,
  },
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const letterSpacing = {
  tighter: -0.4,
  tight: -0.2,
  normal: 0,
  wide: 0.3,
} as const;
