import { StyleSheet, Text, View } from 'react-native';

import type { NearbyActivity } from '@/constants/discover-mock';
import { Colors, radius, spacing, typography, fontWeight } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  activity: NearbyActivity;
};

export function NearbyActivityCard({ activity }: Props) {
  const scheme = useColorScheme() ?? 'light';
  const c = Colors[scheme];

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: c.surface,
          borderColor: c.border,
        },
      ]}
      accessibilityLabel={`${activity.title}, ${activity.area}`}>
      <View style={[styles.thumb, { backgroundColor: c.border }]} />
      <View style={styles.body}>
        <Text style={[styles.title, { color: c.text }]} numberOfLines={2}>
          {activity.title}
        </Text>
        <Text style={[styles.meta, { color: c.muted }]} numberOfLines={1}>
          {activity.tag} · {activity.timeLabel} · {activity.area}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
  },
  body: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontSize: typography.fontSize.base,
    lineHeight: typography.lineHeight.base,
    fontWeight: fontWeight.semibold,
  },
  meta: {
    fontSize: typography.fontSize.xs,
    lineHeight: typography.lineHeight.xs,
    fontWeight: fontWeight.regular,
  },
});
