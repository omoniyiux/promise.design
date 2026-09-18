// FILE: src/screens/consumer/SearchVendorsScreen.tsx
import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import SearchIcon from '@/assets/icons/search.svg';
import LocationIcon from '@/assets/icons/location_fill.svg';
import LightningIcon from '@/assets/icons/lightning.svg';
import BottomSheet from '@/components/shared/BottomSheet';

interface SearchVendorsProps {
  onBack: () => void;
  onSelectVendor: (vendorId: string) => void;
}

interface VendorResult {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  location: string;
  verified: boolean;
  startingPrice: string;
  responseTime: string;
  available: boolean;
}

const ALL_VENDORS: VendorResult[] = [
  {
    id: 'v1',
    name: "Chukwuemeka's Catering",
    category: 'Catering',
    rating: 4.8,
    reviewCount: 47,
    location: 'Lekki, Lagos',
    verified: true,
    startingPrice: '₦80,000',
    responseTime: '<2h',
    available: true,
  },
  {
    id: 'v2',
    name: 'LagosPlumb Pro',
    category: 'Plumbing',
    rating: 4.5,
    reviewCount: 31,
    location: 'Ikeja, Lagos',
    verified: true,
    startingPrice: '₦15,000',
    responseTime: '<4h',
    available: true,
  },
  {
    id: 'v3',
    name: 'SolarTech Nigeria',
    category: 'Solar Energy',
    rating: 4.9,
    reviewCount: 63,
    location: 'Abuja FCT',
    verified: true,
    startingPrice: '₦300,000',
    responseTime: '<6h',
    available: false,
  },
  {
    id: 'v4',
    name: 'Mama Cooks Lagos',
    category: 'Catering',
    rating: 4.5,
    reviewCount: 22,
    location: 'Surulere, Lagos',
    verified: true,
    startingPrice: '₦60,000',
    responseTime: '<3h',
    available: true,
  },
  {
    id: 'v5',
    name: 'FashionByAmaka',
    category: 'Fashion & Beauty',
    rating: 4.7,
    reviewCount: 18,
    location: 'VI, Lagos',
    verified: false,
    startingPrice: '₦25,000',
    responseTime: '<24h',
    available: false,
  },
  {
    id: 'v6',
    name: 'NigeriaGenerators Ltd',
    category: 'Power Generator',
    rating: 4.3,
    reviewCount: 29,
    location: 'Oshodi, Lagos',
    verified: true,
    startingPrice: '₦50,000',
    responseTime: '<8h',
    available: true,
  },
];

type PriceRange = 'all' | 'under50k' | '50k-200k' | 'over200k';
type SortKey = 'rating' | 'price' | 'response';

const PRICE_OPTIONS: { key: PriceRange; label: string }[] = [
  { key: 'all', label: 'All prices' },
  { key: 'under50k', label: 'Under ₦50k' },
  { key: '50k-200k', label: '₦50k – ₦200k' },
  { key: 'over200k', label: '₦200k+' },
];

const CATEGORIES = ['All', 'Catering', 'Plumbing', 'Solar Energy', 'Fashion & Beauty', 'Power Generator', 'Courier', 'Events'];

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'rating', label: 'Highest rated' },
  { key: 'price', label: 'Lowest price' },
  { key: 'response', label: 'Fastest response' },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function parsePriceValue(price: string): number {
  return parseInt(price.replace(/[₦,]/g, ''), 10);
}

