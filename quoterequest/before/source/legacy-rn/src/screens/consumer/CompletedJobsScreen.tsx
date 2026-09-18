// FILE: src/screens/consumer/CompletedJobsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import CloseFillIcon from '@/assets/icons/close_fill.svg';
import CalendarIcon from '@/assets/icons/calendar_2_filled.svg';
import ClassifyIcon from '@/assets/icons/classify_2_filled.svg';

interface CompletedJobsProps {
  onBack: () => void;
  onViewJob: (jobId: string) => void;
  onRebook: (vendorId: string) => void;
}

interface CompletedJob {
  id: string;
  vendorId: string;
  vendorName: string;
  service: string;
  completedDate: string;
  amount: string;
  rating: number;
  reviewed: boolean;
}

const MOCK_COMPLETED: CompletedJob[] = [
  {
    id: 'j1',
    vendorId: 'v3',
    vendorName: 'SolarTech Nigeria',
    service: 'Solar Energy',
    completedDate: '15 Jan 2025',
    amount: '₦750,000',
    rating: 5,
    reviewed: true,
  },
  {
    id: 'j2',
    vendorId: 'v1',
    vendorName: "Chukwuemeka's Catering",
    service: 'Catering',
    completedDate: '28 Dec 2024',
    amount: '₦140,000',
    rating: 5,
    reviewed: true,
  },
  {
    id: 'j3',
    vendorId: 'v2',
    vendorName: 'LagosPlumb Pro',
    service: 'Plumbing',
    completedDate: '10 Dec 2024',
    amount: '₦38,000',
    rating: 4,
    reviewed: false,
  },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function computeTotal(): string {
  const total = MOCK_COMPLETED.reduce((sum, job) => {
    return sum + parseInt(job.amount.replace(/[₦,]/g, ''), 10);
  }, 0);
  return '₦' + total.toLocaleString('en-NG');
}

export default function CompletedJobsScreen({ onBack, onViewJob, onRebook }: CompletedJobsProps) {
  const insets = useSafeAreaInsets();
  const totalSpend = computeTotal();

  const renderJobCard = ({ item }: { item: CompletedJob }) => (
    <TouchableOpacity
      style={styles.jobCard}
      onPress={() => onViewJob(item.id)}
      activeOpacity={0.85}
    >
      {/* Card top: service chip + completed badge */}
      <View style={styles.cardTopRow}>
        <View style={styles.serviceChip}>
          <Text style={styles.serviceChipText}>{item.service}</Text>
        </View>
        <View style={styles.completedBadge}>
          <Text style={styles.completedBadgeText}>✓ Completed</Text>
        </View>
      </View>

      {/* Vendor info row */}
      <View style={styles.vendorInfoRow}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{getInitials(item.vendorName)}</Text>
        </View>
        <View style={styles.vendorDetails}>
          <Text style={styles.vendorName}>{item.vendorName}</Text>
          <View style={styles.datePriceRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <CalendarIcon width={12} height={12} color={colors.gray400} />
              <Text style={styles.dateText}>{item.completedDate}</Text>
            </View>
            <Text style={styles.amountText}>{item.amount}</Text>
          </View>
        </View>
      </View>

      {/* Rating / review row */}
      {item.reviewed ? (
        <View style={styles.ratingRow}>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Text key={s} style={[styles.starIcon, s <= item.rating ? styles.starFilled : styles.starEmpty]}>
                ★
              </Text>
            ))}
          </View>
          <Text style={styles.reviewedLabel}>Reviewed</Text>
        </View>
      ) : (
        <View style={styles.ratingRow}>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Text key={s} style={styles.starEmpty}>☆</Text>
            ))}
          </View>
          <TouchableOpacity
            style={styles.rateBtn}
            onPress={() => onViewJob(item.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.rateBtnText}>Rate this job</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Book again button */}
      <TouchableOpacity
        style={styles.rebookBtn}
        onPress={() => onRebook(item.vendorId)}
        activeOpacity={0.85}
      >
        <Text style={styles.rebookBtnText}>Book again</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <CloseFillIcon width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Completed Jobs</Text>
        <View style={{ width: 36 }} />
      </View>

      {MOCK_COMPLETED.length === 0 ? (
        <View style={[styles.emptyState, { paddingTop: insets.top + 72 }]}>
          <ClassifyIcon width={48} height={48} color={colors.gray300} />
          <Text style={styles.emptyTitle}>No completed jobs yet</Text>
          <Text style={styles.emptySubtitle}>
            Jobs you've confirmed as complete will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={MOCK_COMPLETED}
          keyExtractor={(item) => item.id}
          renderItem={renderJobCard}
          contentContainerStyle={[styles.listContent, { paddingTop: insets.top + 72 }]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: spacing[12] }} />}
          ListHeaderComponent={
            <View style={styles.statsBanner}>
              <Text style={styles.statsBannerText}>
                {MOCK_COMPLETED.length} jobs completed · {totalSpend} total
              </Text>
            </View>
          }
        />
      )}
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

  listContent: {
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[32],
    gap: spacing[12],
  } as ViewStyle,

  statsBanner: {
    backgroundColor: colors.green50,
    borderRadius: radii.md,
    paddingVertical: spacing[12],
    paddingHorizontal: spacing[16],
    marginBottom: spacing[16],
    alignItems: 'center',
  } as ViewStyle,

  statsBannerText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  jobCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  } as ViewStyle,

  serviceChip: {
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  completedBadge: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
  } as ViewStyle,

  completedBadgeText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  vendorInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  } as ViewStyle,

  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  avatarText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  vendorDetails: {
    flex: 1,
    gap: spacing[4],
  } as ViewStyle,

  vendorName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  datePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  dateText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  amountText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  starsRow: {
    flexDirection: 'row',
    gap: 2,
  } as ViewStyle,

  starIcon: {
    fontSize: 16,
  } as TextStyle,

  starFilled: {
    color: '#f5a623',
  } as TextStyle,

  starEmpty: {
    fontSize: 16,
    color: colors.gray200,
  } as TextStyle,

  reviewedLabel: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  rateBtn: {
    backgroundColor: '#fff3cd',
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[6],
  } as ViewStyle,

  rateBtnText: {
    fontSize: typography.sizes.xs,
    color: '#92600a',
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  rebookBtn: {
    height: 40,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  rebookBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
    gap: spacing[12],
  } as ViewStyle,

  emptyEmoji: {
    fontSize: 48,
  } as TextStyle,

  emptyTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  emptySubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.sm * 1.55,
  } as TextStyle,
});
