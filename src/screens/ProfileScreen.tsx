import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Button } from '../components';
import { RootStackParamList } from '../types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useAuth } from '../context/AuthContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ActionCardProps {
  icon: string;
  title: string;
  description?: string;
  onPress: () => void;
  badge?: number;
}

function ActionCard({ icon, title, description, onPress, badge }: ActionCardProps) {
  return (
    <Pressable style={styles.actionCard} onPress={onPress}>
      <View style={styles.actionIconContainer}>
        <Text style={styles.actionIcon}>{icon}</Text>
        {badge !== undefined && badge > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
      <View style={styles.actionContent}>
        <Text style={styles.actionTitle}>{title}</Text>
        {description && <Text style={styles.actionDescription}>{description}</Text>}
      </View>
      <Text style={styles.actionArrow}>→</Text>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { user, isAuthenticated, signOut } = useAuth();
  const { savedProperties } = useSavedProperties();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  const handleRegister = () => {
    navigation.navigate('Registration', {});
  };

  // Logged out state
  if (!isAuthenticated) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.loggedOutContent}
        >
          <Animated.View style={styles.loggedOutContainer} entering={FadeIn.duration(400)}>
            <Text style={styles.loggedOutIcon}>🏠</Text>
            <Text style={styles.loggedOutTitle}>Your Peninsula companion</Text>
            <Text style={styles.loggedOutDescription}>
              Create your profile to save properties, get early access to new listings,
              and receive tailored recommendations.
            </Text>

            <View style={styles.benefitsList}>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>💾</Text>
                <Text style={styles.benefitText}>Save properties you love</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>🔔</Text>
                <Text style={styles.benefitText}>Get early access to new listings</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>⭐</Text>
                <Text style={styles.benefitText}>Receive tailored recommendations</Text>
              </View>
            </View>

            <Button
              title="Create your profile"
              variant="primary"
              size="large"
              fullWidth
              onPress={handleRegister}
            />
          </Animated.View>
        </ScrollView>
      </View>
    );
  }

  // Logged in state
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <Animated.View style={styles.header} entering={FadeIn.duration(400)}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.name || 'Guest'} 👋</Text>
          {user?.access_level === 'inner_circle' && (
            <View style={styles.accessLevelBadge}>
              <Text style={styles.accessLevelText}>⭐ Inner Circle Member</Text>
            </View>
          )}
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View
          style={styles.section}
          entering={FadeInDown.delay(100).duration(400)}
        >
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('SavedProperties')}
            >
              <Text style={styles.quickActionIcon}>💾</Text>
              <Text style={styles.quickActionLabel}>Saved</Text>
              {savedProperties.length > 0 && (
                <View style={styles.quickActionBadge}>
                  <Text style={styles.quickActionBadgeText}>{savedProperties.length}</Text>
                </View>
              )}
            </Pressable>
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('Notifications')}
            >
              <Text style={styles.quickActionIcon}>🔔</Text>
              <Text style={styles.quickActionLabel}>Alerts</Text>
            </Pressable>
            <Pressable
              style={styles.quickAction}
              onPress={() => navigation.navigate('Settings')}
            >
              <Text style={styles.quickActionIcon}>⚙️</Text>
              <Text style={styles.quickActionLabel}>Settings</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Concierge Section */}
        <Animated.View
          style={styles.section}
          entering={FadeInDown.delay(200).duration(400)}
        >
          <Text style={styles.sectionTitle}>How can we help?</Text>
          <View style={styles.conciergeCards}>
            <ActionCard
              icon="🏡"
              title="Thinking of selling?"
              description="Explore your options with no obligation"
              onPress={() => navigation.navigate('ConciergeFlow', { type: 'thinking_selling' })}
            />
            <ActionCard
              icon="💰"
              title="What's my home worth?"
              description="Get a professional market appraisal"
              onPress={() => navigation.navigate('ConciergeFlow', { type: 'appraisal' })}
            />
            <ActionCard
              icon="🔍"
              title="Looking in 6-12 months?"
              description="Set up your search preferences"
              onPress={() => navigation.navigate('ConciergeFlow', { type: 'looking_future' })}
            />
            <ActionCard
              icon="💬"
              title="Just need advice"
              description="Connect with our team"
              onPress={() => navigation.navigate('ConciergeFlow', { type: 'advice' })}
            />
          </View>
        </Animated.View>

        {/* Recent Activity */}
        {savedProperties.length > 0 && (
          <Animated.View
            style={styles.section}
            entering={FadeInDown.delay(300).duration(400)}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recently Saved</Text>
              <Pressable onPress={() => navigation.navigate('SavedProperties')}>
                <Text style={styles.seeAllText}>See all</Text>
              </Pressable>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentSavedScroll}
            >
              {savedProperties.slice(0, 5).map((saved) => (
                <Pressable
                  key={saved.property_id}
                  style={styles.recentSavedCard}
                  onPress={() =>
                    navigation.navigate('PropertyStory', {
                      propertyId: saved.property_id,
                      slug: saved.property?.slug || '',
                    })
                  }
                >
                  <Image
                    source={{ uri: saved.property?.images[0]?.url }}
                    style={styles.recentSavedImage}
                    contentFit="cover"
                  />
                  <Text style={styles.recentSavedTitle} numberOfLines={1}>
                    {saved.property?.title}
                  </Text>
                  <Text style={styles.recentSavedLocation}>
                    {saved.property?.location}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </Animated.View>
        )}

        {/* Your Preferences */}
        {user?.preferences && (
          <Animated.View
            style={styles.section}
            entering={FadeInDown.delay(400).duration(400)}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Preferences</Text>
              <Pressable onPress={() => navigation.navigate('Settings')}>
                <Text style={styles.seeAllText}>Edit</Text>
              </Pressable>
            </View>
            <View style={styles.preferencesCard}>
              {user.preferences.locations.length > 0 && (
                <View style={styles.preferenceRow}>
                  <Text style={styles.preferenceLabel}>Locations</Text>
                  <Text style={styles.preferenceValue}>
                    {user.preferences.locations.join(', ')}
                  </Text>
                </View>
              )}
              {user.preferences.budget_range && (
                <View style={styles.preferenceRow}>
                  <Text style={styles.preferenceLabel}>Budget</Text>
                  <Text style={styles.preferenceValue}>{user.preferences.budget_range}</Text>
                </View>
              )}
              {user.preferences.intent && (
                <View style={styles.preferenceRow}>
                  <Text style={styles.preferenceLabel}>Timeline</Text>
                  <Text style={styles.preferenceValue}>{user.preferences.intent}</Text>
                </View>
              )}
            </View>
          </Animated.View>
        )}

        {/* Account */}
        <Animated.View
          style={styles.section}
          entering={FadeInDown.delay(500).duration(400)}
        >
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.accountCard}>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Email</Text>
              <Text style={styles.accountValue}>{user?.email}</Text>
            </View>
            {user?.mobile && (
              <View style={styles.accountRow}>
                <Text style={styles.accountLabel}>Mobile</Text>
                <Text style={styles.accountValue}>{user.mobile}</Text>
              </View>
            )}
          </View>

          <Button
            title="Sign out"
            variant="ghost"
            onPress={handleSignOut}
            style={{ marginTop: spacing.default }}
          />
        </Animated.View>

        {/* Bottom Spacing */}
        <View style={{ height: insets.bottom + 100 }} />
      </ScrollView>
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

  // Logged out state
  loggedOutContent: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.default,
  },
  loggedOutContainer: {
    alignItems: 'center',
    paddingVertical: spacing.luxurious,
  },
  loggedOutIcon: {
    fontSize: 64,
    marginBottom: spacing.comfortable,
  },
  loggedOutTitle: {
    fontSize: typography.fontSize.h2,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    textAlign: 'center',
    marginBottom: spacing.default,
  },
  loggedOutDescription: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    textAlign: 'center',
    lineHeight: typography.fontSize.body * 1.5,
    marginBottom: spacing.comfortable,
  },
  benefitsList: {
    alignSelf: 'stretch',
    marginBottom: spacing.comfortable,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.default,
  },
  benefitIcon: {
    fontSize: 24,
    marginRight: spacing.default,
  },
  benefitText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
  },

  // Logged in state
  header: {
    padding: spacing.default,
    paddingTop: spacing.comfortable,
  },
  welcomeText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
  },
  userName: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.gray[900],
    marginTop: spacing.micro,
  },
  accessLevelBadge: {
    alignSelf: 'flex-start',
    marginTop: spacing.tight,
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight,
    backgroundColor: colors.accent.gold,
    borderRadius: borderRadius.full,
  },
  accessLevelText: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
  },
  section: {
    padding: spacing.default,
    paddingTop: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.default,
  },
  sectionTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.default,
  },
  seeAllText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary.navy,
    marginBottom: spacing.default,
  },

  // Quick actions
  quickActionsGrid: {
    flexDirection: 'row',
    gap: spacing.default,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
    position: 'relative',
  },
  quickActionIcon: {
    fontSize: 28,
    marginBottom: spacing.tight,
  },
  quickActionLabel: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  quickActionBadge: {
    position: 'absolute',
    top: spacing.tight,
    right: spacing.tight,
    backgroundColor: colors.semantic.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionBadgeText: {
    fontSize: typography.fontSize.small,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },

  // Action cards (concierge)
  conciergeCards: {
    gap: spacing.tight,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.default,
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    ...shadows.subtle,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.medium,
    marginRight: spacing.default,
    position: 'relative',
  },
  actionIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.semantic.error,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: typography.fontSize.small,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  actionDescription: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  actionArrow: {
    fontSize: typography.fontSize.bodyLarge,
    color: colors.gray[400],
    marginLeft: spacing.tight,
  },

  // Recent saved
  recentSavedScroll: {
    gap: spacing.default,
    paddingRight: spacing.default,
  },
  recentSavedCard: {
    width: 140,
  },
  recentSavedImage: {
    width: 140,
    height: 100,
    borderRadius: borderRadius.medium,
    marginBottom: spacing.tight,
  },
  recentSavedTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
  },
  recentSavedLocation: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },

  // Preferences
  preferencesCard: {
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.tight,
  },
  preferenceLabel: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
  },
  preferenceValue: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing.default,
  },

  // Account
  accountCard: {
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.tight,
  },
  accountLabel: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
  },
  accountValue: {
    fontSize: typography.fontSize.body,
    color: colors.gray[900],
  },
});
