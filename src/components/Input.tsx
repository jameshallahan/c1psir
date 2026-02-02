import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { colors, typography, spacing, borderRadius } from '../theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helper?: string;
  containerStyle?: ViewStyle;
  optional?: boolean;
}

export default function Input({
  label,
  error,
  helper,
  containerStyle,
  optional = false,
  ...textInputProps
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const borderColor = useSharedValue(colors.gray[200]);

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: borderColor.value,
  }));

  const handleFocus = () => {
    setIsFocused(true);
    borderColor.value = withTiming(colors.primary.navy, { duration: 150 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    borderColor.value = withTiming(
      error ? colors.semantic.error : colors.gray[200],
      { duration: 150 }
    );
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
          {optional && <Text style={styles.optional}>(optional)</Text>}
        </View>
      )}

      <Animated.View
        style={[
          styles.inputContainer,
          animatedBorderStyle,
          error && styles.inputError,
        ]}
      >
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.gray[400]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...textInputProps}
        />
      </Animated.View>

      {error && <Text style={styles.errorText}>{error}</Text>}
      {helper && !error && <Text style={styles.helperText}>{helper}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.default,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.tight,
  },
  label: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
  },
  optional: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginLeft: spacing.tight,
  },
  inputContainer: {
    borderWidth: 1.5,
    borderRadius: borderRadius.medium,
    backgroundColor: colors.white,
  },
  inputError: {
    borderColor: colors.semantic.error,
  },
  input: {
    fontSize: typography.fontSize.body,
    color: colors.gray[900],
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight + 4,
    minHeight: 48,
  },
  errorText: {
    fontSize: typography.fontSize.caption,
    color: colors.semantic.error,
    marginTop: spacing.micro,
  },
  helperText: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
});
