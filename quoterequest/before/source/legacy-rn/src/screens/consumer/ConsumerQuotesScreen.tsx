// FILE: src/screens/consumer/ConsumerQuotesScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, FlatList, Alert, ScrollView,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import NavBar, { NavTab } from '@/components/shared/NavBar';
import ClassifyIcon from '@/assets/icons/classify_2_filled.svg';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import CelebrationIcon from '@/assets/icons/celebration.svg';
import AlertIcon from '@/assets/icons/alert_fill.svg';
import { useConsumerRequestsStore } from '@/store/useConsumerRequestsStore';

type JobStatus = 'waiting' | 'in_progress' | 'vendor_marked_done' | 'completed';

interface QuoteRequest {
  id: string;
  serviceName: string;
  status: 'active' | 'completed';
  jobStatus: JobStatus;
  vendors: number;
  budget: string;
  submittedAt: string;
  description: string;
  vendorName?: string;
  acceptedQuote?: string;
  rating?: number;
  completedAt?: string;
}

interface Props {
  onTabPress: (tab: NavTab) => void;
  onBack?: () => void;
  onSelectRequest?: (requestId: string) => void;
  onConfirmComplete?: (requestId: string, vendorName: string, serviceName: string) => void;
  onRateVendor?: (requestId: string, vendorName: string, serviceName: string) => void;
  onRebook?: (vendorName: string) => void;
  onNewRequest?: () => void;
}


function StarRow({ rating }: { rating: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Text key={i} style={{ fontSize: 12, color: i <= rating ? '#f59e0b' : colors.gray200 }}>★</Text>
      ))}
    </View>
  );
}

type FilterOption = 'All' | 'Active' | 'Completed';

