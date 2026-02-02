import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { RootStackParamList, Content, ContentType, PlaceMetadata, PeopleMetadata } from '../types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import {
  journalContent,
  placesContent,
  peopleContent,
  agents,
} from '../data/seed';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Tab = 'journal' | 'places' | 'people';

const categoryColors: Record<string, string> = {
  coffee: colors.accent.sand,
  dinner: colors.semantic.error,
  walk: colors.accent.green,
  wine: colors.accent.gold,
  beach: colors.primary.navy,
  experience: colors.gray[700],
};

const categoryIcons: Record<string, string> = {
  coffee: '☕',
  dinner: '🍽',
  walk: '🥾',
  wine: '🍷',
  beach: '🏖',
  experience: '✨',
};

export default function LocalScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const [activeTab, setActiveTab] = useState<Tab>('journal');

  const handleContentPress = (content: Content) => {
    navigation.navigate('ContentDetail', {
      contentId: content.id,
      type: content.type,
    });
  };

  const handleAgentPress = (agentId: string) => {
    navigation.navigate('AgentProfile', { agentId });
  };

  const renderTab = (tab: Tab, label: string) => (
    <Pressable
      style={[styles.tab, activeTab === tab && styles.tabActive]}
      onPress={() => setActiveTab(tab)}
    >
      <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
        {label}
      </Text>
    </Pressable>
  );

  const renderJournalContent = () => (
    <View style={styles.contentSection}>
      {journalContent.map((item, index) => (
        <Animated.View
          key={item.id}
          entering={FadeInDown.delay(index * 100).duration(400)}
        >
          <Pressable
            style={styles.journalCard}
            onPress={() => handleContentPress(item)}
          >
            <Image
              source={{ uri: item.featured_image }}
              style={styles.journalImage}
              contentFit="cover"
            />
            <View style={styles.journalContent}>
              <Text style={styles.journalDate}>
                {new Date(item.published_at).toLocaleDateString('en-AU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </Text>
              <Text style={styles.journalTitle}>{item.title}</Text>
              <Text style={styles.journalExcerpt} numberOfLines={3}>
                {item.content.split('\n\n')[0]}
              </Text>
              {item.author && (
                <View style={styles.journalAuthor}>
                  <Image
                    source={{ uri: item.author.photo_url }}
                    style={styles.authorAvatar}
                    contentFit="cover"
                  />
                  <Text style={styles.authorName}>{item.author.name}</Text>
                </View>
              )}
            </View>
          </Pressable>
        </Animated.View>
      ))}
    </View>
  );

  const renderPlacesContent = () => (
    <View style={styles.contentSection}>
      <View style={styles.placesGrid}>
        {placesContent.map((item, index) => {
          const metadata = item.metadata as PlaceMetadata;
          const category = metadata?.category || 'experience';
          return (
            <Animated.View
              key={item.id}
              entering={FadeInDown.delay(index * 100).duration(400)}
              style={styles.placeCardWrapper}
            >
              <Pressable
                style={styles.placeCard}
                onPress={() => handleContentPress(item)}
              >
                <View style={styles.placeImageContainer}>
                  <Image
                    source={{ uri: item.featured_image }}
                    style={styles.placeImage}
                    contentFit="cover"
                  />
                  <View
                    style={[
                      styles.categoryBadge,
                      { backgroundColor: categoryColors[category] },
                    ]}
                  >
                    <Text style={styles.categoryIcon}>{categoryIcons[category]}</Text>
                    <Text style={styles.categoryText}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Text>
                  </View>
                </View>
                <View style={styles.placeContent}>
                  <Text style={styles.placeTitle}>{item.title}</Text>
                  <Text style={styles.placeExcerpt} numberOfLines={2}>
                    {item.content.split('\n\n')[0]}
                  </Text>
                  {metadata?.hours && (
                    <Text style={styles.placeHours}>{metadata.hours}</Text>
                  )}
                </View>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );

  const renderPeopleContent = () => (
    <View style={styles.contentSection}>
      {/* Featured People Content */}
      {peopleContent.map((item, index) => {
        const metadata = item.metadata as PeopleMetadata;
        return (
          <Animated.View
            key={item.id}
            entering={FadeInDown.delay(index * 100).duration(400)}
          >
            <Pressable
              style={styles.peopleCard}
              onPress={() => handleContentPress(item)}
            >
              <Image
                source={{ uri: item.featured_image }}
                style={styles.peopleImage}
                contentFit="cover"
              />
              <View style={styles.peopleContent}>
                <Text style={styles.peopleName}>{item.title}</Text>
                <Text style={styles.peopleTitle}>{metadata?.title}</Text>
                <Text style={styles.peopleExcerpt} numberOfLines={3}>
                  {item.content.split('\n\n')[0]}
                </Text>
              </View>
            </Pressable>
          </Animated.View>
        );
      })}

      {/* Team Grid */}
      <View style={styles.teamSection}>
        <Text style={styles.sectionTitle}>Our Team</Text>
        <View style={styles.teamGrid}>
          {agents.map((agent, index) => (
            <Animated.View
              key={agent.id}
              entering={FadeInDown.delay((index + peopleContent.length) * 100).duration(400)}
            >
              <Pressable
                style={styles.teamCard}
                onPress={() => handleAgentPress(agent.id)}
              >
                <Image
                  source={{ uri: agent.photo_url }}
                  style={styles.teamAvatar}
                  contentFit="cover"
                />
                <Text style={styles.teamName}>{agent.name}</Text>
                <Text style={styles.teamRole}>{agent.title}</Text>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Local</Text>
          <Text style={styles.headerSubtitle}>
            The world around the homes
          </Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {renderTab('journal', 'Journal')}
          {renderTab('places', 'Places')}
          {renderTab('people', 'People')}
        </View>

        {/* Content */}
        <Animated.View key={activeTab} entering={FadeIn.duration(300)}>
          {activeTab === 'journal' && renderJournalContent()}
          {activeTab === 'places' && renderPlacesContent()}
          {activeTab === 'people' && renderPeopleContent()}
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
  headerSubtitle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: spacing.default,
    marginBottom: spacing.comfortable,
    gap: spacing.default,
  },
  tab: {
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.default,
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray[100],
  },
  tabActive: {
    backgroundColor: colors.primary.navy,
  },
  tabText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[700],
  },
  tabTextActive: {
    color: colors.white,
  },
  contentSection: {
    paddingHorizontal: spacing.default,
  },
  sectionTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.default,
    marginTop: spacing.comfortable,
  },

  // Journal styles
  journalCard: {
    marginBottom: spacing.comfortable,
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.card,
  },
  journalImage: {
    width: '100%',
    height: 200,
  },
  journalContent: {
    padding: spacing.default,
  },
  journalDate: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginBottom: spacing.tight,
  },
  journalTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.tight,
  },
  journalExcerpt: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    lineHeight: typography.fontSize.body * 1.5,
  },
  journalAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.default,
    paddingTop: spacing.default,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  authorAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: spacing.tight,
  },
  authorName: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.gray[900],
  },

  // Places styles
  placesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.tight,
  },
  placeCardWrapper: {
    width: '50%',
    paddingHorizontal: spacing.tight,
    marginBottom: spacing.default,
  },
  placeCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.card,
  },
  placeImageContainer: {
    position: 'relative',
  },
  placeImage: {
    width: '100%',
    height: 120,
  },
  categoryBadge: {
    position: 'absolute',
    top: spacing.tight,
    left: spacing.tight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.tight,
    paddingVertical: spacing.micro,
    borderRadius: borderRadius.small,
    gap: spacing.micro,
  },
  categoryIcon: {
    fontSize: 12,
  },
  categoryText: {
    fontSize: typography.fontSize.small,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
  },
  placeContent: {
    padding: spacing.tight,
  },
  placeTitle: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.micro,
  },
  placeExcerpt: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[700],
    lineHeight: typography.fontSize.caption * 1.4,
  },
  placeHours: {
    fontSize: typography.fontSize.small,
    color: colors.gray[400],
    marginTop: spacing.micro,
  },

  // People styles
  peopleCard: {
    flexDirection: 'row',
    marginBottom: spacing.default,
    backgroundColor: colors.white,
    borderRadius: borderRadius.card,
    overflow: 'hidden',
    ...shadows.card,
  },
  peopleImage: {
    width: 120,
    height: 150,
  },
  peopleContent: {
    flex: 1,
    padding: spacing.default,
    justifyContent: 'center',
  },
  peopleName: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
  },
  peopleTitle: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginTop: spacing.micro,
    marginBottom: spacing.tight,
  },
  peopleExcerpt: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    lineHeight: typography.fontSize.body * 1.4,
  },

  // Team styles
  teamSection: {
    marginTop: spacing.comfortable,
  },
  teamGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.tight,
  },
  teamCard: {
    width: (SCREEN_WIDTH - spacing.default * 2 - spacing.tight * 4) / 3,
    alignItems: 'center',
    margin: spacing.tight,
  },
  teamAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: spacing.tight,
  },
  teamName: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    textAlign: 'center',
  },
  teamRole: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    textAlign: 'center',
    marginTop: spacing.micro,
  },
});
