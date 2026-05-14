import { StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, letterSpacing, spacing, typography, fontWeight } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  /** e.g. neighborhood or city line */
  contextLine: string;
};

export function DiscoverHero({ contextLine }: Props) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  return (
    <View style={styles.wrap}>
      <Text style={[styles.eyebrow, { color: c.muted, letterSpacing: letterSpacing.wide }]}>
        {contextLine}
      </Text>
      <Text
        style={[
          styles.title,
          {
            color: c.text,
            fontFamily: Fonts?.sans ?? undefined,
            letterSpacing: letterSpacing.tight,
          },
        ]}>
        Discover
      </Text>
      <Text style={[styles.lede, { color: c.muted }]}>
        Curated things happening near you — tight lists, less noise.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  eyebrow: {
    fontSize: typography.fontSize['2xs'],
    lineHeight: typography.lineHeight['2xs'],
    fontWeight: fontWeight.semibold,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    lineHeight: typography.lineHeight['3xl'],
    fontWeight: fontWeight.semibold,
  },
  lede: {
    marginTop: spacing.xs,
    fontSize: typography.fontSize.sm,
    lineHeight: typography.lineHeight.sm,
    fontWeight: fontWeight.regular,
    maxWidth: 340,
  },
});
