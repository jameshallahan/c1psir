import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Share,
  Linking,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Button } from '../components';
import { RootStackParamList, Content, PlaceMetadata, PeopleMetadata } from '../types';
import { colors, typography, spacing, borderRadius } from '../theme';
import { journalContent, placesContent, peopleContent } from '../data/seed';

type ContentDetailRouteProp = RouteProp<RootStackParamList, 'ContentDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ContentDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ContentDetailRouteProp>();

  const { contentId, type } = route.params;

  // Find content from seed data
  let content: Content | undefined;
  switch (type) {
    case 'journal':
      content = journalContent.find((c) => c.id === contentId);
      break;
    case 'place':
      content = placesContent.find((c) => c.id === contentId);
      break;
    case 'people':
      content = peopleContent.find((c) => c.id === contentId);
      break;
  }

  if (!content) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Content not found</Text>
        <Button
          title="Go back"
          variant="outline"
          onPress={() => navigation.goBack()}
          style={{ marginTop: spacing.default }}
        />
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        title: content!.title,
        message: `Check out: ${content!.title}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const placeMetadata = content.metadata as PlaceMetadata | undefined;
  const peopleMetadata = content.metadata as PeopleMetadata | undefined;

  const renderJournalContent = () => (
    <>
      <View style={styles.articleMeta}>
        <Text style={styles.articleDate}>
          {new Date(content!.published_at).toLocaleDateString('en-AU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </Text>
        {content!.author && (
          <View style={styles.authorRow}>
            <Image
              source={{ uri: content!.author.photo_url }}
              style={styles.authorAvatar}
              contentFit="cover"
            />
            <Text style={styles.authorName}>{content!.author.name}</Text>
          </View>
        )}
      </View>

      <View style={styles.articleBody}>
        {content!.content.split('\n\n').map((paragraph, index) => (
          <Text key={index} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </View>
    </>
  );

  const renderPlaceContent = () => (
    <>
      {placeMetadata?.category && (
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {placeMetadata.category.charAt(0).toUpperCase() +
              placeMetadata.category.slice(1)}
          </Text>
        </View>
      )}

      <View style={styles.articleBody}>
        {content!.content.split('\n\n').map((paragraph, index) => (
          <Text key={index} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </View>

      {placeMetadata && (
        <View style={styles.placeDetails}>
          {placeMetadata.address && (
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>📍</Text>
              <Text style={styles.detailText}>{placeMetadata.address}</Text>
            </View>
          )}
          {placeMetadata.hours && (
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>🕐</Text>
              <Text style={styles.detailText}>{placeMetadata.hours}</Text>
            </View>
          )}
          {placeMetadata.booking_url && (
            <Button
              title="Book a table"
              variant="primary"
              onPress={() => Linking.openURL(placeMetadata.booking_url!)}
              style={{ marginTop: spacing.default }}
            />
          )}
        </View>
      )}
    </>
  );

  const renderPeopleContent = () => (
    <>
      {peopleMetadata?.title && (
        <Text style={styles.peopleTitle}>{peopleMetadata.title}</Text>
      )}

      <View style={styles.articleBody}>
        {content!.content.split('\n\n').map((paragraph, index) => (
          <Text key={index} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </View>

      {peopleMetadata?.quick_questions && (
        <View style={styles.quickQuestions}>
          <Text style={styles.qqTitle}>Quick Questions</Text>
          {peopleMetadata.quick_questions.map((qq, index) => (
            <View key={index} style={styles.qqItem}>
              <Text style={styles.qqQuestion}>{qq.question}</Text>
              <Text style={styles.qqAnswer}>{qq.answer}</Text>
            </View>
          ))}
        </View>
      )}

      <Button
        title={`Contact ${content!.title.split(' ')[0]}`}
        variant="primary"
        fullWidth
        style={{ marginTop: spacing.comfortable }}
        onPress={() => navigation.navigate('ConciergeFlow', { type: 'advice' })}
      />
    </>
  );

  return (
    <View style={[styles.container]}>
      {/* Header */}
      <Animated.View
        style={[styles.header, { paddingTop: insets.top }]}
        entering={FadeIn.duration(300)}
      >
        <Pressable style={styles.headerButton} onPress={() => navigation.goBack()}>
          <Text style={styles.headerButtonText}>←</Text>
        </Pressable>
        <Pressable style={styles.headerButton} onPress={handleShare}>
          <Text style={styles.headerButtonText}>↗</Text>
        </Pressable>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image */}
        <Image
          source={{ uri: content.featured_image }}
          style={styles.heroImage}
          contentFit="cover"
        />

        {/* Content */}
        <Animated.View
          style={styles.content}
          entering={FadeIn.delay(100).duration(400)}
        >
          <Text style={styles.title}>{content.title}</Text>

          {type === 'journal' && renderJournalContent()}
          {type === 'place' && renderPlaceContent()}
          {type === 'people' && renderPeopleContent()}
        </Animated.View>

        {/* Bottom Spacing */}
        <View style={{ height: insets.bottom + 50 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.warmWhite,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: typography.fontSize.bodyLarge,
    color: colors.gray[700],
  },
  scrollView: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.default,
    paddingBottom: spacing.tight,
    zIndex: 100,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  headerButtonText: {
    fontSize: 20,
    color: colors.white,
    fontWeight: typography.fontWeight.semibold,
  },
  heroImage: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: spacing.default,
  },
  title: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.default,
    lineHeight: typography.fontSize.h1 * 1.2,
  },
  articleMeta: {
    marginBottom: spacing.comfortable,
    paddingBottom: spacing.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  articleDate: {
    fontSize: typography.fontSize.caption,
    color: colors.gray[400],
    marginBottom: spacing.tight,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  articleBody: {
    marginBottom: spacing.comfortable,
  },
  paragraph: {
    fontSize: typography.fontSize.bodyLarge,
    color: colors.gray[700],
    lineHeight: typography.fontSize.bodyLarge * 1.7,
    marginBottom: spacing.default,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.default,
    paddingVertical: spacing.tight,
    backgroundColor: colors.accent.sand,
    borderRadius: borderRadius.full,
    marginBottom: spacing.default,
  },
  categoryText: {
    fontSize: typography.fontSize.caption,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary.navy,
  },
  placeDetails: {
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.tight,
  },
  detailIcon: {
    fontSize: 16,
    marginRight: spacing.tight,
  },
  detailText: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
  },
  peopleTitle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[400],
    marginBottom: spacing.default,
  },
  quickQuestions: {
    padding: spacing.default,
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.card,
  },
  qqTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.default,
  },
  qqItem: {
    marginBottom: spacing.default,
  },
  qqQuestion: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary.navy,
    marginBottom: spacing.micro,
  },
  qqAnswer: {
    fontSize: typography.fontSize.body,
    color: colors.gray[700],
    fontStyle: 'italic',
  },
});
