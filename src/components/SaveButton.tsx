import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, shadows } from '../theme';

interface SaveButtonProps {
  isSaved: boolean;
  onPress: () => void;
  size?: number;
  showBackground?: boolean;
}

export default function SaveButton({
  isSaved,
  onPress,
  size = 24,
  showBackground = true,
}: SaveButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = async () => {
    // Animate the heart
    scale.value = withSequence(
      withSpring(1.3, { damping: 10 }),
      withSpring(1, { damping: 12 })
    );

    // Haptic feedback
    if (isSaved) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    onPress();
  };

  // Heart SVG path rendered as View components
  const heartColor = isSaved ? colors.semantic.error : 'transparent';
  const strokeColor = isSaved ? colors.semantic.error : colors.white;

  return (
    <Pressable onPress={handlePress} hitSlop={10}>
      <Animated.View
        style={[
          styles.container,
          showBackground && styles.withBackground,
          { width: size + 16, height: size + 16 },
          animatedStyle,
        ]}
      >
        {/* Simple heart using Unicode character */}
        <Animated.Text
          style={[
            styles.heart,
            {
              fontSize: size,
              color: isSaved ? colors.semantic.error : colors.white,
              textShadowColor: 'rgba(0, 0, 0, 0.3)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 2,
            },
          ]}
        >
          {isSaved ? '♥' : '♡'}
        </Animated.Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
  withBackground: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  heart: {
    fontWeight: '400',
  },
});
