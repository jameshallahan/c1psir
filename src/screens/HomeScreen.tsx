import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  Pressable,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { PropertyCard, SkeletonCard, ChipSelector, Button } from '../components';
import { Property, PropertyStatus, RootStackParamList } from '../types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { properties as seedProperties, peninsulaLocations } from '../data/seed';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const statusFilters: { label: string; value: PropertyStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'For Sale', value: 'live' },
  { label: 'Quietly Available', value: 'quietly_available' },
  { label: 'Sold', value: 'sold' },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { isPropertySaved, toggleSaveProperty } = useSavedProperties();

  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Filter state
  const [selectedStatus, setSelectedStatus] = useState<PropertyStatus | 'all'>('all');
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  // Filter properties based on selections
  const filteredProperties = useMemo(() => {
    let filtered = [...seedProperties];

    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter((p) => p.status === selectedStatus);
    }

    // Filter by location
    if (selectedLocations.length > 0) {
      filtered = filtered.filter((p) => selectedLocations.includes(p.location));
    }

    // Sort: featured first, then by published date
    filtered.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return new Date(b.published_at).getTime() - new Date(a.published_at).getTime();
    });

    return filtered;
  }, [selectedStatus, selectedLocations]);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    // Simulate refresh
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  }, []);

  const handlePropertyPress = useCallback(
    (property: Property) => {
      navigation.navigate('PropertyStory', {
        propertyId: property.id,
        slug: property.slug,
      });
    },
    [navigation]
  );

  const handleToggleSave = useCallback(
    async (property: Property) => {
      await toggleSaveProperty(property);
    },
    [toggleSaveProperty]
  );

  const clearFilters = () => {
    setSelectedStatus('all');
    setSelectedLocations([]);
  };

  const hasActiveFilters = selectedStatus !== 'all' || selectedLocations.length > 0;

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={styles.logo}>SOTHEBY'S</Text>
        <Text style={styles.logoSubtitle}>PENINSULA</Text>
      </View>

      {/* Status Filter Pills */}
      <View style={styles.statusFilters}>
        {statusFilters.map((filter) => (
          <Pressable
            key={filter.value}
            style={[
              styles.statusPill,
              selectedStatus === filter.value && styles.statusPillActive,
            ]}
            onPress={() => setSelectedStatus(filter.value)}
          >
            <Text
              style={[
                styles.statusPillText,
                selectedStatus === filter.value && styles.statusPillTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Filter Button */}
      <View style={styles.filterRow}>
        <Pressable
          style={styles.filterButton}
          onPress={() => setShowFilters(true)}
        >
          <Text style={styles.filterButtonIcon}>☰</Text>
          <Text style={styles.filterButtonText}>
            {hasActiveFilters
              ? `Filters (${selectedLocations.length > 0 ? selectedLocations.length : 1})`
              : 'Filter'}
          </Text>
        </Pressable>

        {hasActiveFilters && (
          <Pressable onPress={clearFilters}>
            <Text style={styles.clearFiltersText}>Clear all</Text>
          </Pressable>
        )}
      </View>
    </View>
  );

  const renderProperty = useCallback(
    ({ item, index }: { item: Property; index: number }) => (
      <Animated.View entering={FadeIn.delay(index * 50).duration(300)}>
        <PropertyCard
          property={item}
          onPress={handlePropertyPress}
          isSaved={isPropertySaved(item.id)}
          onToggleSave={handleToggleSave}
        />
      </Animated.View>
    ),
    [handlePropertyPress, handleToggleSave, isPropertySaved]
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No properties found</Text>
      <Text style={styles.emptySubtitle}>
        Try adjusting your filters to see more results.
      </Text>
      {hasActiveFilters && (
        <Button
          title="Clear filters"
          variant="outline"
          onPress={clearFilters}
          style={{ marginTop: spacing.default }}
        />
      )}
    </View>
  );

  const renderFooter = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingFooter}>
          <SkeletonCard />
        </View>
      );
    }
    return <View style={styles.listFooter} />;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={filteredProperties}
        keyExtractor={(item) => item.id}
        renderItem={renderProperty}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary.navy}
            colors={[colors.primary.navy]}
          />
        }
        onEndReachedThreshold={0.7}
        contentContainerStyle={styles.listContent}
      />

      {/* Filter Modal */}
      <Modal
        visible={showFilters}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowFilters(false)}
      >
        <View style={[styles.modalContainer, { paddingTop: insets.top }]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filters</Text>
            <Pressable onPress={() => setShowFilters(false)}>
              <Text style={styles.modalClose}>Done</Text>
            </Pressable>
          </View>

          <View style={styles.modalContent}>
            <ChipSelector
              label="Locations"
              options={peninsulaLocations}
              selected={selectedLocations}
              onSelect={setSelectedLocations}
              multiSelect
            />

            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>Property Status</Text>
              {statusFilters.map((filter) => (
                <Pressable
                  key={filter.value}
                  style={styles.filterOption}
                  onPress={() => setSelectedStatus(filter.value)}
                >
                  <Text style={styles.filterOptionText}>{filter.label}</Text>
                  {selectedStatus === filter.value && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.modalFooter}>
            <Button
              title="Clear all"
              variant="outline"
              onPress={clearFilters}
              style={{ flex: 1, marginRight: spacing.tight }}
            />
            <Button
              title="Show results"
              variant="primary"
              onPress={() => setShowFilters(false)}
              style={{ flex: 1, marginLeft: spacing.tight }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
  },
  listContent: {
    paddingBottom: spacing.generous,
  },
  header: {
    paddingHorizontal: spacing.default,
    paddingTop: spacing.default,
    paddingBottom: spacing.comfortable,
  },
  headerTop: {
    alignItems: 'center',
    marginBottom: spacing.comfortable,
  },
  logo: {
    fontSize: typography.fontSize.h2,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary.navy,
    letterSpacing: 4,
  },
  logoSubtitle: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[400],
    letterSpacing: 3,
    marginTop: spacing.micro,
  },
  statusFilters: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.tight,
    marginBottom: spacing.default,
  },
  statusPill: {
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight,
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
  },
  statusPillActive: {
    backgroundColor: colors.primary.navy,
  },
  statusPillText: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  statusPillTextActive: {
    color: colors.white,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight,
    backgroundColor: colors.gray[100],
    borderRadius: borderRadius.medium,
    gap: spacing.tight,
  },
  filterButtonIcon: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
  },
  filterButtonText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  clearFiltersText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary.navy,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.luxurious,
  },
  emptyTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.tight,
  },
  emptySubtitle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    textAlign: 'center',
  },
  loadingFooter: {
    paddingVertical: spacing.default,
  },
  listFooter: {
    height: spacing.generous,
  },

  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  modalTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  modalClose: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary.navy,
  },
  modalContent: {
    flex: 1,
    padding: spacing.default,
  },
  filterSection: {
    marginTop: spacing.comfortable,
  },
  filterSectionTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
    marginBottom: spacing.default,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  filterOptionText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[900],
  },
  checkmark: {
    fontSize: typography.fontSize.bodyLarge,
    color: colors.primary.navy,
    fontWeight: typography.fontWeight.semibold,
  },
  modalFooter: {
    flexDirection: 'row',
    padding: spacing.default,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
});
