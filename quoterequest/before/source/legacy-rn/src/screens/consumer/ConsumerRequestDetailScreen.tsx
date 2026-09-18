import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import VendorMiniProfileSheet from '@/components/shared/VendorMiniProfileSheet';
import CelebrationIcon from '@/assets/icons/celebration.svg';
import LocationIcon from '@/assets/icons/location_fill.svg';
import ClockIcon from '@/assets/icons/clock_vector.svg';
import { useConsumerRequestsStore } from '@/store/useConsumerRequestsStore';

interface Props {
  requestId: string;
  onBack: () => void;
  onAcceptQuote?: (responseId: string, vendorName: string, amount: string, serviceName: string) => void;
  onConfirmComplete?: (jobId: string, vendorName: string, serviceName: string) => void;
  onViewVendorProfile?: (vendorId: string) => void;
  onChatVendor?: (vendorId: string) => void;
}

export default function ConsumerRequestDetailScreen({ requestId, onBack, onAcceptQuote, onConfirmComplete, onViewVendorProfile, onChatVendor }: Props) {
  const requests = useConsumerRequestsStore(s => s.requests);
  const declineResponse = useConsumerRequestsStore(s => s.declineResponse);
  const detail = requests.find(r => r.id === requestId) ?? requests[0];
  const [miniSheetVendor, setMiniSheetVendor] = useState<{ id: string; name: string; rating: number } | null>(null);

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Detail</Text>
        <View style={styles.headerSpacer} />
      </View>

      <VendorMiniProfileSheet
        visible={miniSheetVendor !== null}
        onClose={() => setMiniSheetVendor(null)}
        vendorName={miniSheetVendor?.name ?? ''}
        rating={miniSheetVendor?.rating ?? 0}
        service={detail.serviceName}
        onViewFullProfile={() => onViewVendorProfile?.(miniSheetVendor?.id ?? '')}
        onChat={() => onChatVendor?.(miniSheetVendor?.id ?? '')}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Service + status card */}
        <View style={styles.detailCard}>
          <View style={styles.detailCardTop}>
            <View style={styles.serviceChip}>
              <Text style={styles.serviceChipText}>{detail.serviceName}</Text>
            </View>
            <View style={[styles.statusBadge, detail.status === 'active' ? styles.statusActive : styles.statusDone]}>
              <Text style={[styles.statusText, detail.status === 'active' ? styles.statusTextActive : styles.statusTextDone]}>
                {detail.status === 'active' ? 'Active' : 'Completed'}
              </Text>
            </View>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaRowText}>Submitted {detail.submittedAt}</Text>
          </View>
        </View>

        {/* Description card */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>DESCRIPTION</Text>
          <Text style={styles.descriptionText}>{detail.description}</Text>
        </View>

        {/* Budget / Date info grid */}
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>BUDGET</Text>
            <Text style={styles.infoValueGreen}>{detail.budget}</Text>
          </View>
          <View style={styles.infoItemDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>DATE / TIME</Text>
            <Text style={styles.infoValue}>{detail.dateTime}</Text>
          </View>
        </View>

        {/* Location card */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionLabel}>LOCATION</Text>
          <View style={styles.locationRow}>
            <LocationIcon width={14} height={14} color={colors.gray400} />
            <Text style={styles.locationText}>{detail.location}</Text>
          </View>
        </View>

        <Text style={styles.responsesHeading}>
          {detail.responses.length} Vendor Response{detail.responses.length !== 1 ? 's' : ''}
        </Text>

        {detail.responses.length === 0 ? (
          <View style={styles.noResponses}>
            <ClockIcon width={28} height={28} color={colors.gray200} />
            <Text style={styles.noResponsesText}>Waiting for vendors to respond. You'll be notified when quotes arrive.</Text>
          </View>
        ) : (
          detail.responses.filter(r => r.status !== 'declined').map(r => (
            <View key={r.id} style={[styles.responseCard, r.status === 'accepted' && styles.responseCardAccepted]}>
              <View style={styles.responseTop}>
                <TouchableOpacity
                  style={styles.vendorInfo}
                  onPress={() => setMiniSheetVendor({ id: r.vendorId, name: r.vendorName, rating: r.rating })}
                  activeOpacity={0.75}
                >
                  <View style={styles.vendorAvatar}>
                    <Text style={styles.vendorAvatarText}>{r.vendorName.charAt(0)}</Text>
                  </View>
                  <View style={styles.vendorTextBlock}>
                    <Text style={styles.vendorName}>{r.vendorName}</Text>
                    <Text style={styles.vendorRating}>{'★'.repeat(Math.floor(r.rating))} {r.rating} · tap to view profile</Text>
                  </View>
                </TouchableOpacity>
              </View>

              <Text style={styles.quoteAmount}>{r.quote}</Text>

              <Text style={styles.responseMessage}>{r.message}</Text>

              <View style={styles.responseMetaRow}>
                <Text style={styles.responseMeta}>⏱ {r.timeline}</Text>
                <Text style={styles.responseMeta}>{r.respondedAt}</Text>
              </View>

              {r.status === 'accepted' && detail.jobStatus === 'vendor_marked_done' ? (
                <View style={styles.confirmBanner}>
                  <View style={styles.confirmBannerTitleRow}>
                    <CelebrationIcon width={18} height={18} color={colors.green500} />
                    <Text style={styles.confirmBannerTitle}>Vendor marked this job complete</Text>
                  </View>
                  <Text style={styles.confirmBannerDesc}>
                    Please confirm the job was completed to your satisfaction before releasing any payment and leaving a review.
                  </Text>
                  <TouchableOpacity
                    style={styles.confirmBtn}
                    activeOpacity={0.85}
                    onPress={() => onConfirmComplete?.(detail.id, r.vendorName, detail.serviceName)}
                  >
                    <Text style={styles.confirmBtnText}>Confirm & Rate Vendor</Text>
                  </TouchableOpacity>
                </View>
              ) : r.status === 'accepted' && detail.jobStatus === 'in_progress' ? (
                <View style={styles.inProgressChip}>
                  <Text style={styles.inProgressChipText}>⏳ Job in progress — waiting for vendor to mark complete</Text>
                </View>
              ) : r.status === 'accepted' ? (
                <View style={styles.acceptedChip}>
                  <Text style={styles.acceptedChipText}>✓ Accepted</Text>
                </View>
              ) : (
                <View style={styles.responseActions}>
                  <TouchableOpacity
                    style={styles.acceptBtn}
                    activeOpacity={0.85}
                    onPress={() => onAcceptQuote?.(r.id, r.vendorName, r.quote, detail.serviceName)}
                  >
                    <Text style={styles.acceptBtnText}>Accept</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.declineBtn}
                    activeOpacity={0.7}
                    onPress={() => declineResponse(detail.id, r.id)}
                  >
                    <Text style={styles.declineBtnText}>Decline</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.gray50 } as ViewStyle,
  safeTop: { backgroundColor: colors.white } as ViewStyle,
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[14],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.gray50,
    alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  headerSpacer: { width: 40 } as ViewStyle,

  content: { paddingHorizontal: spacing[16], paddingTop: spacing[20], paddingBottom: 40, gap: spacing[16] } as ViewStyle,

  detailCard: {
    backgroundColor: colors.white, borderRadius: 18,
    padding: spacing[20], gap: spacing[12],
    borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  detailCardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } as ViewStyle,
  serviceChip: {
    backgroundColor: colors.chipBg, borderRadius: radii.full,
    paddingHorizontal: spacing[12], paddingVertical: spacing[6],
    borderWidth: 1, borderColor: colors.chipBorder,
  } as ViewStyle,
  serviceChipText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.labelGreen,
  } as TextStyle,
  statusBadge: { borderRadius: radii.full, paddingHorizontal: spacing[12], paddingVertical: spacing[6] } as ViewStyle,
  statusActive: { backgroundColor: '#fef3c7' } as ViewStyle,
  statusDone: { backgroundColor: colors.gray100 } as ViewStyle,
  statusText: { fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'] } as TextStyle,
  statusTextActive: { color: '#92400e' } as TextStyle,
  statusTextDone: { color: colors.gray500 } as TextStyle,
  metaRow: { flexDirection: 'row' } as ViewStyle,
  metaRowText: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,

  sectionCard: {
    backgroundColor: colors.white, borderRadius: 18,
    padding: spacing[20], gap: spacing[10],
    borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  sectionLabel: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray400, letterSpacing: 0.6,
  } as TextStyle,
  descriptionText: {
    fontSize: typography.sizes.sm, color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
  } as TextStyle,

  infoGrid: {
    backgroundColor: colors.white, borderRadius: 18,
    padding: spacing[20], flexDirection: 'row',
    borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  infoItem: { flex: 1, gap: spacing[6] } as ViewStyle,
  infoItemDivider: { width: 1, backgroundColor: colors.gray100, marginHorizontal: spacing[16] } as ViewStyle,
  infoLabel: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray400, letterSpacing: 0.6,
  } as TextStyle,
  infoValue: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  infoValueGreen: {
    fontSize: typography.sizes.lg, fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  locationRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[8] } as ViewStyle,
  locationText: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  responsesHeading: {
    fontSize: typography.sizes.lg, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  noResponses: {
    backgroundColor: colors.white, borderRadius: 18, padding: spacing[24],
    alignItems: 'center', gap: spacing[10],
    borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  noResponsesText: {
    fontSize: typography.sizes.sm, color: colors.gray500, textAlign: 'center',
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  responseCard: {
    backgroundColor: colors.white, borderRadius: 18,
    padding: spacing[20], gap: spacing[12],
    borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  responseCardAccepted: {
    borderColor: colors.green400, backgroundColor: '#f8fdf0',
  } as ViewStyle,
  responseTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } as ViewStyle,
  vendorInfo: { flexDirection: 'row', alignItems: 'center', gap: spacing[10], flex: 1 } as ViewStyle,
  vendorAvatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  vendorAvatarText: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
  vendorTextBlock: { flex: 1, gap: 2 } as ViewStyle,
  vendorName: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  vendorRating: { fontSize: typography.sizes.xs, color: '#f59e0b' } as TextStyle,

  quoteAmount: {
    fontSize: typography.sizes['2xl'], fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,
  responseMessage: {
    fontSize: typography.sizes.sm, color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.relaxed,
  } as TextStyle,
  responseMetaRow: { flexDirection: 'row', justifyContent: 'space-between' } as ViewStyle,
  responseMeta: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,

  acceptedChip: {
    alignSelf: 'flex-start', backgroundColor: colors.green50,
    borderRadius: radii.full, paddingHorizontal: spacing[12], paddingVertical: spacing[6],
    borderWidth: 1, borderColor: colors.green400,
  } as ViewStyle,
  acceptedChipText: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  confirmBanner: {
    backgroundColor: '#f0fdf4', borderRadius: radii.md,
    padding: spacing[14], gap: spacing[10],
    borderWidth: 1, borderColor: colors.green400,
  } as ViewStyle,
  confirmBannerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[8] } as ViewStyle,
  confirmBannerTitle: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  confirmBannerDesc: {
    fontSize: typography.sizes.xs, color: colors.gray600,
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,
  confirmBtn: {
    height: 44, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center',
    borderBottomWidth: 1, borderBottomColor: colors.green600,
  } as ViewStyle,
  confirmBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  inProgressChip: {
    backgroundColor: '#fffbeb', borderRadius: radii.md, padding: spacing[12],
    borderWidth: 1, borderColor: '#fcd34d',
  } as ViewStyle,
  inProgressChipText: {
    fontSize: typography.sizes.xs, color: '#92400e',
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  responseActions: { flexDirection: 'row', gap: spacing[10] } as ViewStyle,
  acceptBtn: {
    flex: 1, height: 44, borderRadius: radii.xl,
    backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  acceptBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
  declineBtn: {
    flex: 1, height: 44, borderRadius: radii.xl,
    borderWidth: 1, borderColor: colors.gray200,
    alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  declineBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,
});
