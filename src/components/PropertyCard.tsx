import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  GestureResponderEvent,
} from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Property } from '../types';
import { colors, typography, spacing, borderRadius, shadows, statusColors, statusLabels } from '../theme';
import SaveButton from './SaveButton';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - spacing.default * 2;
const CARD_IMAGE_HEIGHT = (CARD_WIDTH * 9) / 16; // 16:9 aspect ratio

interface PropertyCardProps {
  property: Property;
  onPress: (property: Property) => void;
  onLongPress?: (property: Property, event: GestureResponderEvent) => void;
  isSaved?: boolean;
  onToggleSave?: (property: Property) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function PropertyCard({
  property,
  onPress,
  onLongPress,
  isSaved = false,
  onToggleSave,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = () => {
    onPress(property);
  };

  const handleLongPress = (event: GestureResponderEvent) => {
    if (onLongPress) {
      onLongPress(property, event);
    }
  };

  const handleImageSwipe = (direction: 'left' | 'right') => {
    const images = property.images;
    if (images.length <= 1) return;

    if (direction === 'left' && currentImageIndex < images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else if (direction === 'right' && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const currentImage = property.images[currentImageIndex];
  const statusColor = statusColors[property.status] || colors.gray[400];
  const statusLabel = statusLabels[property.status] || property.status;

  return (
    <AnimatedPressable
      style={[styles.container, animatedStyle]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onLongPress={handleLongPress}
      delayLongPress={300}
    >
      {/* Hero Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: currentImage?.url }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />

        {/* Status Badge */}
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{statusLabel}</Text>
        </View>

        {/* Save Button */}
        {onToggleSave && (
          <View style={styles.saveButtonContainer}>
            <SaveButton
              isSaved={isSaved}
              onPress={() => onToggleSave(property)}
              size={24}
            />
          </View>
        )}

        {/* Image Pagination Dots */}
        {property.images.length > 1 && (
          <View style={styles.paginationContainer}>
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

        {/* Gradient Overlay for Text */}
        <View style={styles.gradientOverlay} />

        {/* Text Overlay */}
        <View style={styles.textOverlay}>
          <Text style={styles.location}>{property.location}</Text>
          <Text style={styles.architecturalStyle}>{property.architectural_style}</Text>
        </View>
      </View>

      {/* Card Footer */}
      <View style={styles.footer}>
        <Text style={styles.title} numberOfLines={1}>
          {property.title}
        </Text>
        <Text style={styles.priceDisplay}>{property.price_display}</Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginHorizontal: spacing.default,
    marginBottom: spacing.comfortable,
    backgroundColor: colors.primary.warmWhite,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.card,
  },
  imageContainer: {
    width: '100%',
    height: CARD_IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  statusBadge: {
    position: 'absolute',
    top: spacing.tight,
    left: spacing.tight,
    paddingHorizontal: spacing.tight,
    paddingVertical: spacing.micro,
    borderRadius: borderRadius.small,
  },
  statusText: {
    color: colors.white,
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wide,
  },
  saveButtonContainer: {
    position: 'absolute',
    top: spacing.tight,
    right: spacing.tight,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: spacing.luxurious,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'transparent',
    // Linear gradient simulation
    borderTopWidth: 0,
  },
  textOverlay: {
    position: 'absolute',
    bottom: spacing.default,
    left: spacing.default,
    right: spacing.default,
  },
  location: {
    color: colors.white,
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  architecturalStyle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.regular,
    marginTop: spacing.micro,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  footer: {
    padding: spacing.default,
  },
  title: {
    color: colors.gray[900],
    fontSize: typography.fontSize.bodyLarge,
    fontWeight: typography.fontWeight.medium,
  },
  priceDisplay: {
    color: colors.gray[700],
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.regular,
    marginTop: spacing.micro,
  },
});
