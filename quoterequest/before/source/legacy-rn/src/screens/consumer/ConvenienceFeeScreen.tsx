// FILE: src/screens/consumer/ConvenienceFeeScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import ClassifyIcon from '@/assets/icons/classify_2_filled.svg';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  freeRequestsUsed?: number;
  freeLimit?: number;
  fee?: string;
  onPay: () => void;
  onBack: () => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getNextMonthFirst(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return next.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ConvenienceFeeScreen({
  freeRequestsUsed = 3,
  freeLimit = 3,
  fee = '₦300',
  onPay,
  onBack,
}: Props) {
  const insets = useSafeAreaInsets();

  const progressFill = freeLimit > 0 ? freeRequestsUsed / freeLimit : 1;
  const resetDate = getNextMonthFirst();

  return (
    <View style={styles.screen}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top, 16) }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Continue Request</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 140 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Illustration ── */}
        <View style={styles.illustrationCard}>
          <ClassifyIcon width={48} height={48} color={colors.green500} />
          <Text style={styles.illustrationTitle}>
            {freeRequestsUsed} of {freeLimit} free requests used
          </Text>
          <Text style={styles.illustrationDesc}>
            You've used all your free requests this month. Continue for just {fee} or wait until next month.
          </Text>
        </View>

        {/* ── Progress Card ── */}
        <View style={styles.progressCard}>
          {/* Progress bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${Math.min(progressFill * 100, 100)}%` }]} />
          </View>
          <Text style={styles.progressLabel}>
            {freeRequestsUsed} of {freeLimit} free requests used this month
          </Text>
          <Text style={styles.resetLabel}>Resets on {resetDate}</Text>
        </View>

        {/* ── Why We Charge ── */}
        <View style={styles.whyCard}>
          <Text style={styles.whyTitle}>How the fee helps you</Text>
          <View style={styles.whyPoint}>
            <Text style={styles.whyBullet}>•</Text>
            <Text style={styles.whyText}>
              Filters serious requests only — vendors respond faster to paid requests
            </Text>
          </View>
          <View style={styles.whyPoint}>
            <Text style={styles.whyBullet}>•</Text>
            <Text style={styles.whyText}>
              Paid requests get priority matching
            </Text>
          </View>
          <View style={styles.whyPoint}>
            <Text style={styles.whyBullet}>•</Text>
            <Text style={styles.whyText}>
              Revenue funds platform improvements
            </Text>
          </View>
        </View>

        {/* ── Upgrade Card ── */}
        <View style={styles.upgradeCard}>
          <Text style={styles.upgradeText}>
            Pro consumers get unlimited requests + priority vendor matching for <Text style={styles.upgradePrice}>₦2,000/month</Text>
          </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.upgradeLink}>View plans</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ── Fixed Bottom ── */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity style={styles.payButton} onPress={onPay} activeOpacity={0.85}>
          <Text style={styles.payButtonText}>Pay {fee} — Submit Request</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7} onPress={onBack}>
          <Text style={styles.skipLink}>Skip — come back next month</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.gray50,
  } as ViewStyle,

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[14],
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold,
    color: colors.black,
  } as TextStyle,

  headerRight: {
    width: 40,
  } as ViewStyle,

  // ScrollView
  scrollView: {
    flex: 1,
  } as ViewStyle,

  scrollContent: {
    paddingTop: spacing[16],
    paddingHorizontal: spacing[16],
  } as ViewStyle,

  // Illustration
  illustrationCard: {
    backgroundColor: colors.gray50,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[24],
    alignItems: 'center',
    marginBottom: spacing[16],
  } as ViewStyle,

  illustrationEmoji: {
    fontSize: 64,
    marginBottom: spacing[16],
    textAlign: 'center',
  } as TextStyle,

  illustrationTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold,
    color: colors.black,
    textAlign: 'center',
    marginBottom: spacing[10],
  } as TextStyle,

  illustrationDesc: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  // Progress card
  progressCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    marginBottom: spacing[16],
  } as ViewStyle,

  progressTrack: {
    height: 10,
    backgroundColor: colors.gray100,
    borderRadius: radii.xl,
    overflow: 'hidden',
    marginBottom: spacing[10],
  } as ViewStyle,

  progressFill: {
    height: '100%',
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
  } as ViewStyle,

  progressLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    color: colors.gray500,
    marginBottom: spacing[4],
  } as TextStyle,

  resetLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.regular,
    color: colors.gray400,
  } as TextStyle,

  // Why card
  whyCard: {
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[14],
    marginBottom: spacing[16],
  } as ViewStyle,

  whyTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold,
    color: colors.black,
    marginBottom: spacing[12],
  } as TextStyle,

  whyPoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing[8],
  } as ViewStyle,

  whyBullet: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    color: colors.gray400,
    marginRight: spacing[8],
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  whyText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    color: colors.gray600,
    flex: 1,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  // Upgrade card
  upgradeCard: {
    backgroundColor: colors.green50,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.green400,
    padding: spacing[14],
    marginBottom: spacing[16],
  } as ViewStyle,

  upgradeText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
    marginBottom: spacing[10],
  } as TextStyle,

  upgradePrice: {
    fontWeight: typography.weights.semiBold,
    color: colors.black,
  } as TextStyle,

  upgradeLink: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold,
    color: colors.green600,
    textDecorationLine: 'underline',
  } as TextStyle,

  // Bottom bar
  bottomBar: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    alignItems: 'center',
    gap: spacing[12],
  } as ViewStyle,

  payButton: {
    height: 52,
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  } as ViewStyle,

  payButtonText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold,
    color: colors.white,
  } as TextStyle,

  skipLink: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium,
    color: colors.gray400,
  } as TextStyle,
});
