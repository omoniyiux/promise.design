// FILE: src/screens/consumer/RateVendorScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';

interface RateVendorProps {
  jobId: string;
  vendorId: string;
  vendorName: string;
  serviceName: string;
  onBack: () => void;
  onSubmit: (rating: { stars: number; comment: string; tags: string[] }) => void;
}

const RATING_LABELS: Record<number, string> = {
  0: '',
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Great',
  5: 'Excellent!',
};

const REVIEW_TAGS = [
  'Punctual',
  'Professional',
  'Good communication',
  'Quality work',
  'Fair price',
  'Clean',
  'Friendly',
  'Highly skilled',
];

const MAX_CHARS = 300;

export default function RateVendorScreen({
  jobId,
  vendorId,
  vendorName,
  serviceName,
  onBack,
  onSubmit,
}: RateVendorProps) {
  const insets = useSafeAreaInsets();
  const [stars, setStars] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    onSubmit({ stars, comment, tags: selectedTags });
  };

  const handleSkip = () => {
    onSubmit({ stars: 0, comment: '', tags: [] });
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rate your experience</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 72 }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Vendor + service info */}
        <View style={styles.vendorInfo}>
          <View style={styles.vendorAvatar}>
            <Text style={styles.vendorAvatarText}>{vendorName[0]}</Text>
          </View>
          <View style={styles.vendorTextBlock}>
            <Text style={styles.vendorName}>{vendorName}</Text>
            <Text style={styles.serviceLabel}>{serviceName}</Text>
          </View>
        </View>

        {/* Stars selector */}
        <View style={styles.starsSection}>
          <Text style={styles.sectionLabel}>How would you rate this vendor?</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setStars(s)}
                activeOpacity={0.7}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Text style={[styles.starIcon, s <= stars ? styles.starFilled : styles.starEmpty]}>
                  {s <= stars ? '★' : '☆'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {stars > 0 && (
            <Text style={styles.ratingLabel}>{RATING_LABELS[stars]}</Text>
          )}
        </View>

        {/* Tag chips */}
        <View style={styles.tagsSection}>
          <Text style={styles.sectionLabel}>What went well?</Text>
          <View style={styles.tagsWrap}>
            {REVIEW_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tagChip, isSelected && styles.tagChipSelected]}
                  onPress={() => toggleTag(tag)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.tagChipText, isSelected && styles.tagChipTextSelected]}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Review text */}
        <View style={styles.reviewSection}>
          <Text style={styles.sectionLabel}>Leave a review</Text>
          <TextInput
            style={styles.reviewInput}
            placeholder="Tell others about your experience with this vendor..."
            placeholderTextColor={colors.gray400}
            value={comment}
            onChangeText={(t) => {
              if (t.length <= MAX_CHARS) setComment(t);
            }}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>
            {comment.length}/{MAX_CHARS}
          </Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom buttons */}
      <View style={[styles.bottomContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity
          style={[styles.submitBtn, stars === 0 && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          activeOpacity={0.85}
          disabled={stars === 0}
        >
          <Text style={styles.submitBtnText}>Submit review</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7} style={styles.skipLink}>
          <Text style={styles.skipText}>Skip for now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[12],
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,

  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  scrollContent: {
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[20],
    gap: spacing[24],
  } as ViewStyle,

  vendorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[16],
  } as ViewStyle,

  vendorAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  vendorAvatarText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  vendorTextBlock: {
    flex: 1,
    gap: spacing[4],
  } as ViewStyle,

  vendorName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  serviceLabel: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  starsSection: {
    alignItems: 'center',
    gap: spacing[12],
  } as ViewStyle,

  sectionLabel: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    alignSelf: 'flex-start',
  } as TextStyle,

  starsRow: {
    flexDirection: 'row',
    gap: spacing[8],
  } as ViewStyle,

  starIcon: {
    fontSize: 40,
  } as TextStyle,

  starFilled: {
    color: '#f5a623',
  } as TextStyle,

  starEmpty: {
    color: colors.gray200,
  } as TextStyle,

  ratingLabel: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  tagsSection: {
    gap: spacing[12],
  } as ViewStyle,

  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  } as ViewStyle,

  tagChip: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
    backgroundColor: colors.white,
  } as ViewStyle,

  tagChipSelected: {
    backgroundColor: colors.green500,
    borderColor: colors.green500,
  } as ViewStyle,

  tagChipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  tagChipTextSelected: {
    color: colors.white,
  } as TextStyle,

  reviewSection: {
    gap: spacing[8],
  } as ViewStyle,

  reviewInput: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.sm,
    padding: spacing[12],
    fontSize: typography.sizes.md,
    color: colors.black,
    minHeight: 100,
    backgroundColor: colors.white,
  } as ViewStyle,

  charCount: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    textAlign: 'right',
  } as TextStyle,

  bottomContainer: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    backgroundColor: colors.white,
    gap: spacing[10],
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  } as ViewStyle,

  submitBtn: {
    height: 48,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  submitBtnDisabled: {
    backgroundColor: colors.gray100,
  } as ViewStyle,

  submitBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  skipLink: {
    alignItems: 'center',
    paddingVertical: spacing[6],
  } as ViewStyle,

  skipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,
});