export default function ConsumerQuotesScreen({
  onTabPress,
  onSelectRequest,
  onConfirmComplete,
  onRateVendor,
  onRebook,
  onNewRequest,
}: Props) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const storeRequests = useConsumerRequestsStore(s => s.requests);
  const MOCK_MY_REQUESTS: QuoteRequest[] = storeRequests.map((r) => {
    const accepted = r.responses.find((resp) => resp.status === 'accepted');
    return {
      id: r.id,
      serviceName: r.serviceName,
      status: r.status,
      jobStatus: r.jobStatus,
      vendors: r.responses.length,
      budget: r.budget,
      submittedAt: r.submittedAt,
      description: r.description,
      vendorName: accepted?.vendorName,
      acceptedQuote: accepted?.quote,
      rating: r.reviewRating,
      completedAt: r.completedAt,
    };
  });

  const filtered = MOCK_MY_REQUESTS.filter((r) => {
    if (filter === 'All') return true;
    if (filter === 'Active') return r.status === 'active';
    return r.status === 'completed';
  });

  const renderCard = ({ item }: { item: QuoteRequest }) => {
    const isVendorDone = item.jobStatus === 'vendor_marked_done';
    const isInProgress = item.jobStatus === 'in_progress';
    const isCompleted = item.jobStatus === 'completed';

    return (
      <TouchableOpacity
        style={[styles.card, isVendorDone && styles.cardUrgent]}
        onPress={() => onSelectRequest?.(item.id)}
        activeOpacity={0.75}
      >
        {/* Top row: service chip + status badge */}
        <View style={styles.cardTop}>
          <View style={styles.serviceChip}>
            <Text style={styles.serviceChipText}>{item.serviceName}</Text>
          </View>
          {isVendorDone ? (
            <View style={styles.badgeVendorDone}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <AlertIcon width={11} height={11} color="#92400e" />
                <Text style={styles.badgeVendorDoneText}>Confirm needed</Text>
              </View>
            </View>
          ) : isInProgress ? (
            <View style={styles.badgeInProgress}>
              <Text style={styles.badgeInProgressText}>In Progress</Text>
            </View>
          ) : isCompleted ? (
            <View style={styles.badgeCompleted}>
              <Text style={styles.badgeCompletedText}>✓ Completed</Text>
            </View>
          ) : (
            <View style={styles.badgeActive}>
              <Text style={styles.badgeActiveText}>Active</Text>
            </View>
          )}
        </View>

        {/* Description */}
        <Text style={styles.description} numberOfLines={1}>{item.description}</Text>

        {/* Vendor info (when accepted) */}
        {item.vendorName && (
          <View style={styles.vendorRow}>
            <View style={styles.vendorAvatar}>
              <Text style={styles.vendorAvatarText}>{item.vendorName[0]}</Text>
            </View>
            <View style={styles.vendorInfo}>
              <Text style={styles.vendorName}>{item.vendorName}</Text>
              {item.acceptedQuote && (
                <Text style={styles.vendorQuote}>Accepted quote: {item.acceptedQuote}</Text>
              )}
            </View>
            {isCompleted && item.rating && <StarRow rating={item.rating} />}
          </View>
        )}

        {/* Waiting for responses */}
        {item.jobStatus === 'waiting' && item.vendors > 0 && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <ChatIcon width={13} height={13} color={colors.gray500} />
            <Text style={styles.vendorCount}>
              {item.vendors} vendor{item.vendors !== 1 ? 's' : ''} responded — tap to view
            </Text>
          </View>
        )}

        {/* Budget + time */}
        <View style={styles.cardFooter}>
          <Text style={styles.budget}>{item.budget}</Text>
          <Text style={styles.submittedAt}>{isCompleted ? `Done ${item.completedAt}` : item.submittedAt}</Text>
        </View>

        {/* Vendor marked done — confirm CTA */}
        {isVendorDone && (
          <View style={styles.confirmSection}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <CelebrationIcon width={16} height={16} color={colors.green500} />
              <Text style={styles.confirmNote}>
                {item.vendorName} marked this job complete. Please confirm and leave a review.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.confirmBtn}
              activeOpacity={0.85}
              onPress={(e) => {
                e.stopPropagation?.();
                onConfirmComplete?.(item.id, item.vendorName!, item.serviceName);
              }}
            >
              <Text style={styles.confirmBtnText}>Confirm & Rate Vendor</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Completed — rebook */}
        {isCompleted && (
          <View style={styles.completedActions}>
            <TouchableOpacity
              style={styles.rebookBtn}
              activeOpacity={0.8}
              onPress={(e) => {
                e.stopPropagation?.();
                onRebook?.(item.vendorName ?? '');
              }}
            >
              <Text style={styles.rebookBtnText}>Rebook vendor</Text>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const activeCount = MOCK_MY_REQUESTS.filter(r => r.status === 'active').length;
  const urgentCount = MOCK_MY_REQUESTS.filter(r => r.jobStatus === 'vendor_marked_done').length;

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>My Requests</Text>
          {urgentCount > 0 && (
            <View style={styles.urgentBadge}>
              <Text style={styles.urgentBadgeText}>{urgentCount} need attention</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={styles.newRequestBtn}
          onPress={onNewRequest ?? (() => Alert.alert('Go to Home to start a new request'))}
          activeOpacity={0.85}
        >
          <Text style={styles.newRequestBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {(['All', 'Active', 'Completed'] as FilterOption[]).map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.filterChip, filter === opt && styles.filterChipActive]}
            onPress={() => setFilter(opt)}
            activeOpacity={0.7}
          >
            <Text style={[styles.filterChipText, filter === opt && styles.filterChipTextActive]}>
              {opt}{opt === 'Active' ? ` (${activeCount})` : opt === 'Completed' ? ` (${MOCK_MY_REQUESTS.filter(r => r.status === 'completed').length})` : ''}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ClassifyIcon width={48} height={48} color={colors.gray300} />
            <Text style={styles.emptyText}>No requests yet. Browse services on the Home tab to get started.</Text>
          </View>
        }
        contentContainerStyle={filtered.length === 0 ? styles.emptyContainer : styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: spacing[12] }} />}
      />

      <NavBar activeTab="Quotes" onTabPress={onTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.gray50 } as ViewStyle,
  safeTop: { backgroundColor: colors.white } as ViewStyle,

  header: {
    height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing[16], backgroundColor: colors.white,
    borderBottomWidth: 1, borderBottomColor: colors.gray50,
  } as ViewStyle,
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing[8], flex: 1 } as ViewStyle,
  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  urgentBadge: {
    backgroundColor: '#fff7ed', borderRadius: radii.sm,
    paddingHorizontal: spacing[8], paddingVertical: 2,
    borderWidth: 1, borderColor: '#fdba74',
  } as ViewStyle,
  urgentBadgeText: {
    fontSize: 10, fontWeight: '600', color: '#c2410c',
  } as TextStyle,

  newRequestBtn: {
    height: 34, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing[14],
    borderBottomWidth: 1, borderBottomColor: colors.green600,
  } as ViewStyle,
  newRequestBtnText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  filterScroll: {
    backgroundColor: colors.white, borderBottomWidth: 1,
    borderBottomColor: colors.gray50, maxHeight: 52,
  } as ViewStyle,
  filterContent: {
    paddingHorizontal: spacing[16], paddingVertical: spacing[10], gap: spacing[8],
  } as ViewStyle,
  filterChip: {
    height: 32, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.gray100,
    paddingHorizontal: spacing[14], alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.white,
  } as ViewStyle,
  filterChipActive: { backgroundColor: colors.green500, borderColor: colors.green500 } as ViewStyle,
  filterChipText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,
  filterChipTextActive: {
    color: colors.white, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  listContent: { paddingHorizontal: spacing[16], paddingTop: spacing[20], paddingBottom: spacing[16] } as ViewStyle,
  emptyContainer: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: spacing[32] } as ViewStyle,
  emptyState: { alignItems: 'center', gap: spacing[12] } as ViewStyle,
  emptyEmoji: { fontSize: 48 } as TextStyle,
  emptyText: {
    fontSize: typography.sizes.sm, color: colors.gray500, textAlign: 'center',
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  card: {
    backgroundColor: colors.white, borderRadius: radii.md, padding: spacing[16],
    gap: spacing[12], borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  cardUrgent: { borderColor: colors.orange500, borderWidth: 1.5 } as ViewStyle,

  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } as ViewStyle,

  serviceChip: {
    backgroundColor: colors.green50, borderRadius: radii.xl,
    paddingHorizontal: spacing[10], paddingVertical: spacing[4],
  } as ViewStyle,
  serviceChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  badgeActive: {
    backgroundColor: '#dff4a6', borderRadius: radii.sm,
    paddingHorizontal: spacing[8], paddingVertical: spacing[4],
  } as ViewStyle,
  badgeActiveText: {
    fontSize: typography.sizes.xs, fontWeight: '600', color: colors.green600,
  } as TextStyle,

  badgeInProgress: {
    backgroundColor: '#dbeafe', borderRadius: radii.sm,
    paddingHorizontal: spacing[8], paddingVertical: spacing[4],
  } as ViewStyle,
  badgeInProgressText: {
    fontSize: typography.sizes.xs, fontWeight: '600', color: '#1e40af',
  } as TextStyle,

  badgeVendorDone: {
    backgroundColor: '#fff7ed', borderRadius: radii.sm,
    paddingHorizontal: spacing[8], paddingVertical: spacing[4],
    borderWidth: 1, borderColor: '#fdba74',
  } as ViewStyle,
  badgeVendorDoneText: {
    fontSize: typography.sizes.xs, fontWeight: '600', color: '#c2410c',
  } as TextStyle,

  badgeCompleted: {
    backgroundColor: colors.gray100, borderRadius: radii.sm,
    paddingHorizontal: spacing[8], paddingVertical: spacing[4],
  } as ViewStyle,
  badgeCompletedText: {
    fontSize: typography.sizes.xs, fontWeight: '600', color: colors.gray500,
  } as TextStyle,

  description: {
    fontSize: typography.sizes.sm, color: colors.gray600,
  } as TextStyle,

  vendorRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing[10],
    backgroundColor: colors.gray50, borderRadius: radii.md, padding: spacing[10],
  } as ViewStyle,
  vendorAvatar: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  } as ViewStyle,
  vendorAvatarText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
  vendorInfo: { flex: 1, gap: 2 } as ViewStyle,
  vendorName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  vendorQuote: {
    fontSize: typography.sizes.xs, color: colors.gray500,
  } as TextStyle,

  vendorCount: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.orange500,
  } as TextStyle,

  cardFooter: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  } as ViewStyle,
  budget: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  submittedAt: {
    fontSize: typography.sizes.xs, color: colors.gray400,
  } as TextStyle,

  confirmSection: {
    gap: spacing[10], backgroundColor: '#fff7ed',
    borderRadius: radii.md, padding: spacing[12],
    borderWidth: 1, borderColor: '#fdba74',
  } as ViewStyle,
  confirmNote: {
    fontSize: typography.sizes.xs, color: '#92400e',
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,
  confirmBtn: {
    height: 40, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center',
    borderBottomWidth: 1, borderBottomColor: colors.green600,
  } as ViewStyle,
  confirmBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  completedActions: { flexDirection: 'row' } as ViewStyle,
  rebookBtn: {
    height: 36, borderRadius: radii.xl, borderWidth: 1.5,
    borderColor: colors.green500, paddingHorizontal: spacing[16],
    alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  rebookBtnText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,
});
