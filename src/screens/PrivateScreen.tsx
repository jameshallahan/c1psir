import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Modal,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Button } from '../components';
import { RootStackParamList, Property, Whisper } from '../types';
import { colors, typography, spacing, borderRadius, shadows, statusColors } from '../theme';
import { useAuth } from '../context/AuthContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { properties as seedProperties, whispers } from '../data/seed';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Filter properties by status
const comingSoonProperties = seedProperties.filter((p) => p.status === 'coming_soon');
const offMarketProperties = seedProperties.filter((p) => p.status === 'off_market');
const quietlyAvailableProperties = seedProperties.filter((p) => p.status === 'quietly_available');

export default function PrivateScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { isAuthenticated, user } = useAuth();
  const { isPropertySaved, toggleSaveProperty } = useSavedProperties();
  const [showAccessModal, setShowAccessModal] = useState(false);

  const handlePropertyPress = (property: Property) => {
    if (property.status === 'off_market' && !isAuthenticated) {
      setShowAccessModal(true);
      return;
    }
    navigation.navigate('PropertyStory', {
      propertyId: property.id,
      slug: property.slug,
    });
  };

  const handleRegister = () => {
    setShowAccessModal(false);
    navigation.navigate('Registration', { returnTo: 'Private' });
  };

  const renderSectionHeader = (title: string, description: string, icon: string) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionIcon}>{icon}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionDescription}>{description}</Text>
    </View>
  );

  const renderPropertyCard = (property: Property, isLocked: boolean = false) => (
    <Pressable
      key={property.id}
      style={styles.propertyCard}
      onPress={() => handlePropertyPress(property)}
    >
      <View style={styles.propertyImageContainer}>
        <Image
          source={{ uri: property.images[0]?.url }}
          style={[styles.propertyImage, isLocked && styles.blurredImage]}
          contentFit="cover"
          blurRadius={isLocked ? 15 : 0}
        />
        {isLocked && (
          <View style={styles.lockedOverlay}>
            <Text style={styles.lockedIcon}>🔒</Text>
            <Text style={styles.lockedText}>Register to view</Text>
          </View>
        )}
        <View style={[styles.statusBadge, { backgroundColor: statusColors[property.status] }]}>
          <Text style={styles.statusText}>
            {property.status === 'coming_soon' ? 'Coming Soon' : 'Off Market'}
          </Text>
        </View>
      </View>
      <View style={styles.propertyInfo}>
        <Text style={styles.propertyLocation}>{property.location}</Text>
        <Text style={styles.propertyTitle} numberOfLines={2}>
          {isLocked ? 'Register to see details' : property.title}
        </Text>
        {!isLocked && (
          <Text style={styles.propertyStyle}>{property.architectural_style}</Text>
        )}
      </View>
    </Pressable>
  );

  const renderWhisper = (whisper: Whisper, index: number) => (
    <Animated.View
      key={whisper.id}
      style={styles.whisperCard}
      entering={FadeInDown.delay(index * 100).duration(400)}
    >
      <Text style={styles.whisperIcon}>👂</Text>
      <Text style={styles.whisperContent}>{whisper.content}</Text>
      <Text style={styles.whisperDate}>
        {new Date(whisper.published_at).toLocaleDateString('en-AU', {
          day: 'numeric',
          month: 'short',
        })}
      </Text>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Private Access</Text>
          <Text style={styles.headerSubtitle}>
            Exclusive properties and market intelligence
          </Text>
        </View>

        {/* Access Level Indicator */}
        {isAuthenticated && (
          <Animated.View style={styles.accessBadge} entering={FadeIn.duration(400)}>
            <Text style={styles.accessBadgeText}>
              {user?.access_level === 'inner_circle'
                ? '⭐ Inner Circle Member'
                : '✓ Registered'}
            </Text>
          </Animated.View>
        )}

        {/* Coming Soon Section */}
        <View style={styles.section}>
          {renderSectionHeader(
            'Coming Soon',
            'Properties preparing to launch in the next 2-4 weeks',
            '🔜'
          )}
          {comingSoonProperties.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {comingSoonProperties.map((property) => renderPropertyCard(property))}
            </ScrollView>
          ) : (
            <View style={styles.emptySection}>
              <Text style={styles.emptyText}>No coming soon properties at the moment</Text>
            </View>
          )}
        </View>

        {/* Off Market Section */}
        <View style={styles.section}>
          {renderSectionHeader(
            'Off Market',
            'Available but not publicly advertised',
            '🤫'
          )}
          {offMarketProperties.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {offMarketProperties.map((property) =>
                renderPropertyCard(property, !isAuthenticated)
              )}
            </ScrollView>
          ) : (
            <View style={styles.emptySection}>
              <Text style={styles.emptyText}>No off-market properties available</Text>
            </View>
          )}

          {!isAuthenticated && (
            <View style={styles.registerPrompt}>
              <Text style={styles.registerPromptText}>
                Create your profile to access off-market opportunities
              </Text>
              <Button
                title="Register now"
                variant="primary"
                size="medium"
                onPress={handleRegister}
              />
            </View>
          )}
        </View>

        {/* Quietly Available */}
        {quietlyAvailableProperties.length > 0 && (
          <View style={styles.section}>
            {renderSectionHeader(
              'Quietly Available',
              'For sale but marketed discreetly',
              '🔐'
            )}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {quietlyAvailableProperties.map((property) => renderPropertyCard(property))}
            </ScrollView>
          </View>
        )}

        {/* Whispers Section */}
        <View style={styles.section}>
          {renderSectionHeader(
            'Whispers',
            'Market intelligence and insights',
            '👂'
          )}
          <View style={styles.whispersContainer}>
            {whispers.map((whisper, index) => renderWhisper(whisper, index))}
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: insets.bottom + 100 }} />
      </ScrollView>

      {/* Access Modal */}
      <Modal
        visible={showAccessModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAccessModal(false)}
      >
        <View style={[styles.modalContainer, { paddingTop: insets.top + spacing.comfortable }]}>
          <View style={styles.modalContent}>
            <Text style={styles.modalIcon}>🔐</Text>
            <Text style={styles.modalTitle}>You're about to see properties before anyone else</Text>
            <Text style={styles.modalDescription}>
              Create your profile to access off-market opportunities, coming soon properties, and personalized alerts.
            </Text>

            <View style={styles.modalBenefits}>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✓</Text>
                <Text style={styles.benefitText}>Properties never publicly advertised</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✓</Text>
                <Text style={styles.benefitText}>Early access to coming listings</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✓</Text>
                <Text style={styles.benefitText}>Tailored to your interests</Text>
              </View>
            </View>

            <Button
              title="Continue"
              variant="primary"
              size="large"
              fullWidth
              onPress={handleRegister}
            />
            <Pressable
              style={styles.modalSkip}
              onPress={() => setShowAccessModal(false)}
            >
              <Text style={styles.modalSkipText}>Maybe later</Text>
            </Pressable>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.generous,
  },
  header: {
    padding: spacing.default,
    paddingTop: spacing.comfortable,
  },
  headerTitle: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.gray[900],
  },
  headerSubtitle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  accessBadge: {
    alignSelf: 'flex-start',
    marginLeft: spacing.default,
    marginBottom: spacing.default,
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight,
    backgroundColor: colors.accent.sand,
    borderRadius: borderRadius.full,
  },
  accessBadgeText: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary.navy,
  },
  section: {
    marginBottom: spacing.comfortable,
  },
  sectionHeader: {
    padding: spacing.default,
    paddingBottom: spacing.tight,
  },
  sectionIcon: {
    fontSize: 24,
    marginBottom: spacing.tight,
  },
  sectionTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  sectionDescription: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  horizontalScroll: {
    paddingHorizontal: spacing.default,
    gap: spacing.default,
  },
  propertyCard: {
    width: 280,
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.card,
  },
  propertyImageContainer: {
    width: '100%',
    height: 180,
    position: 'relative',
  },
  propertyImage: {
    width: '100%',
    height: '100%',
  },
  blurredImage: {
    opacity: 0.7,
  },
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedIcon: {
    fontSize: 32,
    marginBottom: spacing.tight,
  },
  lockedText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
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
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  propertyInfo: {
    padding: spacing.default,
  },
  propertyLocation: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[400],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  propertyTitle: {
    fontSize: typography.fontSize.bodyLarge,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginTop: spacing.micro,
  },
  propertyStyle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  emptySection: {
    padding: spacing.default,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    fontStyle: 'italic',
  },
  registerPrompt: {
    margin: spacing.default,
    padding: spacing.comfortable,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
    alignItems: 'center',
  },
  registerPromptText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    textAlign: 'center',
    marginBottom: spacing.default,
  },
  whispersContainer: {
    padding: spacing.default,
    gap: spacing.default,
  },
  whisperCard: {
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent.gold,
  },
  whisperIcon: {
    fontSize: 16,
    marginBottom: spacing.tight,
  },
  whisperContent: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    lineHeight: typography.fontSize.body * 1.5,
    fontStyle: 'italic',
  },
  whisperDate: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.tight,
  },

  // Modal
  modalContainer: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
    padding: spacing.default,
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalIcon: {
    fontSize: 48,
    marginBottom: spacing.comfortable,
  },
  modalTitle: {
    fontSize: typography.fontSize.h2,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    textAlign: 'center',
    marginBottom: spacing.default,
  },
  modalDescription: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    textAlign: 'center',
    marginBottom: spacing.comfortable,
    lineHeight: typography.fontSize.body * 1.5,
  },
  modalBenefits: {
    alignSelf: 'stretch',
    marginBottom: spacing.generous,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.tight,
  },
  benefitIcon: {
    fontSize: typography.fontSize.body,
    color: colors.semantic.success,
    marginRight: spacing.tight,
    fontWeight: typography.fontWeight.bold,
  },
  benefitText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
  },
  modalSkip: {
    marginTop: spacing.default,
    padding: spacing.default,
  },
  modalSkipText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
  },
});
