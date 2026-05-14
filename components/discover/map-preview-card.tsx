import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, radius, spacing, typography, fontWeight } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const PREVIEW_HEIGHT = 168;

/** Placeholder for embedded map / preview — no imagery, no shadow. */
export function MapPreviewCard() {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: c.surface,
          borderColor: c.border,
        },
      ]}
      accessibilityLabel="Map preview placeholder">
      <MaterialIcons name="map" size={40} color={c.muted} style={styles.icon} />
      <Text style={[styles.caption, { color: c.muted }]}>Map preview</Text>
      <Text style={[styles.hint, { color: c.muted }]}>
        Drop react-native-maps or static tiles here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.xl,
    minHeight: PREVIEW_HEIGHT,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.xs,
  },
  icon: {
    opacity: 0.85,
  },
  caption: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.lineHeight.sm,
    fontWeight: fontWeight.medium,
  },
  hint: {
    fontSize: typography.fontSize['2xs'],
    lineHeight: typography.lineHeight['2xs'],
    textAlign: 'center',
    maxWidth: 260,
  },
});
