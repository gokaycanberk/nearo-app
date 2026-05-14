import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  CategoryPillRow,
  DiscoverHero,
  DiscoverSearchBar,
  DiscoverSectionHeader,
  MapPreviewCard,
  NearbyActivityCard,
} from '@/components/discover';
import { ThemedView } from '@/components/themed-view';
import { DISCOVER_CATEGORIES, DISCOVER_NEARBY } from '@/constants/discover-mock';
import { spacing } from '@/constants/theme';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { preparePlacesSearchRequest } from '@/services/places-search';

const SEARCH_DEBOUNCE_MS = 350;

export function DiscoverScreen() {
  const [categoryId, setCategoryId] = useState(DISCOVER_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    preparePlacesSearchRequest({
      query: debouncedSearch,
      categoryId,
    });
  }, [debouncedSearch, categoryId]);

  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={0}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag">
            <DiscoverHero contextLine="Today · Lower Manhattan" />
            <DiscoverSearchBar value={searchQuery} onChangeText={setSearchQuery} />
            <CategoryPillRow
              categories={DISCOVER_CATEGORIES}
              selectedId={categoryId}
              onSelect={setCategoryId}
            />
            <MapPreviewCard />
            <DiscoverSectionHeader title="Nearby" />
            <View style={styles.list}>
              {DISCOVER_NEARBY.map((item) => (
                <NearbyActivityCard key={item.id} activity={item} />
              ))}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  list: {
    gap: spacing.sm,
  },
});
