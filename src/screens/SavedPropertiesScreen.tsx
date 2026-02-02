import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button } from '../components';
import { RootStackParamList, SavedProperty } from '../types';
import { colors, typography, spacing, borderRadius, shadows, statusColors, statusLabels } from '../theme';
import { useSavedProperties } from '../context/SavedPropertiesContext';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SavedPropertiesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { savedProperties, unsaveProperty } = useSavedProperties();

  const handlePropertyPress = (saved: SavedProperty) => {
    if (saved.property) {
      navigation.navigate('PropertyStory', {
        propertyId: saved.property_id,
        slug: saved.property.slug,
      });
    }
  };

  const handleRemove = async (propertyId: string) => {
    await unsaveProperty(propertyId);
  };

  const renderItem = ({ item, index }: { item: SavedProperty; index: number }) => {
    const property = item.property;
    if (!property) return null;

    const statusColor = statusColors[property.status] || colors.gray[400];
    const statusLabel = statusLabels[property.status] || property.status;

    return (
      <Animated.View entering={FadeInDown.delay(index * 50).duration(300)}>
        <Pressable
          style={styles.card}
          onPress={() => handlePropertyPress(item)}
        >
          <Image
            source={{ uri: property.images[0]?.url }}
            style={styles.cardImage}
            contentFit="cover"
          />
          <View style={styles.cardContent}>
            <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
              <Text style={styles.statusText}>{statusLabel}</Text>
            </View>
            <Text style={styles.cardLocation}>{property.location}</Text>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {property.title}
            </Text>
            <Text style={styles.cardPrice}>{property.price_display}</Text>
            <Text style={styles.savedDate}>
              Saved {new Date(item.saved_at).toLocaleDateString('en-AU')}
            </Text>
          </View>
          <Pressable
            style={styles.removeButton}
            onPress={() => handleRemove(item.property_id)}
          >
            <Text style={styles.removeButtonText}>✕</Text>
          </Pressable>
        </Pressable>
      </Animated.View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>💾</Text>
      <Text style={styles.emptyTitle}>No saved properties</Text>
      <Text style={styles.emptyDescription}>
        Properties you save will appear here for easy access.
      </Text>
      <Button
        title="Browse properties"
        variant="primary"
        onPress={() => navigation.navigate('Main')}
        style={{ marginTop: spacing.default }}
      />
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Saved Properties</Text>
        <View style={styles.headerSpacer} />
      </View>

      <FlatList
        data={savedProperties}
        keyExtractor={(item) => item.property_id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[
          styles.listContent,
          savedProperties.length === 0 && styles.emptyList,
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: colors.gray[900],
  },
  headerTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  headerSpacer: {
    width: 44,
  },
  listContent: {
    padding: spacing.default,
    paddingBottom: 100,
  },
  emptyList: {
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    marginBottom: spacing.default,
    ...shadows.card,
  },
  cardImage: {
    width: 120,
    height: 120,
  },
  cardContent: {
    flex: 1,
    padding: spacing.default,
    justifyContent: 'center',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.tight,
    paddingVertical: spacing.micro,
    borderRadius: borderRadius.small,
    marginBottom: spacing.micro,
  },
  statusText: {
    fontSize: typography.fontSize.small,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardLocation: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginTop: spacing.micro,
  },
  cardPrice: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    marginTop: spacing.micro,
  },
  savedDate: {
    fontSize: typography.fontSize.small,
    color: colors.gray[400],
    marginTop: spacing.tight,
  },
  removeButton: {
    position: 'absolute',
    top: spacing.tight,
    right: spacing.tight,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray[100],
    borderRadius: 14,
  },
  removeButtonText: {
    fontSize: 14,
    color: colors.gray[400],
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.generous,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.default,
  },
  emptyTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.tight,
  },
  emptyDescription: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    textAlign: 'center',
  },
});
