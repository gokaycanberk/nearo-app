import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Platform, StyleSheet, TextInput, View } from 'react-native';

import { Colors, radius, spacing, typography, fontWeight } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmitEditing?: () => void;
};

/** Controlled discover search — same chrome as before, real TextInput inside. */
export function DiscoverSearchBar({
  value,
  onChangeText,
  placeholder = 'Search places, scenes, tickets…',
  onSubmitEditing,
}: Props) {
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
      ]}>
      <MaterialIcons name="search" size={22} color={c.muted} importantForAccessibility="no" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={c.muted}
        onSubmitEditing={onSubmitEditing}
        returnKeyType="search"
        blurOnSubmit={false}
        autoCapitalize="none"
        autoCorrect
        keyboardType="default"
        accessibilityRole="search"
        accessibilityLabel="Discover search"
        underlineColorAndroid="transparent"
        textAlignVertical={Platform.OS === 'android' ? 'center' : undefined}
        style={[
          styles.input,
          {
            color: c.text,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 48,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    margin: 0,
    padding: 0,
    paddingVertical: 0,
    minHeight: Platform.OS === 'android' ? 24 : 22,
    fontSize: typography.fontSize.sm,
    lineHeight: typography.lineHeight.sm,
    fontWeight: fontWeight.regular,
  },
});
