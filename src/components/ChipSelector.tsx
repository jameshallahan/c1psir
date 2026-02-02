import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, typography, spacing, borderRadius } from '../theme';

interface ChipSelectorProps {
  label?: string;
  options: string[];
  selected: string[];
  onSelect: (selected: string[]) => void;
  multiSelect?: boolean;
  scrollable?: boolean;
}

interface ChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function Chip({ label, isSelected, onPress }: ChipProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.chip, isSelected && styles.chipSelected, animatedStyle]}
    >
      <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

export default function ChipSelector({
  label,
  options,
  selected,
  onSelect,
  multiSelect = true,
  scrollable = false,
}: ChipSelectorProps) {
  const handleChipPress = (option: string) => {
    if (multiSelect) {
      if (selected.includes(option)) {
        onSelect(selected.filter((s) => s !== option));
      } else {
        onSelect([...selected, option]);
      }
    } else {
      if (selected.includes(option)) {
        onSelect([]);
      } else {
        onSelect([option]);
      }
    }
  };

  const ChipsContainer = scrollable ? ScrollView : View;
  const containerProps = scrollable
    ? {
        horizontal: true,
        showsHorizontalScrollIndicator: false,
        contentContainerStyle: styles.scrollableChipsContainer,
      }
    : {};

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <ChipsContainer
        {...containerProps}
        style={!scrollable ? styles.chipsContainer : undefined}
      >
        {options.map((option) => (
          <Chip
            key={option}
            label={option}
            isSelected={selected.includes(option)}
            onPress={() => handleChipPress(option)}
          />
        ))}
      </ChipsContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.default,
  },
  label: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
    marginBottom: spacing.tight,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.tight,
  },
  scrollableChipsContainer: {
    flexDirection: 'row',
    gap: spacing.tight,
    paddingRight: spacing.default,
  },
  chip: {
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight,
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  chipSelected: {
    backgroundColor: colors.primary.navy,
    borderColor: colors.primary.navy,
  },
  chipText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  chipTextSelected: {
    color: colors.white,
  },
});
