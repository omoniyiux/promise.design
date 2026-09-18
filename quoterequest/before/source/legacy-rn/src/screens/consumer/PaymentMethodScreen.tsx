import React, { useState } from 'react';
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
import LockIcon from '@/assets/icons/lock_fill.svg';
import NairaIcon from '@/assets/icons/currency_nigeria_2_filled.svg';
import AlertIcon from '@/assets/icons/alert_fill.svg';

interface Props {
  vendorName: string;
  serviceName: string;
  amount: string;
  onBack: () => void;
  onChooseEscrow: () => void;
  onChooseCash: () => void;
}

type Method = 'escrow' | 'cash' | null;

export default function PaymentMethodScreen({
  vendorName,
  serviceName,
  amount,
  onBack,
  onChooseEscrow,
  onChooseCash,
}: Props) {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<Method>(null);

  const handleProceed = () => {
    if (selected === 'escrow') onChooseEscrow();
    else if (selected === 'cash') onChooseCash();
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Method</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Booking summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Accepting quote from</Text>
          <Text style={styles.summaryVendor}>{vendorName}</Text>
          <View style={styles.summaryRow}>
            <View style={styles.serviceChip}>
              <Text style={styles.serviceChipText}>{serviceName}</Text>
            </View>
            <Text style={styles.summaryAmount}>{amount}</Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>How would you like to pay?</Text>

        {/* Escrow option */}
        <TouchableOpacity
          style={[styles.methodCard, selected === 'escrow' && styles.methodCardSelected]}
          onPress={() => setSelected('escrow')}
          activeOpacity={0.85}
        >
          <View style={styles.cardTopRow}>
            <View style={styles.iconBox}>
              <LockIcon width={22} height={22} color={colors.green600} />
            </View>
            <View style={styles.cardTitleBlock}>
              <Text style={styles.cardTitle}>Pay via Escrow</Text>
              <View style={styles.recommendedBadge}>
                <Text style={styles.recommendedText}>Recommended</Text>
              </View>
            </View>
            <View style={[styles.radio, selected === 'escrow' && styles.radioSelected]}>
              {selected === 'escrow' && <View style={styles.radioDot} />}
            </View>
          </View>

          <Text style={styles.cardDesc}>
            Pay {amount} now through the app. Funds are held securely and only released to the vendor
            once you confirm the job is complete.
          </Text>

          <View style={styles.highlights}>
            {[
              'Funds held securely until completion',
              'Released only after your confirmation',
              'Dispute protection available',
            ].map((h) => (
              <View key={h} style={styles.highlightRow}>
                <Text style={styles.checkmark}>✓</Text>
                <Text style={styles.highlightText}>{h}</Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>

        {/* Cash option */}
        <TouchableOpacity
          style={[styles.methodCard, selected === 'cash' && styles.methodCardSelected]}
          onPress={() => setSelected('cash')}
          activeOpacity={0.85}
        >
          <View style={styles.cardTopRow}>
            <View style={[styles.iconBox, styles.iconBoxCash]}>
              <NairaIcon width={22} height={22} color={colors.gray500} />
            </View>
            <View style={styles.cardTitleBlock}>
              <Text style={styles.cardTitle}>Cash on Completion</Text>
            </View>
            <View style={[styles.radio, selected === 'cash' && styles.radioSelected]}>
              {selected === 'cash' && <View style={styles.radioDot} />}
            </View>
          </View>

          <Text style={styles.cardDesc}>
            Pay the vendor directly in cash once the job is done. The vendor will mark the job
            complete in the app, and you confirm before leaving a review.
          </Text>

          <View style={styles.cashNote}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
              <AlertIcon width={14} height={14} color={colors.orange500} />
              <Text style={styles.cashNoteText}>
                No escrow protection. Resolve any issues directly with the vendor.
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity
          style={[styles.proceedBtn, !selected && styles.proceedBtnDisabled]}
          onPress={handleProceed}
          disabled={!selected}
          activeOpacity={0.85}
        >
          <Text style={styles.proceedBtnText}>
            {selected === 'cash' ? 'Confirm Booking' : 'Proceed to Payment'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.gray50,
  } as ViewStyle,

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    paddingBottom: 14,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
  } as ViewStyle,

  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  content: {
    padding: spacing[16],
    gap: spacing[16],
  } as ViewStyle,

  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing[16],
    gap: spacing[8],
    borderWidth: 1,
    borderColor: colors.gray100,
  } as ViewStyle,

  summaryLabel: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  } as TextStyle,

  summaryVendor: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing[4],
  } as ViewStyle,

  serviceChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  summaryAmount: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green500,
  } as TextStyle,

  sectionHeading: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  methodCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing[16],
    gap: spacing[12],
    borderWidth: 2,
    borderColor: colors.gray100,
  } as ViewStyle,

  methodCardSelected: {
    borderColor: colors.green500,
    backgroundColor: '#fafff0',
  } as ViewStyle,

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  } as ViewStyle,

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    backgroundColor: '#e8f8b6',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  iconBoxCash: {
    backgroundColor: '#fef9e7',
  } as ViewStyle,

  icon: {
    fontSize: 22,
  } as TextStyle,

  cardTitleBlock: {
    flex: 1,
    gap: spacing[4],
  } as ViewStyle,

  cardTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  recommendedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.green50,
    borderRadius: radii.sm,
    paddingHorizontal: spacing[8],
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: colors.green400,
  } as ViewStyle,

  recommendedText: {
    fontSize: 10,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  radioSelected: {
    borderColor: colors.green500,
  } as ViewStyle,

  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.green500,
  } as ViewStyle,

  cardDesc: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  highlights: {
    gap: spacing[6],
  } as ViewStyle,

  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  } as ViewStyle,

  checkmark: {
    fontSize: 13,
    color: colors.green500,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    width: 16,
  } as TextStyle,

  highlightText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
  } as TextStyle,

  cashNote: {
    backgroundColor: '#fffbeb',
    borderRadius: radii.sm,
    padding: spacing[10],
    borderWidth: 1,
    borderColor: '#fcd34d',
  } as ViewStyle,

  cashNoteText: {
    fontSize: typography.sizes.xs,
    color: '#92400e',
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  footer: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    borderTopWidth: 1,
    borderTopColor: colors.gray50,
  } as ViewStyle,

  proceedBtn: {
    height: 48,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.green600,
  } as ViewStyle,

  proceedBtnDisabled: {
    backgroundColor: colors.gray100,
    borderBottomColor: colors.gray200,
  } as ViewStyle,

  proceedBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
