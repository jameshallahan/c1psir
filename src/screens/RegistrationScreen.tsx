import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Button, Input, ChipSelector } from '../components';
import { RootStackParamList, UserPreferences } from '../types';
import { colors, typography, spacing, borderRadius } from '../theme';
import { useAuth } from '../context/AuthContext';
import { peninsulaLocations, budgetRanges, buyerIntents } from '../data/seed';

type RegistrationRouteProp = RouteProp<RootStackParamList, 'Registration'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Step = 1 | 2 | 3;

export default function RegistrationScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RegistrationRouteProp>();
  const { signIn, updatePreferences } = useAuth();

  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [isLoading, setIsLoading] = useState(false);

  // Step 1 - Basic info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');

  // Step 2 - Preferences
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string[]>([]);

  // Step 3 - Intent
  const [selectedIntent, setSelectedIntent] = useState<string[]>([]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your name';
    }

    if (!email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Keyboard.dismiss();

    if (currentStep === 1) {
      if (validateStep1()) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      setCurrentStep(3);
    } else if (currentStep === 3) {
      await handleSubmit();
    }
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    } else {
      navigation.goBack();
    }
  };

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStep === 2) {
      setCurrentStep(3);
    } else if (currentStep === 3) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Register the user
      await signIn(email, name, mobile || undefined);

      // Update preferences
      const preferences: UserPreferences = {
        locations: selectedLocations,
        budget_range: selectedBudget[0] || '',
        property_types: [],
        intent: selectedIntent[0] || '',
      };
      await updatePreferences(preferences);

      // Haptic success feedback
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // Navigate back or to specified return location
      if (route.params?.returnTo) {
        navigation.goBack();
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main' }],
        });
      }
    } catch (error) {
      console.error('Registration error:', error);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderProgressIndicator = () => (
    <View style={styles.progressContainer}>
      {[1, 2, 3].map((step) => (
        <View
          key={step}
          style={[
            styles.progressDot,
            currentStep >= step && styles.progressDotActive,
          ]}
        />
      ))}
    </View>
  );

  const renderStep1 = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>Let's get to know you</Text>
      <Text style={styles.stepDescription}>
        A few details to personalize your experience
      </Text>

      <View style={styles.form}>
        <Input
          label="Name"
          placeholder="Your name"
          value={name}
          onChangeText={setName}
          error={errors.name}
          autoCapitalize="words"
          autoComplete="name"
        />
        <Input
          label="Email"
          placeholder="your@email.com"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <Input
          label="Mobile"
          placeholder="+61 400 000 000"
          value={mobile}
          onChangeText={setMobile}
          keyboardType="phone-pad"
          autoComplete="tel"
          optional
          helper="For urgent property opportunities"
        />
      </View>
    </Animated.View>
  );

  const renderStep2 = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>What are you looking for?</Text>
      <Text style={styles.stepDescription}>
        Help us show you relevant properties
      </Text>

      <View style={styles.form}>
        <ChipSelector
          label="Locations"
          options={peninsulaLocations}
          selected={selectedLocations}
          onSelect={setSelectedLocations}
          multiSelect
        />

        <ChipSelector
          label="Budget range"
          options={budgetRanges}
          selected={selectedBudget}
          onSelect={setSelectedBudget}
          multiSelect={false}
        />
      </View>
    </Animated.View>
  );

  const renderStep3 = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>When are you thinking?</Text>
      <Text style={styles.stepDescription}>
        This helps us time our communication
      </Text>

      <View style={styles.form}>
        <ChipSelector
          label="Your timeline"
          options={buyerIntents}
          selected={selectedIntent}
          onSelect={setSelectedIntent}
          multiSelect={false}
        />
      </View>

      <View style={styles.privacyNote}>
        <Text style={styles.privacyText}>
          Your information is kept private and is only used to personalize your experience.
          We will never share your details without your consent.
        </Text>
      </View>
    </Animated.View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.inner, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>←</Text>
          </Pressable>
          {renderProgressIndicator()}
          <Pressable
            style={styles.skipButton}
            onPress={handleSkip}
            disabled={currentStep === 1}
          >
            <Text
              style={[
                styles.skipButtonText,
                currentStep === 1 && styles.skipButtonDisabled,
              ]}
            >
              Skip
            </Text>
          </Pressable>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </ScrollView>

        {/* Footer */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.default }]}>
          <Button
            title={currentStep === 3 ? "Show me what's available" : 'Next'}
            variant="primary"
            size="large"
            fullWidth
            onPress={handleNext}
            loading={isLoading}
            disabled={isLoading}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
  },
  inner: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.default,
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
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.tight,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gray[200],
  },
  progressDotActive: {
    backgroundColor: colors.primary.navy,
    width: 24,
  },
  skipButton: {
    paddingHorizontal: spacing.tight,
    paddingVertical: spacing.tight,
  },
  skipButtonText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    fontWeight: typography.fontWeight.medium,
  },
  skipButtonDisabled: {
    opacity: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.default,
  },
  stepContent: {
    flex: 1,
    paddingTop: spacing.comfortable,
  },
  stepTitle: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.tight,
  },
  stepDescription: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginBottom: spacing.generous,
    lineHeight: typography.fontSize.body * 1.5,
  },
  form: {
    flex: 1,
  },
  privacyNote: {
    marginTop: spacing.comfortable,
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.medium,
  },
  privacyText: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    lineHeight: typography.fontSize.caption * 1.5,
    textAlign: 'center',
  },
  footer: {
    padding: spacing.default,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
});
