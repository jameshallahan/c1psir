import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { useAuth } from '../context/AuthContext';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { user } = useAuth();

  const [notifications, setNotifications] = React.useState(true);
  const [emailUpdates, setEmailUpdates] = React.useState(true);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingDescription}>
                  Get alerts for new properties and updates
                </Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.gray[200], true: colors.primary.navy }}
                thumbColor={colors.white}
              />
            </View>
            <View style={styles.settingRow}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Email Updates</Text>
                <Text style={styles.settingDescription}>
                  Receive weekly journal and market insights
                </Text>
              </View>
              <Switch
                value={emailUpdates}
                onValueChange={setEmailUpdates}
                trackColor={{ false: colors.gray[200], true: colors.primary.navy }}
                thumbColor={colors.white}
              />
            </View>
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.settingsCard}>
            <Pressable style={styles.menuItem}>
              <Text style={styles.menuLabel}>Edit Profile</Text>
              <Text style={styles.menuArrow}>→</Text>
            </Pressable>
            <Pressable style={styles.menuItem}>
              <Text style={styles.menuLabel}>Change Password</Text>
              <Text style={styles.menuArrow}>→</Text>
            </Pressable>
            <Pressable style={styles.menuItem}>
              <Text style={styles.menuLabel}>Connected Accounts</Text>
              <Text style={styles.menuArrow}>→</Text>
            </Pressable>
          </View>
        </View>

        {/* Privacy Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy</Text>
          <View style={styles.settingsCard}>
            <Pressable style={styles.menuItem}>
              <Text style={styles.menuLabel}>Privacy Policy</Text>
              <Text style={styles.menuArrow}>→</Text>
            </Pressable>
            <Pressable style={styles.menuItem}>
              <Text style={styles.menuLabel}>Terms of Service</Text>
              <Text style={styles.menuArrow}>→</Text>
            </Pressable>
            <Pressable style={styles.menuItem}>
              <Text style={styles.menuLabel}>Data Management</Text>
              <Text style={styles.menuArrow}>→</Text>
            </Pressable>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Peninsula Sotheby's v1.0.0</Text>
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.default,
    paddingBottom: 100,
  },
  section: {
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
  settingsCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.subtle,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.default,
  },
  settingLabel: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
  },
  settingDescription: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  menuLabel: {
    fontSize: typography.fontSize.body,
    color: colors.gray[900],
  },
  menuArrow: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: spacing.generous,
  },
  appVersion: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
  },
});
