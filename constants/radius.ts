/**
 * Soft corners — slightly rounded, not pill-heavy unless intentional (`full`).
 */
export const radius = {
  none: 0,
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  '2xl': 28,
  full: 9999,
} as const;

export type RadiusToken = keyof typeof radius;
