import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  Share,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  FadeIn,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Button, SaveButton } from '../components';
import { RootStackParamList, Property } from '../types';
import { colors, typography, spacing, borderRadius, statusColors, statusLabels } from '../theme';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { properties as seedProperties } from '../data/seed';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_HEIGHT * 0.5;

type PropertyStoryRouteProp = RouteProp<RootStackParamList, 'PropertyStory'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PropertyStoryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<PropertyStoryRouteProp>();
  const { isPropertySaved, toggleSaveProperty } = useSavedProperties();

  const { propertyId, slug } = route.params;
  const property = seedProperties.find((p) => p.id === propertyId || p.slug === slug);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollY = useSharedValue(0);
  const imageScrollRef = useRef<ScrollView>(null);

  if (!property) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Property not found</Text>
        <Button
          title="Go back"
          variant="outline"
          onPress={() => navigation.goBack()}
          style={{ marginTop: spacing.default }}
        />
      </View>
    );
  }

  const statusColor = statusColors[property.status] || colors.gray[400];
  const statusLabel = statusLabels[property.status] || property.status;
  const isSaved = isPropertySaved(property.id);

  const handleToggleSave = async () => {
    await toggleSaveProperty(property);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: property.title,
        message: `Check out this property: ${property.title} in ${property.location}`,
        url: `https://peninsulasothebys.com.au/properties/${property.slug}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleEnquire = () => {
    // Navigate to concierge flow or show enquiry modal
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // For now, just show an alert-like action
    navigation.navigate('ConciergeFlow', { type: 'advice' });
  };

  const handleImageScroll = (event: { nativeEvent: { contentOffset: { x: number } } }) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    if (index !== currentImageIndex) {
      setCurrentImageIndex(index);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 100], [0, 1], Extrapolation.CLAMP),
    backgroundColor: `rgba(253, 252, 250, ${interpolate(
      scrollY.value,
      [0, 100],
      [0, 1],
      Extrapolation.CLAMP
    )})`,
  }));

  return (
    <View style={styles.container}>
      {/* Animated Header */}
      <Animated.View
        style={[
          styles.header,
          { paddingTop: insets.top },
          headerAnimatedStyle,
        ]}
      >
        <Pressable
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.headerButtonText}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {property.title}
        </Text>
        <Pressable style={styles.headerButton} onPress={handleShare}>
          <Text style={styles.headerButtonText}>↗</Text>
        </Pressable>
      </Animated.View>

      {/* Fixed Back Button (visible when header is transparent) */}
      <Pressable
        style={[styles.floatingBackButton, { top: insets.top + spacing.tight }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.floatingBackButtonText}>←</Text>
      </Pressable>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          scrollY.value = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
      >
        {/* Image Gallery */}
        <View style={styles.imageContainer}>
          <ScrollView
            ref={imageScrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleImageScroll}
            scrollEventThrottle={16}
          >
            {property.images.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image.url }}
                style={styles.image}
                contentFit="cover"
                transition={200}
              />
            ))}
          </ScrollView>

          {/* Save & Share Buttons */}
          <View style={[styles.imageActions, { top: insets.top + spacing.default }]}>
            <Pressable style={styles.actionButton} onPress={handleShare}>
              <Text style={styles.actionButtonText}>↗</Text>
            </Pressable>
            <SaveButton
              isSaved={isSaved}
              onPress={handleToggleSave}
              size={22}
            />
          </View>

          {/* Pagination */}
          {property.images.length > 1 && (
            <View style={styles.pagination}>
              {property.images.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    index === currentImageIndex && styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>
          )}

          {/* Status Badge */}
          <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
            <Text style={styles.statusText}>{statusLabel}</Text>
          </View>
        </View>

        {/* Content */}
        <Animated.View
          style={styles.content}
          entering={FadeIn.delay(100).duration(400)}
        >
          {/* Header Info */}
          <View style={styles.propertyHeader}>
            <Text style={styles.location}>{property.location}</Text>
            <Text style={styles.architecturalStyle}>{property.architectural_style}</Text>
            <Text style={styles.title}>{property.title}</Text>
          </View>

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.priceValue}>{property.price_display}</Text>
          </View>

          {/* Narrative */}
          <View style={styles.narrativeContainer}>
            {property.narrative.split('\n\n').map((paragraph, index) => (
              <Text key={index} style={styles.narrativeParagraph}>
                {paragraph}
              </Text>
            ))}
          </View>

          {/* Property Details */}
          {property.details && (
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Details</Text>
              <View style={styles.detailsGrid}>
                {property.details.bedrooms && (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Bedrooms</Text>
                    <Text style={styles.detailValue}>{property.details.bedrooms}</Text>
                  </View>
                )}
                {property.details.land_size && (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Land</Text>
                    <Text style={styles.detailValue}>{property.details.land_size}</Text>
                  </View>
                )}
                {property.details.year_built && (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Year built</Text>
                    <Text style={styles.detailValue}>{property.details.year_built}</Text>
                  </View>
                )}
                {property.details.architect && (
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Architect</Text>
                    <Text style={styles.detailValue}>{property.details.architect}</Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Location Context */}
          {property.location_context && (
            <View style={styles.locationContextContainer}>
              <Text style={styles.sectionTitle}>Location</Text>
              {property.location_context.beach_distance && (
                <View style={styles.locationItem}>
                  <Text style={styles.locationIcon}>🏖</Text>
                  <Text style={styles.locationText}>
                    Beach: {property.location_context.beach_distance}
                  </Text>
                </View>
              )}
              {property.location_context.village_distance && (
                <View style={styles.locationItem}>
                  <Text style={styles.locationIcon}>🏘</Text>
                  <Text style={styles.locationText}>
                    Village: {property.location_context.village_distance}
                  </Text>
                </View>
              )}
              {property.location_context.melbourne_distance && (
                <View style={styles.locationItem}>
                  <Text style={styles.locationIcon}>🏙</Text>
                  <Text style={styles.locationText}>
                    Melbourne: {property.location_context.melbourne_distance}
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* Agent */}
          {property.agent && (
            <View style={styles.agentContainer}>
              <Image
                source={{ uri: property.agent.photo_url }}
                style={styles.agentPhoto}
                contentFit="cover"
              />
              <View style={styles.agentInfo}>
                <Text style={styles.agentName}>{property.agent.name}</Text>
                <Text style={styles.agentTitle}>{property.agent.title}</Text>
              </View>
            </View>
          )}

          {/* Bottom Spacing */}
          <View style={{ height: insets.bottom + 100 }} />
        </Animated.View>
      </ScrollView>

      {/* Fixed CTA */}
      <View style={[styles.ctaContainer, { paddingBottom: insets.bottom + spacing.default }]}>
        <Button
          title="Request private viewing"
          variant="primary"
          size="large"
          fullWidth
          onPress={handleEnquire}
        />
        <View style={styles.ctaSecondary}>
          <Pressable style={styles.ctaSecondaryButton} onPress={handleEnquire}>
            <Text style={styles.ctaSecondaryText}>Ask a question</Text>
          </Pressable>
          <Text style={styles.ctaDivider}>•</Text>
          <Pressable style={styles.ctaSecondaryButton}>
            <Text style={styles.ctaSecondaryText}>Save for later</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: typography.fontSize.bodyLarge,
    color: colors.gray[700],
  },
  scrollView: {
    flex: 1,
  },

  // Header
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.default,
    paddingBottom: spacing.tight,
    zIndex: 100,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  headerButtonText: {
    fontSize: 20,
    color: colors.gray[900],
  },
  headerTitle: {
    flex: 1,
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    textAlign: 'center',
    marginHorizontal: spacing.tight,
  },
  floatingBackButton: {
    position: 'absolute',
    left: spacing.default,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 99,
  },
  floatingBackButtonText: {
    fontSize: 22,
    color: colors.white,
    fontWeight: typography.fontWeight.semibold,
  },

  // Image Gallery
  imageContainer: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
  imageActions: {
    position: 'absolute',
    right: spacing.default,
    flexDirection: 'row',
    gap: spacing.tight,
  },
  actionButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  actionButtonText: {
    fontSize: 18,
    color: colors.white,
  },
  pagination: {
    position: 'absolute',
    bottom: spacing.default,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.micro,
  },
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  paginationDotActive: {
    backgroundColor: colors.white,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusBadge: {
    position: 'absolute',
    bottom: spacing.default,
    left: spacing.default,
    paddingHorizontal: spacing.tight,
    paddingVertical: spacing.micro,
    borderRadius: borderRadius.small,
  },
  statusText: {
    color: colors.white,
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Content
  content: {
    padding: spacing.default,
    paddingTop: spacing.comfortable,
  },
  propertyHeader: {
    marginBottom: spacing.comfortable,
  },
  location: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[400],
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.micro,
  },
  architecturalStyle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    marginBottom: spacing.tight,
  },
  title: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    lineHeight: typography.fontSize.h1 * 1.2,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.default,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.gray[200],
    marginBottom: spacing.comfortable,
  },
  priceLabel: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
  },
  priceValue: {
    fontSize: typography.fontSize.bodyLarge,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  narrativeContainer: {
    marginBottom: spacing.comfortable,
  },
  narrativeParagraph: {
    fontSize: typography.fontSize.bodyLarge,
    color: colors.gray[700],
    lineHeight: typography.fontSize.bodyLarge * 1.6,
    marginBottom: spacing.default,
  },
  sectionTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.default,
  },
  detailsContainer: {
    marginBottom: spacing.comfortable,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.tight,
  },
  detailItem: {
    width: '50%',
    paddingHorizontal: spacing.tight,
    marginBottom: spacing.default,
  },
  detailLabel: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginBottom: spacing.micro,
  },
  detailValue: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
  },
  locationContextContainer: {
    marginBottom: spacing.comfortable,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.tight,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: spacing.tight,
  },
  locationText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
  },
  agentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
    marginBottom: spacing.comfortable,
  },
  agentPhoto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: spacing.default,
  },
  agentInfo: {
    flex: 1,
  },
  agentName: {
    fontSize: typography.fontSize.bodyLarge,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  agentTitle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },

  // CTA
  ctaContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.primary.warmWhite,
    padding: spacing.default,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  ctaSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.default,
  },
  ctaSecondaryButton: {
    paddingHorizontal: spacing.tight,
  },
  ctaSecondaryText: {
    fontSize: typography.fontSize.body,
    color: colors.primary.navy,
    fontWeight: typography.fontWeight.medium,
  },
  ctaDivider: {
    color: colors.gray[400],
    marginHorizontal: spacing.tight,
  },
});
