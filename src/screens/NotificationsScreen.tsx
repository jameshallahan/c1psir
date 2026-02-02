import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

// Mock notifications data
const notifications = [
  {
    id: '1',
    type: 'property',
    title: 'New property matches your search',
    message: 'A new property in Sorrento has been listed that matches your preferences.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'journal',
    title: 'New journal post',
    message: '"Why February is Peninsula Magic" - Our latest insights on the market.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '3',
    type: 'price',
    title: 'Price update',
    message: 'A property you saved has had a price update.',
    time: '3 days ago',
    read: true,
  },
];

const typeIcons: Record<string, string> = {
  property: '🏠',
  journal: '📝',
  price: '💰',
  alert: '🔔',
};

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const renderNotification = (notification: typeof notifications[0]) => (
    <Pressable
      key={notification.id}
      style={[
        styles.notificationCard,
        !notification.read && styles.notificationUnread,
      ]}
    >
      <View style={styles.notificationIcon}>
        <Text style={styles.iconText}>{typeIcons[notification.type] || '🔔'}</Text>
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{notification.title}</Text>
        <Text style={styles.notificationMessage} numberOfLines={2}>
          {notification.message}
        </Text>
        <Text style={styles.notificationTime}>{notification.time}</Text>
      </View>
      {!notification.read && <View style={styles.unreadDot} />}
    </Pressable>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <Pressable style={styles.markReadButton}>
          <Text style={styles.markReadText}>Mark all read</Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {notifications.length > 0 ? (
          notifications.map(renderNotification)
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptyDescription}>
              You'll receive updates about properties and market insights here.
            </Text>
          </View>
        )}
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
  markReadButton: {
    paddingHorizontal: spacing.tight,
  },
  markReadText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary.navy,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.default,
    paddingBottom: 100,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.default,
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    marginBottom: spacing.tight,
    ...shadows.subtle,
  },
  notificationUnread: {
    backgroundColor: colors.accent.sand + '20',
  },
  notificationIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray[100],
    borderRadius: 20,
    marginRight: spacing.default,
  },
  iconText: {
    fontSize: 18,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.micro,
  },
  notificationMessage: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[700],
    lineHeight: typography.fontSize.caption * 1.4,
  },
  notificationTime: {
    fontSize: typography.fontSize.small,
    color: colors.gray[400],
    marginTop: spacing.tight,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary.navy,
    marginLeft: spacing.tight,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.luxurious,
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
    paddingHorizontal: spacing.generous,
  },
});
