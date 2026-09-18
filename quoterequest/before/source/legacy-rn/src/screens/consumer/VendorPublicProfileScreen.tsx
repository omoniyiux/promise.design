// FILE: src/screens/consumer/VendorPublicProfileScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
  Dimensions,
  ViewStyle,
  TextStyle,
  ImageStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import LocationIcon from '@/assets/icons/location_fill.svg';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import LightningIcon from '@/assets/icons/lightning.svg';

const PHOTO_SIZE = 130;

interface VendorPublicProfileProps {
  vendorId: string;
  onBack: () => void;
  onChat: (vendorId: string) => void;
  onSave: (vendorId: string) => void;
  onRequestQuote?: (vendorId: string, category: string) => void;
}

interface WorkPhoto {
  id: string;
  label: string;
  source: ReturnType<typeof require>;
}

const MOCK_VENDORS: Record<string, {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  responseTime: string;
  location: string;
  description: string;
  tags: string[];
  serviceAreas: string[];
  website: string | null;
  verified: boolean;
  memberSince: string;
  startingPrice: string;
  workPhotos: WorkPhoto[];
  reviews: { id: string; customerName: string; rating: number; comment: string; date: string; jobType: string }[];
}> = {
  v1: {
    id: 'v1',
    name: "Chukwuemeka's Catering",
    category: 'Catering',
    rating: 4.8,
    reviewCount: 47,
    completedJobs: 52,
    responseTime: '< 2 hours',
    location: 'Lekki, Lagos',
    verified: true,
    description:
      'Professional catering service with over 8 years experience. Specialising in Nigerian cuisine for weddings, corporate events and private parties. Team of 12 trained staff.',
    tags: ['Weddings', 'Corporate', 'Nigerian Cuisine', 'Live Cooking', 'Buffet'],
    serviceAreas: ['Lagos Island', 'Lekki', 'Victoria Island', 'Ikoyi', 'Ajah'],
    website: 'https://chukscatering.com',
    memberSince: '2022',
    startingPrice: '₦80,000',
    workPhotos: [
      { id: 'p1', label: 'Wedding catering',  source: require('@/assets/images/proj_caterer.png') },
      { id: 'p2', label: 'Event setup',        source: require('@/assets/images/cat_caterer.png') },
      { id: 'p3', label: 'Private party',      source: require('@/assets/images/proj_event_planner.png') },
      { id: 'p4', label: 'Corporate dinner',   source: require('@/assets/images/proj_caterer.png') },
      { id: 'p5', label: 'Buffet service',     source: require('@/assets/images/cat_caterer.png') },
    ],
    reviews: [
      {
        id: 'r1',
        customerName: 'Adaeze O.',
        rating: 5,
        comment: 'Absolutely amazing! The food was delicious and the team was professional throughout.',
        date: 'Dec 2024',
        jobType: 'Wedding',
      },
      {
        id: 'r2',
        customerName: 'Tunde B.',
        rating: 5,
        comment: 'Great service for our company dinner. Everyone loved the food.',
        date: 'Nov 2024',
        jobType: 'Corporate Event',
      },
      {
        id: 'r3',
        customerName: 'Chioma A.',
        rating: 4,
        comment: 'Good food, slightly late setup but overall excellent.',
        date: 'Oct 2024',
        jobType: 'Birthday Party',
      },
    ],
  },
  v2: {
    id: 'v2',
    name: 'LagosPlumb Pro',
    category: 'Plumbing',
    rating: 4.5,
    reviewCount: 31,
    completedJobs: 38,
    responseTime: '< 4 hours',
    location: 'Ikeja, Lagos',
    verified: true,
    description:
      'Licensed plumber with 10+ years in residential and commercial plumbing. Quick response, fair pricing, all materials supplied.',
    tags: ['Pipe Repair', 'Water Heater', 'Bathroom Fitting', 'Emergency'],
    serviceAreas: ['Ikeja', 'Agege', 'Oshodi', 'Maryland', 'Ketu'],
    website: null,
    memberSince: '2023',
    startingPrice: '₦15,000',
    workPhotos: [
      { id: 'p1', label: 'Pipe repair',      source: require('@/assets/images/proj_plumbing.png') },
      { id: 'p2', label: 'Tools & equipment', source: require('@/assets/images/tool_hammer.png') },
      { id: 'p3', label: 'Precision work',   source: require('@/assets/images/tool_screwdriver.png') },
      { id: 'p4', label: 'On-site safety',   source: require('@/assets/images/tool_hardhat.png') },
    ],
    reviews: [
      {
        id: 'r4',
        customerName: 'Emeka D.',
        rating: 5,
        comment: 'Fixed my burst pipe within 2 hours. Fair price.',
        date: 'Jan 2025',
        jobType: 'Emergency Repair',
      },
    ],
  },
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function StarRow({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Text key={s} style={{ fontSize: size, color: s <= Math.round(rating) ? '#f5a623' : colors.gray200 }}>
          ★
        </Text>
      ))}
    </View>
  );
}

