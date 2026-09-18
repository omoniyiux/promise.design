// FILE: src/screens/consumer/SavedVendorsScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import LocationIcon from '@/assets/icons/location_fill.svg';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import BookmarkIcon from '@/assets/icons/bookmark_fill.svg';
import { useConsumerStore } from '@/store/useConsumerStore';
import { getVendorSummary, VendorSummary as SavedVendor } from '@/data/vendorCatalog';

interface SavedVendorsProps {
  onBack: () => void;
  onViewVendor: (vendorId: string) => void;
  onChat: (vendorId: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function SavedVendorsScreen({ onBack, onViewVendor, onChat }: SavedVendorsProps) {
  const insets = useSafeAreaInsets();
  const savedVendorIds = useConsumerStore((s) => s.savedVendorIds);
  const toggleSavedVendor = useConsumerStore((s) => s.toggleSavedVendor);
  const savedList = savedVendorIds.map(getVendorSummary);

  const handleUnsave = (vendor: SavedVendor) => {
    Alert.alert(
      'Remove from saved?',
      `Remove ${vendor.name} from your saved vendors?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => toggleSavedVendor(vendor.id),
        },
      ]
    );
  };

  const renderVendorCard = ({ item }: { item: SavedVendor }) => (
    <View style={styles.vendorCard}>
      {/* Unsave heart */}
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={() => handleUnsave(item)}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.heartIcon}>♥</Text>
      </TouchableOpacity>

      {/* Card top row: avatar + info */}
      <View style={styles.cardTopRow}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
        </View>
        <View style={styles.vendorInfoBlock}>
          <View style={styles.nameRow}>
            <Text style={styles.vendorName} numberOfLines={1}>{item.name}</Text>
            {item.verified && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>✓</Text>
              </View>
            )}
          </View>

          {/* Category chip + rating */}
          <View style={styles.chipRow}>
            <View style={styles.categoryChip}>
              <Text style={styles.categoryChipText}>{item.category}</Text>
            </View>
            <Text style={styles.ratingText}>★ {item.rating}</Text>
          </View>

          {/* Location + price */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <LocationIcon width={12} height={12} color={colors.gray400} />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
          <Text style={styles.priceText}>From {item.startingPrice}</Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.viewProfileBtn}
          onPress={() => onViewVendor(item.id)}
          activeOpacity={0.8}
        >
          <Text style={styles.viewProfileBtnText}>View profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => onChat(item.id)}
          activeOpacity={0.85}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <ChatIcon width={14} height={14} color={colors.white} />
            <Text style={styles.chatBtnText}>Chat</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Vendors</Text>
        <View style={{ width: 36 }} />
      </View>

      {savedList.length === 0 ? (
        <View style={[styles.emptyState, { paddingTop: insets.top + 72 }]}>
          <BookmarkIcon width={48} height={48} color={colors.gray300} />
          <Text style={styles.emptyTitle}>No saved vendors yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap ♡ on any vendor profile to save them here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={savedList}
          keyExtractor={(item) => item.id}
          renderItem={renderVendorCard}
          contentContainerStyle={[styles.listContent, { paddingTop: insets.top + 72 }]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: spacing[12] }} />}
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
  } as ViewStyle,

  vendorCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  heartBtn: {
    position: 'absolute',
    top: spacing[12],
    right: spacing[12],
    zIndex: 1,
  } as ViewStyle,

  heartIcon: {
    fontSize: 20,
    color: '#e40000',
  } as TextStyle,

  cardTopRow: {
    flexDirection: 'row',
    gap: spacing[12],
    paddingRight: spacing[32],
  } as ViewStyle,

  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  avatarText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  vendorInfoBlock: {
    flex: 1,
    gap: spacing[4],
  } as ViewStyle,

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[6],
  } as ViewStyle,

  vendorName: {
    flex: 1,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  verifiedBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  verifiedText: {
    fontSize: 9,
    color: colors.white,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
  } as TextStyle,

  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  } as ViewStyle,

  categoryChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
  } as ViewStyle,

  categoryChipText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  ratingText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  locationText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  priceText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  actionRow: {
    flexDirection: 'row',
    gap: spacing[10],
  } as ViewStyle,

  viewProfileBtn: {
    flex: 1,
    height: 40,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  viewProfileBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  chatBtn: {
    flex: 1,
    height: 40,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  chatBtnText: {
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
