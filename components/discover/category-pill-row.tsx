import { useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { DiscoverCategory } from '@/constants/discover-mock';
import { Colors, radius, spacing, typography, fontWeight, letterSpacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  categories: DiscoverCategory[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function CategoryPillRow({ categories, selectedId, onSelect }: Props) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  const renderPill = useCallback(
    (item: DiscoverCategory) => {
      const selected = item.id === selectedId;
      const bg = selected ? c.text : c.surface;
      const fg = selected ? c.background : c.muted;

      return (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          accessibilityState={{ selected }}
          onPress={() => onSelect(item.id)}
          style={({ pressed }) => [
            styles.pill,
            {
              backgroundColor: bg,
              opacity: pressed ? 0.92 : 1,
            },
          ]}>
          <Text
            style={[
              styles.pillLabel,
              {
                color: fg,
                letterSpacing: selected ? letterSpacing.tight : letterSpacing.normal,
              },
            ]}>
            {item.label}
          </Text>
        </Pressable>
      );
    },
    [c.background, c.muted, c.surface, c.text, onSelect, selectedId]
  );

  return (
    <View style={styles.outer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {categories.map(renderPill)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    marginTop: spacing.lg,
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
    paddingRight: spacing.lg,
  },
  pill: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    minHeight: 40,
    justifyContent: 'center',
  },
  pillLabel: {
    fontSize: typography.fontSize.xs,
    lineHeight: typography.lineHeight.xs,
    fontWeight: fontWeight.medium,
  },
});
