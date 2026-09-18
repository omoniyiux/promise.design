// FILE: src/screens/consumer/GuaranteeScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import ShieldIcon from '@/assets/icons/shield_fill.svg';

// ─── Props ────────────────────────────────────────────────────────────────────

interface GuaranteeScreenProps {
  jobId: string;
  vendorName: string;
  serviceName: string;
  jobAmount: string;
  onBack: () => void;
  onActivate: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseAmount(amountStr: string): number {
  const cleaned = amountStr.replace(/[₦,\s]/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

function formatNaira(amount: number): string {
  return '₦' + Math.round(amount).toLocaleString('en-NG');
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function GuaranteeScreen({
  jobId,
  vendorName,
  serviceName,
  jobAmount,
  onBack,
  onActivate,
}: GuaranteeScreenProps) {
  const insets = useSafeAreaInsets();
  const [claimExpanded, setClaimExpanded] = useState(false);

  const numericAmount = parseAmount(jobAmount);
  const guaranteeFee = numericAmount * 0.02;
  const feeStr = formatNaira(guaranteeFee);

  const handleActivate = () => {
    Alert.alert(
      'Guarantee Activated!',
      `Guarantee activated for ${serviceName}!\nYour job is now protected.`,
      [{ text: 'Great!', onPress: onActivate }]
    );
  };

  const handleSkip = () => {
    onBack();
  };

  const BOTTOM_H = 104 + insets.bottom;

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing[8] }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quote Request Guarantee</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: BOTTOM_H + 16 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Card */}
        <LinearGradient
          colors={[colors.orange500, colors.orange600]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <ShieldIcon width={22} height={22} color={colors.white} />
            <Text style={styles.heroTitle}>Job Guaranteed</Text>
          </View>
          <Text style={styles.heroSubtitle}>
            If the vendor doesn't complete the job or the work is unsatisfactory, we'll refund you
            in full.
          </Text>
          <Text style={styles.heroPowered}>Powered by Quote Request Protection</Text>
        </LinearGradient>

        {/* What's Covered Card */}
        <View style={styles.coverageCard}>
          <Text style={styles.coverageLabel}>COVERAGE</Text>

          {/* Covered items */}
          {[
            'Vendor no-show or cancellation',
            'Work not completed as agreed',
            'Damage to your property during service',
            'Significant quality issues on delivery',
          ].map((item, i) => (
            <View key={i} style={styles.coverageRow}>
              <Text style={styles.checkIcon}>✓</Text>
              <Text style={styles.coverageText}>{item}</Text>
            </View>
          ))}

          {/* Not covered */}
          <Text style={styles.notCoveredLabel}>NOT COVERED</Text>
          {[
            'Change of mind after work begins',
            'Pre-existing damage to property',
          ].map((item, i) => (
            <View key={i} style={styles.coverageRow}>
              <Text style={styles.crossIcon}>✗</Text>
              <Text style={styles.notCoveredText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Fee Card */}
        <View style={styles.feeCard}>
          <Text style={styles.feeSectionLabel}>GUARANTEE FEE</Text>

          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Job amount</Text>
            <Text style={styles.feeValue}>{jobAmount}</Text>
          </View>

          <View style={styles.feeDivider} />

          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Guarantee fee (2%)</Text>
            <Text style={styles.feeHighlight}>{feeStr}</Text>
          </View>

          <View style={styles.feeNote}>
            <Text style={styles.feeNoteText}>
              One-time fee. Applied per job. Non-refundable unless claim is approved.
            </Text>
          </View>
        </View>

        {/* How to Claim — Collapsible */}
        <View style={styles.claimCard}>
          <TouchableOpacity
            style={styles.claimHeader}
            onPress={() => setClaimExpanded((prev) => !prev)}
          >
            <Text style={styles.claimTitle}>How to claim</Text>
            <Text style={styles.claimChevron}>{claimExpanded ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          {claimExpanded && (
            <View style={styles.claimSteps}>
              {[
                { step: '1', label: 'Contact support', detail: 'Reach us via chat or email within 48h of issue' },
                { step: '2', label: 'Submit evidence', detail: 'Photos, messages, or receipts showing the issue' },
                { step: '3', label: 'Decision within 48h', detail: 'Our team reviews and notifies you of outcome' },
                { step: '4', label: 'Refund processed', detail: 'Approved refunds land in your account within 3 days' },
              ].map((item, i, arr) => (
                <View key={i} style={styles.claimStep}>
                  <View style={styles.claimStepLeft}>
                    <View style={styles.claimCircle}>
                      <Text style={styles.claimCircleText}>{item.step}</Text>
                    </View>
                    {i < arr.length - 1 && <View style={styles.claimConnector} />}
                  </View>
                  <View style={styles.claimStepRight}>
                    <Text style={styles.claimStepLabel}>{item.label}</Text>
                    <Text style={styles.claimStepDetail}>{item.detail}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {!claimExpanded && (
            <Text style={styles.claimSummary}>
              Contact support → Submit evidence → Decision within 48h → Refund processed
            </Text>
          )}
        </View>

        {/* Job Detail Reference */}
        <View style={styles.jobRef}>
          <Text style={styles.jobRefText}>
            Protecting: <Text style={styles.jobRefBold}>{serviceName}</Text> by {vendorName}
          </Text>
        </View>
      </ScrollView>

      {/* Fixed Bottom */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing[16] }]}>
        <TouchableOpacity style={styles.activateBtn} onPress={handleActivate}>
          <Text style={styles.activateBtnText}>Activate Guarantee — {feeStr}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipText}>Continue without guarantee</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.gray50,
  } as ViewStyle,

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[12],
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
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

  headerRight: {
    width: 40,
  } as ViewStyle,

  scroll: {
    flex: 1,
  } as ViewStyle,

  scrollContent: {
    padding: spacing[16],
    gap: spacing[16],
  } as ViewStyle,

  heroCard: {
    borderRadius: radii.lg,
    padding: spacing[20],
    gap: spacing[10],
  } as ViewStyle,

  heroTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
    lineHeight: typography.sizes.xl * typography.lineHeights.loose,
  } as TextStyle,

  heroSubtitle: {
    fontSize: typography.sizes.sm,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  heroPowered: {
    fontSize: typography.sizes.xs,
    color: 'rgba(255,255,255,0.7)',
    marginTop: spacing[4],
  } as TextStyle,

  coverageCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[10],
  } as ViewStyle,

  coverageLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.labelGreen,
    letterSpacing: 0.5,
    marginBottom: spacing[4],
  } as TextStyle,

  coverageRow: {
    flexDirection: 'row',
    gap: spacing[10],
    alignItems: 'flex-start',
  } as ViewStyle,

  checkIcon: {
    fontSize: typography.sizes.sm,
    color: colors.green500,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    width: 16,
  } as TextStyle,

  coverageText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    flex: 1,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  notCoveredLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.error,
    letterSpacing: 0.5,
    marginTop: spacing[8],
    marginBottom: spacing[4],
  } as TextStyle,

  crossIcon: {
    fontSize: typography.sizes.sm,
    color: colors.error,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    width: 16,
  } as TextStyle,

  notCoveredText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    flex: 1,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  feeCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  feeSectionLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.labelGreen,
    letterSpacing: 0.5,
  } as TextStyle,

  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  feeLabel: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  feeValue: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  feeDivider: {
    height: 1,
    backgroundColor: colors.gray100,
  } as ViewStyle,

  feeHighlight: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  feeNote: {
    backgroundColor: colors.gray50,
    borderRadius: radii.sm,
    padding: spacing[10],
  } as ViewStyle,

  feeNoteText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  claimCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  claimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  claimTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  claimChevron: {
    fontSize: typography.sizes.sm,
    color: colors.gray400,
  } as TextStyle,

  claimSummary: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  claimSteps: {
    gap: 0,
  } as ViewStyle,

  claimStep: {
    flexDirection: 'row',
    gap: spacing[12],
  } as ViewStyle,

  claimStepLeft: {
    alignItems: 'center',
    width: 24,
  } as ViewStyle,

  claimCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff7ed',
    borderWidth: 1.5,
    borderColor: colors.orange500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  claimCircleText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.orange600,
  } as TextStyle,

  claimConnector: {
    width: 2,
    height: 20,
    backgroundColor: '#fed7aa',
  } as ViewStyle,

  claimStepRight: {
    flex: 1,
    paddingBottom: spacing[16],
    gap: 2,
  } as ViewStyle,

  claimStepLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  claimStepDetail: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  jobRef: {
    backgroundColor: colors.gray50,
    borderRadius: radii.sm,
    padding: spacing[12],
    alignItems: 'center',
  } as ViewStyle,

  jobRefText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    textAlign: 'center',
  } as TextStyle,

  jobRefBold: {
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    paddingTop: spacing[16],
    paddingHorizontal: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  activateBtn: {
    height: 52,
    backgroundColor: colors.orange500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  activateBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  skipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center',
    paddingBottom: spacing[4],
  } as TextStyle,
});