export default function SearchVendorsScreen({ onBack, onSelectVendor }: SearchVendorsProps) {
  const insets = useSafeAreaInsets();
  const inputRef = useRef<TextInput>(null);

  const [query, setQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortKey, setSortKey] = useState<SortKey>('rating');
  const [availableOnly, setAvailableOnly] = useState(false);

  const [priceSheetOpen, setPriceSheetOpen] = useState(false);
  const [categorySheetOpen, setCategorySheetOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);

  const priceLabel = PRICE_OPTIONS.find((o) => o.key === priceRange)?.label ?? 'Price';
  const categoryLabel = activeCategory === 'All' ? 'Category' : activeCategory;
  const sortLabel = SORT_OPTIONS.find((o) => o.key === sortKey)?.label ?? 'Sort';

  const priceActive = priceRange !== 'all';
  const categoryActive = activeCategory !== 'All';

  const filtered = useMemo(() => {
    let results = ALL_VENDORS;

    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(
        (v) => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q)
      );
    }

    if (activeCategory !== 'All') {
      results = results.filter((v) => v.category === activeCategory);
    }

    if (priceRange !== 'all') {
      results = results.filter((v) => {
        const p = parsePriceValue(v.startingPrice);
        if (priceRange === 'under50k') return p < 50000;
        if (priceRange === '50k-200k') return p >= 50000 && p <= 200000;
        if (priceRange === 'over200k') return p > 200000;
        return true;
      });
    }

    if (availableOnly) {
      results = results.filter((v) => v.available);
    }

    results = [...results].sort((a, b) => {
      if (sortKey === 'rating') return b.rating - a.rating;
      if (sortKey === 'price') return parsePriceValue(a.startingPrice) - parsePriceValue(b.startingPrice);
      const parseMin = (t: string) => {
        const n = parseInt(t.replace(/[^0-9]/g, ''), 10);
        return t.includes('h') ? n * 60 : n;
      };
      return parseMin(a.responseTime) - parseMin(b.responseTime);
    });

    return results;
  }, [query, activeCategory, priceRange, sortKey, availableOnly]);

  const renderVendorItem = ({ item }: { item: VendorResult }) => (
    <TouchableOpacity style={styles.vendorRow} onPress={() => onSelectVendor(item.id)} activeOpacity={0.8}>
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
          {item.available && <View style={styles.availableDot} />}
        </View>

        <View style={styles.categoryRow}>
          <View style={styles.categoryChip}>
            <Text style={styles.categoryChipText}>{item.category}</Text>
          </View>
          <Text style={styles.ratingText}>★ {item.rating} ({item.reviewCount})</Text>
        </View>

        <View style={styles.detailRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <LocationIcon width={12} height={12} color={colors.gray400} />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
          <Text style={styles.priceText}>From {item.startingPrice}</Text>
        </View>
      </View>

      <View style={styles.responseBadge}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <LightningIcon width={12} height={12} color={colors.orange500} />
          <Text style={styles.responseBadgeText}>{item.responseTime}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      {/* Search bar */}
      <View style={[styles.searchBarArea, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <View style={styles.searchInputWrap}>
          <SearchIcon width={16} height={16} color={colors.gray400} />
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search vendors..."
            placeholderTextColor={colors.gray400}
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
            clearButtonMode="never"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} activeOpacity={0.7} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter row */}
      <View style={styles.filterRow}>
        {/* Price Range dropdown */}
        <TouchableOpacity
          style={[styles.dropdownBtn, priceActive && styles.dropdownBtnActive]}
          onPress={() => setPriceSheetOpen(true)}
          activeOpacity={0.8}
        >
          <Text style={[styles.dropdownBtnText, priceActive && styles.dropdownBtnTextActive]} numberOfLines={1}>
            {priceLabel}
          </Text>
          <Text style={[styles.dropdownChevron, priceActive && styles.dropdownChevronActive]}>▾</Text>
        </TouchableOpacity>

        {/* Category dropdown */}
        <TouchableOpacity
          style={[styles.dropdownBtn, categoryActive && styles.dropdownBtnActive]}
          onPress={() => setCategorySheetOpen(true)}
          activeOpacity={0.8}
        >
          <Text style={[styles.dropdownBtnText, categoryActive && styles.dropdownBtnTextActive]} numberOfLines={1}>
            {categoryLabel}
          </Text>
          <Text style={[styles.dropdownChevron, categoryActive && styles.dropdownChevronActive]}>▾</Text>
        </TouchableOpacity>

        {/* Available now toggle */}
        <TouchableOpacity
          style={[styles.availableToggle, availableOnly && styles.availableToggleActive]}
          onPress={() => setAvailableOnly((v) => !v)}
          activeOpacity={0.8}
        >
          <View style={[styles.availableDotToggle, availableOnly && styles.availableDotToggleActive]} />
          <Text style={[styles.availableToggleText, availableOnly && styles.availableToggleTextActive]}>
            Available
          </Text>
        </TouchableOpacity>

        {/* Results count + sort */}
        <TouchableOpacity style={styles.sortCount} onPress={() => setSortSheetOpen(true)} activeOpacity={0.8}>
          <Text style={styles.resultsCount}>{filtered.length} ↕</Text>
        </TouchableOpacity>
      </View>

      {/* Vendor list */}
      {filtered.length === 0 ? (
        <View style={styles.emptyState}>
          <SearchIcon width={48} height={48} color={colors.gray200} />
          <Text style={styles.emptyTitle}>No vendors found</Text>
          <Text style={styles.emptySubtitle}>Try adjusting your filters or search term.</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderVendorItem}
          contentContainerStyle={[styles.listContent, { paddingBottom: Math.max(insets.bottom, 20) + 20 }]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          keyboardShouldPersistTaps="handled"
        />
      )}

      {/* Price Range sheet */}
      <BottomSheet
        visible={priceSheetOpen}
        onClose={() => setPriceSheetOpen(false)}
        title="Price Range"
        snapHeight={280}
      >
        {PRICE_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={styles.sheetOption}
            onPress={() => { setPriceRange(opt.key); setPriceSheetOpen(false); }}
            activeOpacity={0.8}
          >
            <Text style={[styles.sheetOptionText, priceRange === opt.key && styles.sheetOptionTextActive]}>
              {opt.label}
            </Text>
            {priceRange === opt.key && <Text style={styles.sheetCheckmark}>✓</Text>}
          </TouchableOpacity>
        ))}
      </BottomSheet>

      {/* Category sheet */}
      <BottomSheet
        visible={categorySheetOpen}
        onClose={() => setCategorySheetOpen(false)}
        title="Category"
        snapHeight={420}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={styles.sheetOption}
            onPress={() => { setActiveCategory(cat); setCategorySheetOpen(false); }}
            activeOpacity={0.8}
          >
            <Text style={[styles.sheetOptionText, activeCategory === cat && styles.sheetOptionTextActive]}>
              {cat}
            </Text>
            {activeCategory === cat && <Text style={styles.sheetCheckmark}>✓</Text>}
          </TouchableOpacity>
        ))}
      </BottomSheet>

      {/* Sort sheet */}
      <BottomSheet
        visible={sortSheetOpen}
        onClose={() => setSortSheetOpen(false)}
        title="Sort by"
        snapHeight={240}
      >
        {SORT_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={styles.sheetOption}
            onPress={() => { setSortKey(opt.key); setSortSheetOpen(false); }}
            activeOpacity={0.8}
          >
            <Text style={[styles.sheetOptionText, sortKey === opt.key && styles.sheetOptionTextActive]}>
              {opt.label}
            </Text>
            {sortKey === opt.key && <Text style={styles.sheetCheckmark}>✓</Text>}
          </TouchableOpacity>
        ))}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  searchBarArea: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[12],
    gap: spacing[10],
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
    flexShrink: 0,
  } as ViewStyle,

  searchInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[16],
    gap: spacing[8],
  } as ViewStyle,

  searchInput: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.black,
    padding: 0,
  } as TextStyle,

  clearIcon: {
    fontSize: typography.sizes.sm,
    color: colors.gray400,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  // Filter row
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[10],
    gap: spacing[8],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,

  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[6],
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
    maxWidth: 120,
  } as ViewStyle,

  dropdownBtnActive: {
    backgroundColor: colors.green500,
    borderColor: colors.green500,
  } as ViewStyle,

  dropdownBtnText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    flexShrink: 1,
  } as TextStyle,

  dropdownBtnTextActive: {
    color: colors.white,
  } as TextStyle,

  dropdownChevron: {
    fontSize: 10,
    color: colors.gray400,
    flexShrink: 0,
  } as TextStyle,

  dropdownChevronActive: {
    color: colors.white,
  } as TextStyle,

  availableToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[6],
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
  } as ViewStyle,

  availableToggleActive: {
    backgroundColor: colors.green50,
    borderColor: colors.green500,
  } as ViewStyle,

  availableDotToggle: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.gray200,
  } as ViewStyle,

  availableDotToggleActive: {
    backgroundColor: colors.green500,
  } as ViewStyle,

  availableToggleText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  availableToggleTextActive: {
    color: colors.green600,
  } as TextStyle,

  sortCount: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  resultsCount: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  // Vendor list
  listContent: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
  } as ViewStyle,

  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingVertical: spacing[12],
  } as ViewStyle,

  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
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

  availableDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.green500,
  } as ViewStyle,

  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  } as ViewStyle,

  categoryChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[2],
  } as ViewStyle,

  categoryChipText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  ratingText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
  } as TextStyle,

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[10],
  } as ViewStyle,

  locationText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  priceText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  responseBadge: {
    backgroundColor: colors.green50,
    borderRadius: radii.sm,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
    flexShrink: 0,
  } as ViewStyle,

  responseBadgeText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  separator: {
    height: 1,
    backgroundColor: colors.gray100,
  } as ViewStyle,

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
    gap: spacing[12],
  } as ViewStyle,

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

  // BottomSheet options
  sheetOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[14],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,

  sheetOptionText: {
    fontSize: typography.sizes.md,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  sheetOptionTextActive: {
    color: colors.black,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  sheetCheckmark: {
    fontSize: typography.sizes.md,
    color: colors.green500,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
  } as TextStyle,
});
