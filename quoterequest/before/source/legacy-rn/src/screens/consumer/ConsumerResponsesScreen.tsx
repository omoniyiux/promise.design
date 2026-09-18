// FILE: src/screens/consumer/ConsumerResponsesScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  ScrollView,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import VendorMiniProfileSheet from '@/components/shared/VendorMiniProfileSheet';
import NavBar, { NavTab } from '@/components/shared/NavBar';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import { useConsumerRequestsStore } from '@/store/useConsumerRequestsStore';

interface Props {
  onTabPress: (tab: NavTab) => void;
  onAcceptResponse?: (requestId: string, responseId: string, vendorName: string, serviceName: string, amount: string) => void;
  onViewVendorProfile?: (vendorId: string) => void;
  onChatVendor?: (vendorId: string) => void;
}

interface VendorResponse {
  id: string;
  requestId: string;
  vendorId: string;
  vendorName: string;
  service: string;
  quote: string;
  rating: number;
  message: string;
  respondedAt: string;
  status: 'pending' | 'accepted';
}

type FilterOption = 'All' | 'Pending' | 'Accepted';


export default function ConsumerResponsesScreen({ onTabPress, onAcceptResponse, onViewVendorProfile, onChatVendor }: Props) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [miniSheetVendor, setMiniSheetVendor] = useState<{ id: string; name: string; rating: number; service: string } | null>(null);

  const requests = useConsumerRequestsStore(s => s.requests);
  const ALL_RESPONSES: VendorResponse[] = requests.flatMap((r) =>
    r.responses
      .filter((resp) => resp.status !== 'declined')
      .map((resp) => ({
        id: resp.id,
        requestId: r.id,
        vendorId: resp.vendorId,
        vendorName: resp.vendorName,
        service: r.serviceName,
        quote: resp.quote,
        rating: resp.rating,
        message: resp.message,
        respondedAt: resp.respondedAt,
        status: resp.status === 'accepted' ? 'accepted' as const : 'pending' as const,
      }))
  );

  const filtered = ALL_RESPONSES.filter((r) => {
    if (filter === 'All') return true;
    if (filter === 'Pending') return r.status === 'pending';
    return r.status === 'accepted';
  });

  const renderCard = ({ item }: { item: VendorResponse }) => (
    <View style={styles.card}>
      {/* Card top row: vendor name + rating */}
      <View style={styles.cardTopRow}>
        <TouchableOpacity
          style={styles.cardTopLeft}
          onPress={() => setMiniSheetVendor({ id: item.vendorId, name: item.vendorName, rating: item.rating, service: item.service })}
          activeOpacity={0.75}
        >
          <Text style={styles.vendorName} numberOfLines={1}>
            {item.vendorName}
          </Text>
          <Text style={styles.rating}>★ {item.rating.toFixed(1)} · tap to view profile</Text>
        </TouchableOpacity>
        {/* Accepted badge */}
        {item.status === 'accepted' && (
          <View style={styles.acceptedBadge}>
            <Text style={styles.acceptedBadgeText}>Accepted</Text>
          </View>
        )}
      </View>

      {/* Service chip */}
      <View style={styles.serviceChip}>
        <Text style={styles.serviceChipText}>{item.service}</Text>
      </View>

      {/* Quote amount */}
      <Text style={styles.quoteAmount}>{item.quote}</Text>

      {/* Message */}
      <Text style={styles.message} numberOfLines={2}>
        {item.message}
      </Text>

      {/* Footer: time + action buttons */}
      <View style={styles.cardFooter}>
        <Text style={styles.respondedAt}>{item.respondedAt}</Text>
        {item.status === 'pending' && (
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.declineBtn}
              onPress={() => Alert.alert('Decline', 'Decline this quote?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Decline', style: 'destructive', onPress: () => {} },
              ])}
              activeOpacity={0.7}
            >
              <Text style={styles.declineBtnText}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.acceptBtn}
              onPress={() => onAcceptResponse?.(item.requestId, item.id, item.vendorName, item.service, item.quote)}
              activeOpacity={0.85}
            >
              <Text style={styles.acceptBtnText}>Accept</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  const ListEmpty = () => (
    <View style={styles.emptyState}>
      <ChatIcon width={48} height={48} color={colors.gray300} />
      <Text style={styles.emptyTitle}>No responses yet</Text>
      <Text style={styles.emptySubtitle}>
        Once vendors respond to your requests, their quotes will appear here.
      </Text>
    </View>
  );

  const FILTER_OPTIONS: FilterOption[] = ['All', 'Pending', 'Accepted'];

  return (
    <View style={styles.screen}>
      <VendorMiniProfileSheet
        visible={miniSheetVendor !== null}
        onClose={() => setMiniSheetVendor(null)}
        vendorName={miniSheetVendor?.name ?? ''}
        rating={miniSheetVendor?.rating ?? 0}
        service={miniSheetVendor?.service ?? ''}
        onViewFullProfile={() => onViewVendorProfile?.(miniSheetVendor?.id ?? '')}
        onChat={() => onChatVendor?.(miniSheetVendor?.id ?? '')}
      />

      <SafeAreaView edges={['top']} style={styles.safeTop} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Responses</Text>
      </View>

      {/* Filter chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {FILTER_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.filterChip, filter === opt && styles.filterChipActive]}
            onPress={() => setFilter(opt)}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.filterChipText, filter === opt && styles.filterChipTextActive]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={
          filtered.length === 0 ? styles.emptyContainer : styles.listContent
        }
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <NavBar activeTab="Responses" onTabPress={onTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.gray50,
  } as ViewStyle,

  safeTop: {
    backgroundColor: colors.white,
  } as ViewStyle,

  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
  } as ViewStyle,

  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  filterScroll: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
    maxHeight: 52,
  } as ViewStyle,

  filterContent: {
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[10],
    gap: spacing[8],
  } as ViewStyle,

  filterChip: {
    height: 32,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray100,
    paddingHorizontal: spacing[14],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  } as ViewStyle,

  filterChipActive: {
    backgroundColor: colors.green500,
    borderColor: colors.green500,
  } as ViewStyle,

  filterChipText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,

  filterChipTextActive: {
    color: colors.white,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  listContent: {
    padding: spacing[16],
  } as ViewStyle,

  card: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing[16],
    gap: spacing[10],
    borderWidth: 1,
    borderColor: colors.gray100,
  } as ViewStyle,

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing[8],
  } as ViewStyle,

  cardTopLeft: {
    flex: 1,
    gap: spacing[4],
  } as ViewStyle,

  vendorName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  rating: {
    fontSize: typography.sizes.sm,
    color: '#f59e0b',
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  acceptedBadge: {
    backgroundColor: '#dff4a6',
    borderRadius: radii.sm,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
    flexShrink: 0,
  } as ViewStyle,

  acceptedBadgeText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  serviceChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  quoteAmount: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green500,
  } as TextStyle,

  message: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing[4],
  } as ViewStyle,

  respondedAt: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

  actionButtons: {
    flexDirection: 'row',
    gap: spacing[8],
  } as ViewStyle,

  declineBtn: {
    height: 36,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray200,
    paddingHorizontal: spacing[14],
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  declineBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  acceptBtn: {
    height: 36,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    paddingHorizontal: spacing[14],
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.green400,
  } as ViewStyle,

  acceptBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  separator: {
    height: spacing[12],
  } as ViewStyle,

  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[32],
  } as ViewStyle,

  emptyState: {
    alignItems: 'center',
    gap: spacing[12],
  } as ViewStyle,

  emptyEmoji: {
    fontSize: 48,
  } as TextStyle,

  emptyTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  emptySubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,
});
