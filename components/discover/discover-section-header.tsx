import { StyleSheet, Text, View } from 'react-native';

import { Colors, spacing, typography, fontWeight, letterSpacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  title: string;
};

export function DiscoverSectionHeader({ title }: Props) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  return (
    <View style={styles.wrap}>
      <Text
        style={[
          styles.title,
          {
            color: c.text,
            letterSpacing: letterSpacing.tight,
          },
        ]}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: spacing['2xl'],
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    fontWeight: fontWeight.semibold,
  },
});
