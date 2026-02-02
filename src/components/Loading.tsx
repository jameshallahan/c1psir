import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface LoadingProps {
  message?: string;
  fullScreen?: boolean;
  size?: 'small' | 'large';
}

export default function Loading({
  message,
  fullScreen = false,
  size = 'large',
}: LoadingProps) {
  const content = (
    <View style={[styles.container, fullScreen && styles.fullScreen]}>
      <ActivityIndicator size={size} color={colors.primary.navy} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );

  if (fullScreen) {
    return <View style={styles.fullScreenWrapper}>{content}</View>;
  }

  return content;
}

// Skeleton loader for property cards
interface SkeletonCardProps {
  width?: number | string;
  height?: number;
}

export function SkeletonCard({ width = '100%', height = 280 }: SkeletonCardProps) {
  return (
    <View style={[styles.skeletonCard, { width, height }]}>
      <View style={styles.skeletonImage} />
      <View style={styles.skeletonFooter}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonSubtitle} />
      </View>
    </View>
  );
}

// Skeleton text line
interface SkeletonTextProps {
  width?: number | string;
  height?: number;
}

export function SkeletonText({ width = '100%', height = 16 }: SkeletonTextProps) {
  return <View style={[styles.skeletonLine, { width, height }]} />;
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.generous,
  },
  fullScreen: {
    flex: 1,
  },
  fullScreenWrapper: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.primary.warmWhite,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  message: {
    marginTop: spacing.default,
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    textAlign: 'center',
  },

  // Skeleton styles
  skeletonCard: {
    backgroundColor: colors.gray[100],
    borderRadius: 12,
    overflow: 'hidden',
    marginHorizontal: spacing.default,
    marginBottom: spacing.comfortable,
  },
  skeletonImage: {
    height: '70%',
    backgroundColor: colors.gray[200],
  },
  skeletonFooter: {
    padding: spacing.default,
  },
  skeletonTitle: {
    height: 18,
    width: '80%',
    backgroundColor: colors.gray[200],
    borderRadius: 4,
    marginBottom: spacing.tight,
  },
  skeletonSubtitle: {
    height: 14,
    width: '50%',
    backgroundColor: colors.gray[200],
    borderRadius: 4,
  },
  skeletonLine: {
    backgroundColor: colors.gray[200],
    borderRadius: 4,
    marginBottom: spacing.tight,
  },
});