export default function VendorPublicProfileScreen({
  vendorId,
  onBack,
  onChat,
  onSave,
  onRequestQuote,
}: VendorPublicProfileProps) {
  const insets = useSafeAreaInsets();
  const vendor = MOCK_VENDORS[vendorId] ?? MOCK_VENDORS['v1'];
  const [saved, setSaved] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const handleSave = () => {
    setSaved((v) => !v);
    onSave(vendorId);
  };

  return (
    <View style={styles.screen}>
      {/* Header bar */}
      <View style={[styles.headerBar, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vendor Profile</Text>
        <TouchableOpacity
          style={styles.overflowBtn}
          onPress={() => Alert.alert('Options', 'Report vendor')}
          activeOpacity={0.8}
        >
          <Text style={styles.overflowText}>•••</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 64 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero section */}
        <View style={styles.heroSection}>
          {/* Avatar */}
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{getInitials(vendor.name)}</Text>
          </View>

          {/* Verified badge */}
          {vendor.verified && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ Verified</Text>
            </View>
          )}

          <Text style={styles.vendorName}>{vendor.name}</Text>

          {/* Category chip */}
          <View style={styles.categoryChip}>
            <Text style={styles.categoryChipText}>{vendor.category}</Text>
          </View>

          {/* Rating row */}
          <View style={styles.ratingRow}>
            <Text style={styles.ratingText}>
              ★ {vendor.rating} ({vendor.reviewCount} reviews) · {vendor.completedJobs} jobs done
            </Text>
          </View>

          {/* Location */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <LocationIcon width={13} height={13} color={colors.gray400} />
            <Text style={styles.locationText}>{vendor.location}</Text>
          </View>

          {/* Starting price */}
          <Text style={styles.priceText}>Starting from {vendor.startingPrice}</Text>

          {/* Response time */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <LightningIcon width={13} height={13} color={colors.orange500} />
            <Text style={styles.responseTimeText}>Usually replies in {vendor.responseTime}</Text>
          </View>

          {/* Action buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.actionBtnGreen]}
              onPress={() => onChat(vendorId)}
              activeOpacity={0.85}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <ChatIcon width={14} height={14} color={colors.white} />
                <Text style={styles.actionBtnGreenText}>Chat</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.actionBtnBorder]}
              onPress={handleSave}
              activeOpacity={0.85}
            >
              <Text style={styles.actionBtnBorderText}>{saved ? '♥ Saved' : '♡ Save'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{vendor.completedJobs}</Text>
            <Text style={styles.statLabel}>Jobs Done</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{vendor.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{vendor.responseTime}</Text>
            <Text style={styles.statLabel}>Response</Text>
          </View>
        </View>

        {/* Work Photos */}
        {vendor.workPhotos.length > 0 && (
          <View style={styles.photoSection}>
            <Text style={styles.cardTitle}>Work Photos</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.photoScroll}
            >
              {vendor.workPhotos.map((photo, idx) => (
                <TouchableOpacity
                  key={photo.id}
                  style={styles.photoTile}
                  activeOpacity={0.85}
                  onPress={() => setViewerIndex(idx)}
                >
                  <Image source={photo.source} style={styles.photoImg} resizeMode="cover" />
                  <View style={styles.photoLabelOverlay}>
                    <Text style={styles.photoLabel} numberOfLines={1}>{photo.label}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* About card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.cardBodyText}>{vendor.description}</Text>
        </View>

        {/* Services & Tags card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Services & Tags</Text>
          <View style={styles.chipWrap}>
            {vendor.tags.map((tag) => (
              <View key={tag} style={styles.tagChip}>
                <Text style={styles.tagChipText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Service Areas card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Service Areas</Text>
          <View style={styles.chipWrap}>
            {vendor.serviceAreas.map((area) => (
              <View key={area} style={styles.areaChip}>
                <Text style={styles.areaChipText}>{area}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Website card */}
        {vendor.website ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Website</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.websiteLink}>{vendor.website}</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Reviews section */}
        <View style={styles.reviewsSection}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.cardTitle}>Reviews</Text>
            <StarRow rating={vendor.rating} size={16} />
            <Text style={styles.reviewsSubtitle}>
              {vendor.rating} out of 5 · {vendor.reviewCount} reviews
            </Text>
          </View>

          {vendor.reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <View style={styles.reviewAvatar}>
                  <Text style={styles.reviewAvatarText}>{review.customerName[0]}</Text>
                </View>
                <View style={styles.reviewMeta}>
                  <Text style={styles.reviewName}>{review.customerName}</Text>
                  <StarRow rating={review.rating} size={12} />
                </View>
                <View style={styles.jobTypeChip}>
                  <Text style={styles.jobTypeText}>{review.jobType}</Text>
                </View>
                <Text style={styles.reviewDate}>{review.date}</Text>
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>

        {/* Member since footer */}
        <View style={styles.memberFooter}>
          <Text style={styles.memberText}>Member since {vendor.memberSince}</Text>
        </View>

        <View style={{ height: Math.max(insets.bottom, 20) + 90 }} />
      </ScrollView>

      {/* Sticky Request Quote footer */}
      <View style={[styles.requestFooter, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        <TouchableOpacity
          style={styles.requestQuoteBtn}
          onPress={() => onRequestQuote ? onRequestQuote(vendorId, vendor.category) : onChat(vendorId)}
          activeOpacity={0.85}
        >
          <Text style={styles.requestQuoteBtnText}>Request a Quote</Text>
        </TouchableOpacity>
      </View>

      {/* Full-screen photo viewer */}
      <Modal
        visible={viewerIndex !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setViewerIndex(null)}
      >
        <View style={styles.viewerBackdrop}>
          <TouchableOpacity
            style={[styles.viewerCloseBtn, { top: insets.top + 12 }]}
            onPress={() => setViewerIndex(null)}
            activeOpacity={0.8}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Text style={styles.viewerCloseText}>✕</Text>
          </TouchableOpacity>

          {viewerIndex !== null && (
            <>
              <Image
                source={vendor.workPhotos[viewerIndex].source}
                style={styles.viewerImage}
                resizeMode="contain"
              />
              <View style={styles.viewerFooter}>
                <Text style={styles.viewerLabel}>{vendor.workPhotos[viewerIndex].label}</Text>
                <Text style={styles.viewerCount}>{viewerIndex + 1} / {vendor.workPhotos.length}</Text>
              </View>
              <View style={styles.viewerNavRow}>
                <TouchableOpacity
                  style={[styles.viewerNavBtn, viewerIndex === 0 && styles.viewerNavBtnDisabled]}
                  onPress={() => setViewerIndex((i) => Math.max(0, (i ?? 0) - 1))}
                  disabled={viewerIndex === 0}
                  activeOpacity={0.7}
                >
                  <Text style={styles.viewerNavText}>‹ Prev</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.viewerNavBtn, viewerIndex === vendor.workPhotos.length - 1 && styles.viewerNavBtnDisabled]}
                  onPress={() => setViewerIndex((i) => Math.min(vendor.workPhotos.length - 1, (i ?? 0) + 1))}
                  disabled={viewerIndex === vendor.workPhotos.length - 1}
                  activeOpacity={0.7}
                >
                  <Text style={styles.viewerNavText}>Next ›</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  headerBar: {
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

  overflowBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  overflowText: {
    fontSize: typography.sizes.md,
    color: colors.gray600,
    letterSpacing: 2,
  } as TextStyle,

  scrollView: {
    flex: 1,
  } as ViewStyle,

  scrollContent: {
    paddingBottom: spacing[20],
  } as ViewStyle,

  heroSection: {
    backgroundColor: colors.gray50,
    alignItems: 'center',
    paddingVertical: spacing[24],
    paddingHorizontal: spacing[16],
    gap: spacing[8],
  } as ViewStyle,

  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  avatarText: {
    fontSize: 28,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  verifiedBadge: {
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
  } as ViewStyle,

  verifiedText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  vendorName: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  categoryChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
  } as ViewStyle,

  categoryChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ratingText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  locationText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  priceText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  responseTimeText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  actionRow: {
    flexDirection: 'row',
    gap: spacing[12],
    marginTop: spacing[4],
    width: '100%',
  } as ViewStyle,

  actionBtn: {
    flex: 1,
    height: 44,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  actionBtnGreen: {
    backgroundColor: colors.green500,
  } as ViewStyle,

  actionBtnGreenText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  actionBtnBorder: {
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
  } as ViewStyle,

  actionBtnBorderText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray600,
  } as TextStyle,

  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    marginHorizontal: spacing[16],
    marginTop: spacing[16],
    padding: spacing[16],
  } as ViewStyle,

  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing[4],
  } as ViewStyle,

  statNumber: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  statLabel: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  statDivider: {
    width: 1,
    backgroundColor: colors.gray200,
  } as ViewStyle,

  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray100,
    borderRadius: radii.md,
    marginHorizontal: spacing[16],
    marginTop: spacing[16],
    padding: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  cardTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  cardBodyText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * 1.6,
  } as TextStyle,

  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  } as ViewStyle,

  tagChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[6],
  } as ViewStyle,

  tagChipText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  areaChip: {
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[6],
    borderWidth: 1,
    borderColor: colors.gray100,
  } as ViewStyle,

  areaChipText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  websiteLink: {
    fontSize: typography.sizes.sm,
    color: colors.green600,
    textDecorationLine: 'underline',
  } as TextStyle,

  reviewsSection: {
    marginHorizontal: spacing[16],
    marginTop: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  reviewsHeader: {
    gap: spacing[6],
  } as ViewStyle,

  reviewsSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  reviewCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray100,
    borderRadius: radii.md,
    padding: spacing[16],
    gap: spacing[10],
  } as ViewStyle,

  reviewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    flexWrap: 'wrap',
  } as ViewStyle,

  reviewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  reviewAvatarText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  reviewMeta: {
    flex: 1,
    gap: 2,
  } as ViewStyle,

  reviewName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  jobTypeChip: {
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
  } as ViewStyle,

  jobTypeText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  reviewDate: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

  reviewComment: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * 1.55,
  } as TextStyle,

  photoSection: {
    marginHorizontal: spacing[16],
    marginTop: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  photoScroll: {
    gap: spacing[10],
  } as ViewStyle,

  photoTile: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: radii.md,
    overflow: 'hidden',
    backgroundColor: colors.gray100,
  } as ViewStyle,

  photoImg: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
  } as ImageStyle,

  photoLabelOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[4],
  } as ViewStyle,

  photoLabel: {
    fontSize: 10,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  memberFooter: {
    alignItems: 'center',
    marginTop: spacing[24],
  } as ViewStyle,

  memberText: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

  requestFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  } as ViewStyle,

  requestQuoteBtn: {
    height: 52,
    backgroundColor: colors.orange500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  requestQuoteBtnText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  viewerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  viewerCloseBtn: {
    position: 'absolute',
    right: spacing[16],
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  } as ViewStyle,

  viewerCloseText: {
    fontSize: typography.sizes.lg,
    color: colors.white,
  } as TextStyle,

  viewerImage: {
    width: Dimensions.get('window').width,
    height: '70%',
  } as ImageStyle,

  viewerFooter: {
    position: 'absolute',
    bottom: 90,
    alignItems: 'center',
    gap: spacing[4],
  } as ViewStyle,

  viewerLabel: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  viewerCount: {
    fontSize: typography.sizes.xs,
    color: 'rgba(255,255,255,0.6)',
  } as TextStyle,

  viewerNavRow: {
    position: 'absolute',
    bottom: spacing[32],
    flexDirection: 'row',
    gap: spacing[12],
  } as ViewStyle,

  viewerNavBtn: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: radii.xl,
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[8],
  } as ViewStyle,

  viewerNavBtnDisabled: {
    opacity: 0.3,
  } as ViewStyle,

  viewerNavText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
