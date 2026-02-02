import React from 'react';
import { Text, StyleSheet, Pressable, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, typography, spacing, borderRadius } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'text';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  hapticFeedback?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  hapticFeedback = true,
}: ButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = async () => {
    if (disabled || loading) return;

    if (hapticFeedback) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    onPress();
  };

  const buttonStyles = [
    styles.base,
    styles[`${variant}Button`],
    styles[`${size}Button`],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.baseText,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <AnimatedPressable
      style={[buttonStyles, animatedStyle]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.white : colors.primary.navy}
          size="small"
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.medium,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },

  // Variants - Button
  primaryButton: {
    backgroundColor: colors.primary.navy,
  },
  secondaryButton: {
    backgroundColor: colors.accent.sand,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.primary.navy,
  },
  ghostButton: {
    backgroundColor: colors.gray[100],
  },
  textButton: {
    backgroundColor: 'transparent',
  },

  // Variants - Text
  baseText: {
    fontWeight: typography.fontWeight.medium,
  },
  primaryText: {
    color: colors.white,
  },
  secondaryText: {
    color: colors.primary.navy,
  },
  outlineText: {
    color: colors.primary.navy,
  },
  ghostText: {
    color: colors.gray[700],
  },
  textText: {
    color: colors.primary.navy,
  },

  // Sizes - Button
  smallButton: {
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.default,
    minHeight: 36,
  },
  mediumButton: {
    paddingVertical: spacing.tight + 4,
    paddingHorizontal: spacing.comfortable,
    minHeight: 48,
  },
  largeButton: {
    paddingVertical: spacing.default,
    paddingHorizontal: spacing.generous,
    minHeight: 56,
  },

  // Sizes - Text
  smallText: {
    fontSize: typography.fontSize.caption,
  },
  mediumText: {
    fontSize: typography.fontSize.body,
  },
  largeText: {
    fontSize: typography.fontSize.bodyLarge,
  },
});
