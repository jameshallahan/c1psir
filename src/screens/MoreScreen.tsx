import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { RootStackParamList } from '../types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface MenuItemProps {
  icon: string;
  title: string;
  subtitle?: string;
  onPress: () => void;
}

function MenuItem({ icon, title, subtitle, onPress }: MenuItemProps) {
  return (
    <Pressable style={styles.menuItem} onPress={onPress}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      <Text style={styles.menuArrow}>→</Text>
    </Pressable>
  );
}

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  const handleCall = () => {
    Linking.openURL('tel:+61397891234');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:hello@peninsulasothebys.com.au');
  };

  const handleWebsite = () => {
    Linking.openURL('https://peninsulasothebys.com.au');
  };

  const handleInstagram = () => {
    Linking.openURL('https://instagram.com/peninsulasothebys');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>More</Text>
        </View>

        {/* About Section */}
        <Animated.View entering={FadeInDown.delay(0).duration(400)}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.menuCard}>
              <MenuItem
                icon="🏛"
                title="About Sotheby's"
                subtitle="Our heritage and global network"
                onPress={handleWebsite}
              />
              <MenuItem
                icon="👥"
                title="Our Team"
                subtitle="Meet the Peninsula team"
                onPress={() => {}}
              />
              <MenuItem
                icon="🏆"
                title="Provenance"
                subtitle="Landmark sales and achievements"
                onPress={() => {}}
              />
            </View>
          </View>
        </Animated.View>

        {/* Contact Section */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact</Text>
            <View style={styles.menuCard}>
              <MenuItem
                icon="📞"
                title="Call us"
                subtitle="+61 3 9789 1234"
                onPress={handleCall}
              />
              <MenuItem
                icon="✉️"
                title="Email"
                subtitle="hello@peninsulasothebys.com.au"
                onPress={handleEmail}
              />
              <MenuItem
                icon="📍"
                title="Visit"
                subtitle="123 Ocean Beach Road, Sorrento"
                onPress={() => {}}
              />
            </View>
          </View>
        </Animated.View>

        {/* Social Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Follow Us</Text>
            <View style={styles.socialGrid}>
              <Pressable style={styles.socialButton} onPress={handleInstagram}>
                <Text style={styles.socialIcon}>📷</Text>
                <Text style={styles.socialLabel}>Instagram</Text>
              </Pressable>
              <Pressable style={styles.socialButton} onPress={() => {}}>
                <Text style={styles.socialIcon}>📘</Text>
                <Text style={styles.socialLabel}>Facebook</Text>
              </Pressable>
              <Pressable style={styles.socialButton} onPress={() => {}}>
                <Text style={styles.socialIcon}>💼</Text>
                <Text style={styles.socialLabel}>LinkedIn</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>

        {/* Settings Section */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Settings</Text>
            <View style={styles.menuCard}>
              <MenuItem
                icon="🔔"
                title="Notifications"
                subtitle="Manage your alerts"
                onPress={() => navigation.navigate('Notifications')}
              />
              <MenuItem
                icon="🔒"
                title="Privacy"
                subtitle="Your data and preferences"
                onPress={() => {}}
              />
              <MenuItem
                icon="📄"
                title="Terms of Service"
                onPress={() => {}}
              />
            </View>
          </View>
        </Animated.View>

        {/* App Info */}
        <Animated.View
          style={styles.appInfo}
          entering={FadeInDown.delay(400).duration(400)}
        >
          <Text style={styles.appName}>Peninsula Sotheby's</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.copyright}>© 2024 Sotheby's International Realty</Text>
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
  header: {
    padding: spacing.default,
    paddingTop: spacing.comfortable,
  },
  headerTitle: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.gray[900],
  },
  section: {
    paddingHorizontal: spacing.default,
    marginBottom: spacing.comfortable,
  },
  sectionTitle: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[400],
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.tight,
  },
  menuCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.subtle,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  menuIcon: {
    fontSize: 20,
    marginRight: spacing.default,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
  },
  menuSubtitle: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  menuArrow: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginLeft: spacing.tight,
  },
  socialGrid: {
    flexDirection: 'row',
    gap: spacing.tight,
  },
  socialButton: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.default,
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    ...shadows.subtle,
  },
  socialIcon: {
    fontSize: 24,
    marginBottom: spacing.tight,
  },
  socialLabel: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: spacing.generous,
    paddingHorizontal: spacing.default,
  },
  appName: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  appVersion: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  copyright: {
    fontSize: typography.fontSize.small,
    color: colors.gray[400],
    marginTop: spacing.tight,
  },
});
