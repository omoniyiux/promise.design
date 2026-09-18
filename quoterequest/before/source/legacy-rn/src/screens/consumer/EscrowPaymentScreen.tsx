// FILE: src/screens/consumer/EscrowPaymentScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import LockIcon from '@/assets/icons/lock_fill.svg';

// ─── Props ────────────────────────────────────────────────────────────────────

interface EscrowPaymentProps {
  jobId: string;
  vendorName: string;
  serviceName: string;
  amount: string;
  onBack: () => void;
  onPaymentSuccess: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseAmount(amountStr: string): number {
  // Strip ₦, commas, and spaces then parse
  const cleaned = amountStr.replace(/[₦,\s]/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

function formatNaira(amount: number): string {
  return '₦' + Math.round(amount).toLocaleString('en-NG');
}

const PAYMENT_METHODS = [
  { id: 'card', label: 'Debit / Credit Card' },
  { id: 'bank', label: 'Bank Transfer' },
  { id: 'ussd', label: 'USSD (*966#)' },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function EscrowPaymentScreen({
  jobId,
  vendorName,
  serviceName,
  amount,
  onBack,
  onPaymentSuccess,
}: EscrowPaymentProps) {
  const insets = useSafeAreaInsets();
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const agreedAmount = parseAmount(amount);
  const platformFee = Math.round(agreedAmount * 0.05);
  const total = agreedAmount + platformFee;

  const totalStr = formatNaira(total);
  const feeStr = formatNaira(platformFee);

  const handlePay = () => {
    Alert.alert(
      'Payment Held in Escrow',
      `Payment of ${totalStr} held securely.\nThe vendor will be notified to begin work.`,
      [{ text: 'OK', onPress: onPaymentSuccess }]
    );
  };

  const BOTTOM_H = 84 + insets.bottom;

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing[8] }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Secure Payment</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: BOTTOM_H + 16 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Escrow Protection Banner */}
        <View style={styles.escrowBanner}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <LockIcon width={18} height={18} color={colors.green600} />
            <Text style={styles.escrowBannerTitle}>Your payment is held securely</Text>
          </View>
          <Text style={styles.escrowBannerText}>
            Funds are only released to the vendor after you confirm the job is complete. If anything
            goes wrong, your money is protected.
          </Text>
        </View>

        {/* Order Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>ORDER SUMMARY</Text>

          {/* Service chip */}
          <View style={styles.serviceChip}>
            <Text style={styles.serviceChipText}>{serviceName}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryRowLabel}>Vendor</Text>
            <Text style={styles.summaryRowValue}>{vendorName}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryRowLabel}>Agreed amount</Text>
            <Text style={styles.agreedAmount}>{amount}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryRowLabel}>Platform fee (5%)</Text>
            <Text style={styles.summaryRowValue}>{feeStr}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total to pay:</Text>
            <Text style={styles.totalValue}>{totalStr}</Text>
          </View>

          <Text style={styles.vendorReceivesNote}>
            {vendorName} receives {amount} upon job completion
          </Text>
        </View>

        {/* How Escrow Works Timeline */}
        <View style={styles.timelineCard}>
          <Text style={styles.timelineTitle}>How escrow works</Text>
          <View style={styles.timeline}>
            {/* Step 1 */}
            <View style={styles.timelineStep}>
              <View style={styles.timelineLeft}>
                <View style={[styles.timelineCircle, styles.timelineCircleActive]}>
                  <Text style={styles.timelineCircleText}>1</Text>
                </View>
                <View style={styles.timelineConnector} />
              </View>
              <Text style={styles.timelineStepText}>You pay now — funds held securely</Text>
            </View>

            {/* Step 2 */}
            <View style={styles.timelineStep}>
              <View style={styles.timelineLeft}>
                <View style={styles.timelineCircle}>
                  <Text style={[styles.timelineCircleText, styles.timelineCircleTextInactive]}>2</Text>
                </View>
                <View style={styles.timelineConnector} />
              </View>
              <Text style={styles.timelineStepText}>{vendorName} completes the job</Text>
            </View>

            {/* Step 3 */}
            <View style={[styles.timelineStep, styles.timelineStepLast]}>
              <View style={styles.timelineLeft}>
                <View style={styles.timelineCircle}>
                  <Text style={[styles.timelineCircleText, styles.timelineCircleTextInactive]}>3</Text>
                </View>
              </View>
              <Text style={styles.timelineStepText}>
                You confirm done → vendor receives payment
              </Text>
            </View>
          </View>
          <Text style={styles.disputeNote}>
            If there's an issue: dispute resolution within 48 hours
          </Text>
        </View>

        {/* Payment Method */}
        <View style={styles.paymentSection}>
          <Text style={styles.paymentSectionTitle}>Payment method</Text>
          <View style={styles.methodList}>
            {PAYMENT_METHODS.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.methodRow,
                  selectedMethod === method.id && styles.methodRowActive,
                ]}
                onPress={() => setSelectedMethod(method.id)}
              >
                <View
                  style={[
                    styles.radioOuter,
                    selectedMethod === method.id && styles.radioOuterActive,
                  ]}
                >
                  {selectedMethod === method.id && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.methodLabel}>{method.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Card Fields */}
        {selectedMethod === 'card' && (
          <View style={styles.cardFields}>
            <View style={styles.cardField}>
              <Text style={styles.cardFieldLabel}>CARD NUMBER</Text>
              <TextInput
                style={styles.cardInput}
                value={cardNumber}
                onChangeText={setCardNumber}
                placeholder="0000 0000 0000 0000"
                placeholderTextColor={colors.gray400}
                keyboardType="numeric"
                maxLength={19}
              />
            </View>
            <View style={styles.cardFieldRow}>
              <View style={[styles.cardField, styles.cardFieldHalf]}>
                <Text style={styles.cardFieldLabel}>EXPIRY</Text>
                <TextInput
                  style={styles.cardInput}
                  value={expiry}
                  onChangeText={setExpiry}
                  placeholder="MM/YY"
                  placeholderTextColor={colors.gray400}
                  keyboardType="numeric"
                  maxLength={5}
                />
              </View>
              <View style={[styles.cardField, styles.cardFieldHalf]}>
                <Text style={styles.cardFieldLabel}>CVV</Text>
                <TextInput
                  style={styles.cardInput}
                  value={cvv}
                  onChangeText={setCvv}
                  placeholder="•••"
                  placeholderTextColor={colors.gray400}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                />
              </View>
            </View>
          </View>
        )}

        {/* USSD Info */}
        {selectedMethod === 'ussd' && (
          <View style={styles.ussdInfo}>
            <Text style={styles.ussdText}>
              Dial <Text style={styles.ussdCode}>*966*[amount]#</Text> from your registered bank
              number to complete this payment.
            </Text>
          </View>
        )}

        {/* Bank Transfer Info */}
        {selectedMethod === 'bank' && (
          <View style={styles.bankInfo}>
            <Text style={styles.bankInfoLabel}>Transfer {totalStr} to:</Text>
            <Text style={styles.bankInfoDetail}>Bank: Quote Request Escrow</Text>
            <Text style={styles.bankInfoDetail}>Account: 0123456789</Text>
            <Text style={styles.bankInfoDetail}>Ref: JOB-{jobId.toUpperCase()}</Text>
          </View>
        )}
      </ScrollView>

      {/* Fixed Bottom Pay Button */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing[16] }]}>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <Text style={styles.payBtnText}>Pay Securely — {totalStr}</Text>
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

  escrowBanner: {
    backgroundColor: colors.green50,
    borderWidth: 1,
    borderColor: colors.green400,
    borderRadius: radii.md,
    padding: spacing[14],
    gap: spacing[6],
  } as ViewStyle,

  escrowBannerTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  escrowBannerText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[10],
  } as ViewStyle,

  summaryLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.labelGreen,
    letterSpacing: 0.5,
  } as TextStyle,

  serviceChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.green50,
    borderRadius: radii.sm,
    paddingVertical: 4,
    paddingHorizontal: spacing[10],
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  summaryRowLabel: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  summaryRowValue: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  agreedAmount: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  divider: {
    height: 1,
    backgroundColor: colors.gray100,
    marginVertical: spacing[4],
  } as ViewStyle,

  totalLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  totalValue: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  vendorReceivesNote: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    fontStyle: 'italic',
  } as TextStyle,

  timelineCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[14],
  } as ViewStyle,

  timelineTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  timeline: {
    gap: 0,
  } as ViewStyle,

  timelineStep: {
    flexDirection: 'row',
    gap: spacing[14],
    alignItems: 'flex-start',
  } as ViewStyle,

  timelineStepLast: {
    // no connector below last step
  } as ViewStyle,

  timelineLeft: {
    alignItems: 'center',
    width: 28,
  } as ViewStyle,

  timelineCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  timelineCircleActive: {
    backgroundColor: colors.green500,
  } as ViewStyle,

  timelineCircleText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  timelineCircleTextInactive: {
    color: colors.gray500,
  } as TextStyle,

  timelineConnector: {
    width: 2,
    height: 28,
    backgroundColor: colors.gray100,
  } as ViewStyle,

  timelineStepText: {
    flex: 1,
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
    paddingTop: spacing[4],
    paddingBottom: spacing[16],
  } as TextStyle,

  disputeNote: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    fontStyle: 'italic',
  } as TextStyle,

  paymentSection: {
    gap: spacing[12],
  } as ViewStyle,

  paymentSectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  methodList: {
    gap: spacing[8],
  } as ViewStyle,

  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[14],
  } as ViewStyle,

  methodRowActive: {
    borderColor: colors.green500,
    backgroundColor: colors.green50,
  } as ViewStyle,

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  radioOuterActive: {
    borderColor: colors.green500,
  } as ViewStyle,

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.green500,
  } as ViewStyle,

  methodLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  cardFields: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[14],
  } as ViewStyle,

  cardFieldRow: {
    flexDirection: 'row',
    gap: spacing[12],
  } as ViewStyle,

  cardField: {
    gap: spacing[8],
  } as ViewStyle,

  cardFieldHalf: {
    flex: 1,
  } as ViewStyle,

  cardFieldLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.labelGreen,
    letterSpacing: 0.5,
  } as TextStyle,

  cardInput: {
    height: 47,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[14],
    fontSize: typography.sizes.md,
    color: colors.black,
    backgroundColor: colors.white,
  } as TextStyle,

  ussdInfo: {
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
  } as ViewStyle,

  ussdText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  ussdCode: {
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  bankInfo: {
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[8],
  } as ViewStyle,

  bankInfoLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    marginBottom: spacing[4],
  } as TextStyle,

  bankInfoDetail: {
    fontSize: typography.sizes.sm,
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
  } as ViewStyle,

  payBtn: {
    height: 52,
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  payBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
