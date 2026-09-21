// FILE: src/screens/shared/ReferralScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, TextInput, Share, Alert,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import CheckCircleIcon from '@/assets/icons/check_circle_fill.svg';
import BottomSheet from '@/components/shared/BottomSheet';
import { useReferralStore, getReferralTotals, getReferralLinkUrl, ReferralRole } from '@/store/useReferralStore';

interface Props {
  role: ReferralRole;
  onBack: () => void;
}

const ROLE_COPY: Record<ReferralRole, { subject: string; rate: string }> = {
  consumer: { subject: 'friend', rate: '₦1,500' },
  vendor: { subject: 'vendor', rate: '₦5,000' },
};

function formatNaira(n: number): string {
  return `₦${n.toLocaleString('en-NG')}`;
}

function maskAccount(accountNumber: string): string {
  if (accountNumber.length <= 4) return accountNumber;
  return `•••• ${accountNumber.slice(-4)}`;
}

export default function ReferralScreen({ role, onBack }: Props) {
  const roleState = useReferralStore((s) => s[role]);
  const setBankDetails = useReferralStore((s) => s.setBankDetails);
  const generateReferralLink = useReferralStore((s) => s.generateReferralLink);

  const [bankSheetVisible, setBankSheetVisible] = useState(false);
  const [bankName, setBankName] = useState(roleState.bankDetails?.bankName ?? '');
  const [accountNumber, setAccountNumber] = useState(roleState.bankDetails?.accountNumber ?? '');
  const [accountName, setAccountName] = useState(roleState.bankDetails?.accountName ?? '');

  const copy = ROLE_COPY[role];
  const totals = getReferralTotals(roleState.referrals);
  const link = roleState.referralCode ? getReferralLinkUrl(roleState.referralCode) : null;

  function handleGeneratePress() {
    if (!roleState.bankDetails) {
      setBankSheetVisible(true);
      return;
    }
    generateReferralLink(role);
  }

  function handleSaveBankDetails() {
    if (!bankName.trim() || !accountNumber.trim() || !accountName.trim()) {
      Alert.alert('Missing details', 'Please fill in all bank detail fields.');
      return;
    }
    setBankDetails(role, {
      bankName: bankName.trim(),
      accountNumber: accountNumber.trim(),
      accountName: accountName.trim(),
    });
    generateReferralLink(role);
    setBankSheetVisible(false);
    Alert.alert('Referral link ready', 'Your bank details were saved and your referral link has been generated.');
  }

  async function handleShareLink() {
    if (!link) return;
    try {
      await Share.share({ message: `Join Quote Request using my referral link and let's both earn: ${link}` });
    } catch {
      // user dismissed share sheet
    }
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Referral Program</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <LinearGradient
          colors={[colors.green500, colors.green600]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <Text style={styles.heroLabel}>Total earnings</Text>
          <Text style={styles.heroAmount}>{formatNaira(totals.totalEarnings)}</Text>
          <Text style={styles.heroSub}>Earn {copy.rate} for every {copy.subject} you refer</Text>
        </LinearGradient>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totals.totalReferrals}</Text>
            <Text style={styles.statLabel}>Total Referrals</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{formatNaira(totals.paidEarnings)}</Text>
            <Text style={styles.statLabel}>Paid Earnings</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, styles.statValueOrange]}>{formatNaira(totals.unpaidEarnings)}</Text>
            <Text style={styles.statLabel}>Unpaid Earnings</Text>
          </View>
        </View>

        {/* Referral link */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Referral Link</Text>
          {link ? (
            <>
              <View style={styles.linkBox}>
                <Text style={styles.linkText} numberOfLines={1} selectable>{link}</Text>
              </View>
              <Text style={styles.linkSelectHint}>Tap and hold the link above to copy it</Text>
              <View style={styles.linkActions}>
                <TouchableOpacity style={styles.linkActionBtn} onPress={handleShareLink} activeOpacity={0.8}>
                  <Text style={styles.linkActionBtnText}>Share Link</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.linkHint}>
                {roleState.bankDetails
                  ? 'Generate your unique referral link to start sharing.'
                  : 'Add your bank details to generate your referral link and get paid for every referral.'}
              </Text>
              <TouchableOpacity style={styles.generateBtn} onPress={handleGeneratePress} activeOpacity={0.85}>
                <Text style={styles.generateBtnText}>
                  {roleState.bankDetails ? 'Generate Referral Link' : 'Add Bank Details'}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Bank details */}
        {roleState.bankDetails && (
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Bank Details</Text>
              <TouchableOpacity onPress={() => setBankSheetVisible(true)} activeOpacity={0.7}>
                <Text style={styles.editLink}>Edit</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.bankRow}>
              <Text style={styles.bankLabel}>Bank</Text>
              <Text style={styles.bankValue}>{roleState.bankDetails.bankName}</Text>
            </View>
            <View style={styles.bankRow}>
              <Text style={styles.bankLabel}>Account Number</Text>
              <Text style={styles.bankValue}>{maskAccount(roleState.bankDetails.accountNumber)}</Text>
            </View>
            <View style={styles.bankRow}>
              <Text style={styles.bankLabel}>Account Name</Text>
              <Text style={styles.bankValue}>{roleState.bankDetails.accountName}</Text>
            </View>
          </View>
        )}

        {/* Referrals table */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Referrals</Text>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.tableHeaderText, { flex: 1.4 }]}>Name</Text>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Status</Text>
            <Text style={[styles.tableHeaderText, { flex: 1, textAlign: 'right' }]}>Commission</Text>
          </View>
          {roleState.referrals.map((r) => (
            <View key={r.id} style={styles.tableRow}>
              <View style={{ flex: 1.4, gap: 2 }}>
                <Text style={styles.referralName} numberOfLines={1}>{r.name}</Text>
                <Text style={styles.referralDate}>{r.dateJoined}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={[styles.statusChip, r.status === 'active' ? styles.statusChipActive : styles.statusChipPending]}>
                  <Text style={[styles.statusChipText, r.status === 'active' ? styles.statusChipTextActive : styles.statusChipTextPending]}>
                    {r.status === 'active' ? 'Active' : 'Pending'}
                  </Text>
                </View>
              </View>
              <View style={{ flex: 1, alignItems: 'flex-end', gap: 2 }}>
                <Text style={styles.commissionValue}>{r.commission > 0 ? formatNaira(r.commission) : '—'}</Text>
                {r.commission > 0 && (
                  <Text style={[styles.paidTag, r.paid ? styles.paidTagPaid : styles.paidTagUnpaid]}>
                    {r.paid ? 'Paid' : 'Unpaid'}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: spacing[32] }} />
      </ScrollView>

      {/* Bank details bottom sheet */}
      <BottomSheet visible={bankSheetVisible} onClose={() => setBankSheetVisible(false)} title="Bank Details" snapHeight={420}>
        <View style={styles.panelForm}>
          <Text style={styles.panelIntro}>
            We need your bank details to pay out referral commissions. This is required once before generating your referral link.
          </Text>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>BANK NAME</Text>
            <TextInput
              style={styles.panelInput}
              value={bankName}
              onChangeText={setBankName}
              placeholder="e.g. GTBank"
              placeholderTextColor={colors.gray400}
            />
          </View>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>ACCOUNT NUMBER</Text>
            <TextInput
              style={styles.panelInput}
              value={accountNumber}
              onChangeText={setAccountNumber}
              placeholder="0123456789"
              placeholderTextColor={colors.gray400}
              keyboardType="number-pad"
              maxLength={10}
            />
          </View>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>ACCOUNT NAME</Text>
            <TextInput
              style={styles.panelInput}
              value={accountName}
              onChangeText={setAccountName}
              placeholder="Account holder name"
              placeholderTextColor={colors.gray400}
            />
          </View>
          <TouchableOpacity style={styles.panelBtn} onPress={handleSaveBankDetails} activeOpacity={0.85}>
            <Text style={styles.panelBtnText}>Save & Generate Link</Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.gray50 } as ViewStyle,
  safeTop: { backgroundColor: colors.white } as ViewStyle,

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.white, paddingHorizontal: spacing[16], paddingBottom: spacing[14],
    borderBottomWidth: 1, borderBottomColor: colors.gray100,
  } as ViewStyle,
  backBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.gray50,
    alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  headerTitle: {
    fontSize: typography.sizes.lg, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  headerSpacer: { width: 40 } as ViewStyle,

  scroll: { flex: 1 } as ViewStyle,
  scrollContent: { padding: spacing[16], gap: spacing[16], paddingBottom: 40 } as ViewStyle,

  heroCard: { borderRadius: radii.lg, padding: spacing[20], gap: spacing[6] } as ViewStyle,
  heroLabel: { fontSize: typography.sizes.sm, color: 'rgba(255,255,255,0.8)', fontWeight: typography.weights.medium as TextStyle['fontWeight'] } as TextStyle,
  heroAmount: { fontSize: 32, fontWeight: typography.weights.bold as TextStyle['fontWeight'], color: colors.white } as TextStyle,
  heroSub: { fontSize: typography.sizes.sm, color: 'rgba(255,255,255,0.85)' } as TextStyle,

  statsRow: { flexDirection: 'row', gap: spacing[10] } as ViewStyle,
  statCard: {
    flex: 1, backgroundColor: colors.white, borderRadius: radii.md, padding: spacing[12],
    alignItems: 'center', gap: spacing[4], borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  statValue: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.bold as TextStyle['fontWeight'], color: colors.green600, textAlign: 'center',
  } as TextStyle,
  statValueOrange: { color: colors.orange600 } as TextStyle,
  statLabel: { fontSize: typography.sizes.xs, color: colors.gray500, textAlign: 'center' } as TextStyle,

  section: {
    backgroundColor: colors.white, borderRadius: radii.md, padding: spacing[16], gap: spacing[12],
    borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } as ViewStyle,
  sectionTitle: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  editLink: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'], color: colors.green600,
  } as TextStyle,

  linkBox: {
    backgroundColor: colors.gray50, borderRadius: radii.md, borderWidth: 1, borderColor: colors.gray100,
    paddingHorizontal: spacing[14], paddingVertical: spacing[12],
  } as ViewStyle,
  linkText: { fontSize: typography.sizes.sm, color: colors.black, fontWeight: typography.weights.medium as TextStyle['fontWeight'] } as TextStyle,
  linkSelectHint: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,
  linkActions: { flexDirection: 'row', gap: spacing[10] } as ViewStyle,
  linkActionBtn: {
    flex: 1, height: 44, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: colors.green600,
  } as ViewStyle,
  linkActionBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.white,
  } as TextStyle,
  linkActionBtnOutline: {
    backgroundColor: colors.white, borderWidth: 1, borderColor: colors.gray200, borderBottomWidth: 1, borderBottomColor: colors.gray200,
  } as ViewStyle,
  linkActionBtnOutlineText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.gray600,
  } as TextStyle,

  linkHint: {
    fontSize: typography.sizes.sm, color: colors.gray500, lineHeight: typography.sizes.sm * 1.5,
  } as TextStyle,
  generateBtn: {
    height: 46, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: colors.green600,
  } as ViewStyle,
  generateBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.white,
  } as TextStyle,

  bankRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } as ViewStyle,
  bankLabel: { fontSize: typography.sizes.sm, color: colors.gray500 } as TextStyle,
  bankValue: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,

  tableHeaderRow: {
    flexDirection: 'row', paddingBottom: spacing[8], borderBottomWidth: 1, borderBottomColor: colors.gray50,
  } as ViewStyle,
  tableHeaderText: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray400, textTransform: 'uppercase', letterSpacing: 0.4,
  } as TextStyle,
  tableRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: spacing[10],
    borderBottomWidth: 1, borderBottomColor: colors.gray50,
  } as ViewStyle,
  referralName: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  referralDate: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,

  statusChip: {
    alignSelf: 'flex-start', borderRadius: radii.sm, paddingHorizontal: spacing[8], paddingVertical: spacing[4],
  } as ViewStyle,
  statusChipActive: { backgroundColor: colors.green50, borderWidth: 1, borderColor: colors.green400 } as ViewStyle,
  statusChipPending: { backgroundColor: colors.gray50, borderWidth: 1, borderColor: colors.gray200 } as ViewStyle,
  statusChipText: { fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'] } as TextStyle,
  statusChipTextActive: { color: colors.green600 } as TextStyle,
  statusChipTextPending: { color: colors.gray500 } as TextStyle,

  commissionValue: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  paidTag: { fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'] } as TextStyle,
  paidTagPaid: { color: colors.green600 } as TextStyle,
  paidTagUnpaid: { color: colors.orange600 } as TextStyle,

  panelForm: { gap: spacing[14] } as ViewStyle,
  panelIntro: {
    fontSize: typography.sizes.xs, color: colors.gray500, lineHeight: typography.sizes.xs * 1.6,
  } as TextStyle,
  panelField: { gap: spacing[6] } as ViewStyle,
  panelLabel: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.labelGreen, letterSpacing: 0.5,
  } as TextStyle,
  panelInput: {
    height: 44, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.gray100,
    backgroundColor: colors.white, paddingHorizontal: spacing[14],
    fontSize: typography.sizes.sm, color: colors.black,
  } as TextStyle,
  panelBtn: {
    height: 44, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: colors.green600,
  } as ViewStyle,
  panelBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.white,
  } as TextStyle,
});
