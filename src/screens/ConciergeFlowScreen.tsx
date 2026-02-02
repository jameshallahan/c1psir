import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  FadeIn,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Button, Input, ChipSelector } from '../components';
import { RootStackParamList, ConciergeRequestType } from '../types';
import { colors, typography, spacing, borderRadius } from '../theme';
import { useAuth } from '../context/AuthContext';

type ConciergeFlowRouteProp = RouteProp<RootStackParamList, 'ConciergeFlow'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const flowConfig: Record<
  ConciergeRequestType,
  { title: string; icon: string; description: string }
> = {
  thinking_selling: {
    title: 'Thinking of selling?',
    icon: '🏡',
    description: "Let's explore your options with no obligation.",
  },
  appraisal: {
    title: "What's my home worth?",
    icon: '💰',
    description: 'Get a professional market appraisal.',
  },
  looking_future: {
    title: 'Looking in 6-12 months?',
    icon: '🔍',
    description: 'Set up your search preferences.',
  },
  advice: {
    title: 'Just need advice',
    icon: '💬',
    description: 'Connect with our team for guidance.',
  },
};

const timingOptions = [
  'In the next 3 months',
  '6-12 months',
  'Just exploring',
  'Depends on market conditions',
];

const helpOptions = [
  'Market appraisal',
  'Styling and presentation advice',
  'Understanding current market conditions',
  'Marketing strategy options',
  'Just a conversation',
];

export default function ConciergeFlowScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ConciergeFlowRouteProp>();
  const { user, isAuthenticated } = useAuth();

  const { type } = route.params;
  const config = flowConfig[type];

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [address, setAddress] = useState('');
  const [selectedTiming, setSelectedTiming] = useState<string[]>([]);
  const [selectedHelp, setSelectedHelp] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  const totalSteps = type === 'advice' ? 2 : 4;

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setCurrentStep(totalSteps + 1); // Move to success screen
    } catch (error) {
      console.error('Submission error:', error);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderProgressIndicator = () => (
    <View style={styles.progressContainer}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.progressDot,
            currentStep > index && styles.progressDotActive,
          ]}
        />
      ))}
    </View>
  );

  const renderIntroStep = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepIcon}>{config.icon}</Text>
      <Text style={styles.stepTitle}>{config.title}</Text>
      <Text style={styles.stepDescription}>{config.description}</Text>

      <View style={styles.benefitsBox}>
        <Text style={styles.benefitsTitle}>What to expect</Text>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>No pressure, no obligation</Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>Response within 24 hours</Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitIcon}>✓</Text>
          <Text style={styles.benefitText}>Connect with an expert in your area</Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderPropertyStep = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>Tell us about your property</Text>
      <Text style={styles.stepDescription}>
        This helps us prepare for our conversation.
      </Text>

      <View style={styles.form}>
        <Input
          label="Property address"
          placeholder="123 Beach Road, Sorrento"
          value={address}
          onChangeText={setAddress}
          autoComplete="street-address"
        />
      </View>
    </Animated.View>
  );

  const renderTimingStep = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>When are you thinking?</Text>
      <Text style={styles.stepDescription}>
        This helps us provide relevant advice.
      </Text>

      <ChipSelector
        options={timingOptions}
        selected={selectedTiming}
        onSelect={setSelectedTiming}
        multiSelect={false}
      />
    </Animated.View>
  );

  const renderHelpStep = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>What would help right now?</Text>
      <Text style={styles.stepDescription}>Select all that apply.</Text>

      <ChipSelector
        options={helpOptions}
        selected={selectedHelp}
        onSelect={setSelectedHelp}
        multiSelect
      />
    </Animated.View>
  );

  const renderAdviceStep = () => (
    <Animated.View
      style={styles.stepContent}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <Text style={styles.stepTitle}>What's on your mind?</Text>
      <Text style={styles.stepDescription}>
        Share any questions or topics you'd like to discuss.
      </Text>

      <View style={styles.form}>
        <TextInput
          style={styles.textArea}
          placeholder="Type your message here..."
          placeholderTextColor={colors.gray[400]}
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />
      </View>
    </Animated.View>
  );

  const renderSuccessStep = () => (
    <Animated.View
      style={[styles.stepContent, styles.successContent]}
      entering={FadeIn.duration(400)}
    >
      <Text style={styles.successIcon}>✓</Text>
      <Text style={styles.successTitle}>We'll be in touch</Text>
      <Text style={styles.successDescription}>
        Thanks{user?.name ? `, ${user.name}` : ''}. One of our team will reach
        out within 24 hours to arrange a time to chat.
      </Text>

      <Button
        title="Back to home"
        variant="primary"
        size="large"
        fullWidth
        onPress={() => navigation.navigate('Main')}
        style={{ marginTop: spacing.comfortable }}
      />
    </Animated.View>
  );

  const renderCurrentStep = () => {
    if (currentStep > totalSteps) {
      return renderSuccessStep();
    }

    if (type === 'advice') {
      switch (currentStep) {
        case 1:
          return renderIntroStep();
        case 2:
          return renderAdviceStep();
        default:
          return null;
      }
    }

    switch (currentStep) {
      case 1:
        return renderIntroStep();
      case 2:
        return renderPropertyStep();
      case 3:
        return renderTimingStep();
      case 4:
        return renderHelpStep();
      default:
        return null;
    }
  };

  const showFooter = currentStep <= totalSteps;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.inner, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>
              {currentStep > totalSteps ? '✕' : '←'}
            </Text>
          </Pressable>
          {currentStep <= totalSteps && renderProgressIndicator()}
          <View style={styles.headerSpacer} />
        </View>

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {renderCurrentStep()}
        </ScrollView>

        {/* Footer */}
        {showFooter && (
          <View
            style={[
              styles.footer,
              { paddingBottom: insets.bottom + spacing.default },
            ]}
          >
            <Button
              title={currentStep === totalSteps ? 'Submit request' : 'Continue'}
              variant="primary"
              size="large"
              fullWidth
              onPress={handleNext}
              loading={isLoading}
              disabled={isLoading}
            />
          </View>
        )}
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
  headerSpacer: {
    width: 44,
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
  stepIcon: {
    fontSize: 48,
    marginBottom: spacing.comfortable,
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
  textArea: {
    fontSize: typography.fontSize.body,
    color: colors.gray[900],
    padding: spacing.default,
    backgroundColor: colors.white,
    borderRadius: borderRadius.medium,
    borderWidth: 1.5,
    borderColor: colors.gray[200],
    minHeight: 150,
  },
  benefitsBox: {
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
    marginTop: spacing.comfortable,
  },
  benefitsTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.default,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.tight,
  },
  benefitIcon: {
    fontSize: typography.fontSize.body,
    color: colors.semantic.success,
    marginRight: spacing.tight,
    fontWeight: typography.fontWeight.bold,
  },
  benefitText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
  },
  footer: {
    padding: spacing.default,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },

  // Success
  successContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.generous,
  },
  successIcon: {
    fontSize: 64,
    color: colors.semantic.success,
    marginBottom: spacing.comfortable,
  },
  successTitle: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.gray[900],
    textAlign: 'center',
    marginBottom: spacing.default,
  },
  successDescription: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    textAlign: 'center',
    lineHeight: typography.fontSize.body * 1.5,
  },
});
