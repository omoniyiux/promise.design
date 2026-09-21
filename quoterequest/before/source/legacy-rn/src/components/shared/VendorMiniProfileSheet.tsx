import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import BottomSheet from '@/components/shared/BottomSheet';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';

interface Props {
  visible: boolean;
  onClose: () => void;
  vendorName: string;
  rating: number;
  service: string;
  onViewFullProfile: () => void;
  onChat: () => void;
}

// Minimal mock lookup — in production this comes from the API
const VENDOR_META: Record<string, { verified: boolean; completedJobs: number; responseTime: string; description: string }> = {
  "Chukwuemeka's Catering": {
    verified: true,
    completedJobs: 52,
    responseTime: '< 2 hrs',
    description: 'Professional catering for weddings, corporate events & private parties. Team of 12 trained staff.',
  },
  'LagosPlumb Pro': {
    verified: true,
    completedJobs: 34,
    responseTime: '< 4 hrs',
    description: 'Licensed plumber covering Lagos Mainland & Island. Pipe repairs, installations and water heaters.',
  },
  'SolarTech Nigeria': {
    verified: true,
    completedJobs: 28,
    responseTime: '< 3 hrs',
    description: 'Renewable energy specialists. Supply and installation of solar systems with 2-year warranty.',
  },
  'Mama Cooks Lagos': {
    verified: true,
    completedJobs: 19,
    responseTime: '< 6 hrs',
    description: 'Authentic Nigerian cuisine for weddings and events. Up to 300 guests. Custom menus available.',
  },
};

const DEFAULT_META = {
  verified: false,
  completedJobs: 0,
  responseTime: 'N/A',
  description: 'Service provider on Quote Request.',
};

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <View style={{ flexDirection: 'row', gap: 2, alignItems: 'center' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Text key={i} style={{ fontSize: 13, color: i < full ? '#f59e0b' : half && i === full ? '#f59e0b' : colors.gray200 }}>
          {i < full ? '★' : half && i === full ? '★' : '☆'}
        </Text>
      ))}
      <Text style={styles.ratingNum}>{rating.toFixed(1)}</Text>
    </View>
  );
}

export default function VendorMiniProfileSheet({
  visible,
  onClose,
  vendorName,
  rating,
  service,
  onViewFullProfile,
  onChat,
}: Props) {
  const meta = VENDOR_META[vendorName] ?? DEFAULT_META;
  const initials = vendorName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <BottomSheet visible={visible} onClose={onClose} snapHeight={380}>
      {/* Avatar row */}
      <View style={styles.topRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.vendorInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.vendorName} numberOfLines={1}>{vendorName}</Text>
            {meta.verified && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>✓ Verified</Text>
              </View>
            )}
          </View>
          <View style={styles.serviceChip}>
            <Text style={styles.serviceChipText}>{service}</Text>
          </View>
          <StarRating rating={rating} />
        </View>
      </View>

      {/* Quick stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{meta.completedJobs}</Text>
          <Text style={styles.statLabel}>Jobs done</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{rating.toFixed(1)}★</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{meta.responseTime}</Text>
          <Text style={styles.statLabel}>Response</Text>
        </View>
      </View>

      {/* Description */}
      <Text style={styles.description} numberOfLines={3}>{meta.description}</Text>

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => { onClose(); onChat(); }}
          activeOpacity={0.8}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <ChatIcon width={14} height={14} color={colors.white} />
            <Text style={styles.chatBtnText}>Chat</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.profileBtn}
          onPress={() => { onClose(); onViewFullProfile(); }}
          activeOpacity={0.85}
        >
          <Text style={styles.profileBtnText}>View Full Profile →</Text>
        </TouchableOpacity>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    gap: spacing[14],
    alignItems: 'flex-start',
    marginBottom: spacing[16],
  } as ViewStyle,

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  avatarText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  vendorInfo: {
    flex: 1,
    gap: spacing[6],
  } as ViewStyle,

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    flexWrap: 'wrap',
  } as ViewStyle,

  vendorName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    flexShrink: 1,
  } as TextStyle,

  verifiedBadge: {
    backgroundColor: colors.green50,
    borderRadius: radii.sm,
    paddingHorizontal: spacing[6],
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: colors.green400,
  } as ViewStyle,

  verifiedText: {
    fontSize: 10,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  serviceChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: 3,
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  ratingNum: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    marginLeft: 4,
  } as TextStyle,

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[14],
    marginBottom: spacing[14],
  } as ViewStyle,

  stat: {
    flex: 1,
    alignItems: 'center',
    gap: spacing[4],
  } as ViewStyle,

  statDivider: {
    width: 1,
    backgroundColor: colors.gray200,
    marginVertical: 4,
  } as ViewStyle,

  statValue: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  statLabel: {
    fontSize: 10,
    color: colors.gray400,
    textAlign: 'center',
  } as TextStyle,

  description: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
    marginBottom: spacing[20],
  } as TextStyle,

  actions: {
    flexDirection: 'row',
    gap: spacing[10],
  } as ViewStyle,

  chatBtn: {
    height: 44,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: colors.gray200,
    paddingHorizontal: spacing[20],
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  chatBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  profileBtn: {
    flex: 1,
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.green600,
  } as ViewStyle,

  profileBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
