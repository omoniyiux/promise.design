// FILE: src/screens/consumer/QuoteComparisonScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import StarIcon from '@/assets/icons/star_fill.svg';
import NairaIcon from '@/assets/icons/currency_nigeria_2_filled.svg';
import LightningIcon from '@/assets/icons/lightning.svg';

interface QuoteComparisonProps {
  requestId: string;
  serviceName: string;
  onBack: () => void;
  onAccept: (responseId: string) => void;
  onViewVendor: (vendorId: string) => void;
}

const MOCK_COMPARISON = [
  {
    id: 'r1',
    vendorId: 'v1',
    vendorName: "Chukwuemeka's Catering",
    rating: 4.8,
    reviews: 47,
    verified: true,
    quote: '₦140,000',
    timeline: '3–5 days',
    responseTime: '1h ago',
    message: 'Full-service catering, team of 8, all dishes included.',
    highlights: ['Verified', 'Fast response', '47 reviews'],
    recommended: true,
  },
  {
    id: 'r2',
    vendorId: 'v2',
    vendorName: 'Mama Cooks Lagos',
    rating: 4.5,
    reviews: 22,
    verified: true,
    quote: '₦155,000',
    timeline: '2 days',
    responseTime: '30m ago',
    message: 'Specialise in weddings up to 300 guests. Can customise menu.',
    highlights: ['Most experienced', 'Custom menu'],
    recommended: false,
  },
  {
    id: 'r3',
    vendorId: 'v3',
    vendorName: 'Eko Catering Co.',
    rating: 4.2,
    reviews: 9,
    verified: false,
    quote: '₦110,000',
    timeline: 'Flexible',
    responseTime: '3h ago',
    message: 'Best price guaranteed. Nigerian and continental options.',
    highlights: ['Lowest price'],
    recommended: false,
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 48;

export default function QuoteComparisonScreen({
  requestId,
  serviceName,
  onBack,
  onAccept,
  onViewVendor,
}: QuoteComparisonProps) {
  const insets = useSafeAreaInsets();

  const lowestQuote = MOCK_COMPARISON.reduce((a, b) => {
    const aVal = parseInt(a.quote.replace(/[₦,]/g, ''), 10);
    const bVal = parseInt(b.quote.replace(/[₦,]/g, ''), 10);
    return aVal < bVal ? a : b;
  });

  const bestRated = MOCK_COMPARISON.reduce((a, b) => (a.rating >= b.rating ? a : b));

  const fastest = MOCK_COMPARISON.reduce((a, b) => {
    const parseMin = (t: string) => {
      if (t.includes('m')) return parseInt(t, 10);
      if (t.includes('h')) return parseInt(t, 10) * 60;
      return 9999;
    };
    return parseMin(a.responseTime) <= parseMin(b.responseTime) ? a : b;
  });

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Compare Quotes</Text>
          <Text style={styles.headerSubtitle}>{serviceName}</Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 72 }]}>
        {/* Cards horizontal scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + 16}
          decelerationRate="fast"
          contentContainerStyle={styles.cardsScroll}
        >
          {MOCK_COMPARISON.map((item) => (
            <View key={item.id} style={[styles.quoteCard, item.recommended && styles.quoteCardRecommended]}>
              {/* Best match badge */}
              {item.recommended && (
                <View style={styles.bestMatchBadge}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <StarIcon width={13} height={13} color={colors.orange500} />
                    <Text style={styles.bestMatchText}>Best match</Text>
                  </View>
                </View>
              )}

              {/* Vendor name + verified */}
              <View style={styles.vendorRow}>
                <Text style={styles.vendorName} numberOfLines={1}>{item.vendorName}</Text>
                {item.verified && (
                  <View style={styles.verifiedBadge}>
                    <Text style={styles.verifiedText}>✓</Text>
                  </View>
                )}
              </View>

              {/* Rating */}
              <View style={styles.ratingRow}>
                <Text style={styles.starText}>★</Text>
                <Text style={styles.ratingText}>{item.rating}</Text>
                <Text style={styles.reviewCountText}>({item.reviews} reviews)</Text>
              </View>

              {/* Quote amount */}
              <View style={styles.quoteAmountBlock}>
                <Text style={styles.quoteAmount}>{item.quote}</Text>
                <Text style={styles.quoteUnit}>/per service</Text>
              </View>

              {/* Timeline chip */}
              <View style={styles.timelineChip}>
                <Text style={styles.timelineText}>⏱ {item.timeline}</Text>
              </View>

              {/* Message */}
              <Text style={styles.messageText} numberOfLines={3}>{item.message}</Text>

              {/* Highlights */}
              <View style={styles.highlightsRow}>
                {item.highlights.map((h) => (
                  <View key={h} style={styles.highlightChip}>
                    <Text style={styles.highlightText}>{h}</Text>
                  </View>
                ))}
              </View>

              {/* View profile link */}
              <TouchableOpacity onPress={() => onViewVendor(item.vendorId)} activeOpacity={0.7}>
                <Text style={styles.viewProfileLink}>View profile →</Text>
              </TouchableOpacity>

              {/* Accept button */}
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => onAccept(item.id)}
                activeOpacity={0.85}
              >
                <Text style={styles.acceptBtnText}>Accept this quote</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Summary row */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <NairaIcon width={14} height={14} color={colors.gray500} />
              <Text style={styles.summaryLabel}>Lowest price</Text>
            </View>
            <Text style={styles.summaryValue} numberOfLines={1}>{lowestQuote.vendorName.split(' ')[0]}</Text>
            <Text style={styles.summaryPrice}>{lowestQuote.quote}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <StarIcon width={14} height={14} color={colors.orange500} />
              <Text style={styles.summaryLabel}>Best rated</Text>
            </View>
            <Text style={styles.summaryValue} numberOfLines={1}>{bestRated.vendorName.split(' ')[0]}</Text>
            <Text style={styles.summaryPrice}>{bestRated.rating} ★</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <LightningIcon width={14} height={14} color={colors.orange500} />
              <Text style={styles.summaryLabel}>Fastest</Text>
            </View>
            <Text style={styles.summaryValue} numberOfLines={1}>{fastest.vendorName.split(' ')[0]}</Text>
            <Text style={styles.summaryPrice}>{fastest.responseTime}</Text>
          </View>
        </View>

        {/* Footer note */}
        <View style={styles.footerNote}>
          <Text style={styles.footerText}>
            Accepting a quote means the vendor will contact you to confirm details. You can still ask questions first.
          </Text>
        </View>

        <View style={{ height: Math.max(insets.bottom, 20) + 20 }} />
      </ScrollView>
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

  headerCenter: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  } as ViewStyle,

  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  headerSubtitle: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  scrollContent: {
    paddingBottom: spacing[20],
  } as ViewStyle,

  cardsScroll: {
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[20],
    gap: spacing[16],
  } as ViewStyle,

  quoteCard: {
    width: CARD_WIDTH,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[12],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  } as ViewStyle,

  quoteCardRecommended: {
    borderColor: colors.green500,
    borderWidth: 2,
  } as ViewStyle,

  bestMatchBadge: {
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
    alignSelf: 'flex-start',
  } as ViewStyle,

  bestMatchText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[6],
  } as ViewStyle,

  vendorName: {
    flex: 1,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  verifiedBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  verifiedText: {
    fontSize: 10,
    color: colors.white,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
  } as TextStyle,

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
  } as ViewStyle,

  starText: {
    fontSize: typography.sizes.sm,
    color: '#f5a623',
  } as TextStyle,

  ratingText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  reviewCountText: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

  quoteAmountBlock: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing[4],
  } as ViewStyle,

  quoteAmount: {
    fontSize: typography.sizes['3xl'],
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  quoteUnit: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  timelineChip: {
    backgroundColor: colors.gray50,
    borderRadius: radii.sm,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[6],
    alignSelf: 'flex-start',
  } as ViewStyle,

  timelineText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  messageText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * 1.55,
  } as TextStyle,

  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[6],
  } as ViewStyle,

  highlightChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
  } as ViewStyle,

  highlightText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  viewProfileLink: {
    fontSize: typography.sizes.sm,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  acceptBtn: {
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  acceptBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    marginHorizontal: spacing[16],
    padding: spacing[16],
    marginBottom: spacing[16],
  } as ViewStyle,

  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing[4],
  } as ViewStyle,

  summaryLabel: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    textAlign: 'center',
  } as TextStyle,

  summaryValue: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  summaryPrice: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  summaryDivider: {
    width: 1,
    backgroundColor: colors.gray200,
  } as ViewStyle,

  footerNote: {
    marginHorizontal: spacing[16],
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[16],
  } as ViewStyle,

  footerText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    lineHeight: typography.sizes.sm * 1.55,
    textAlign: 'center',
  } as TextStyle,
});
