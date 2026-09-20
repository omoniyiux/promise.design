import React from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CategoryChip from '@/components/primitives/CategoryChip';
import { colors, typography, spacing, dimensions } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';

export interface CategoryOption { label: string }

export interface CategoryScreenProps {
  title: string;
  description: string;
  heroImage: any;
  BgDecoration?: React.ComponentType<{ width?: number; height?: number }>;
  options: CategoryOption[];
  descriptionColor?: string;
  onBack: () => void;
  onOptionPress: (option: string) => void;
}

export default function CategoryScreen({
  title,
  description,
  heroImage,
  BgDecoration,
  options,
  descriptionColor = colors.gray500,
  onBack,
  onOptionPress,
}: CategoryScreenProps) {
  const insets = useSafeAreaInsets();
  // Figma 15:1229 — back arrow at left=16, top=60 from screen top (Figma uses 44pt status bar)
  // Adjust for real device: add (insets.top - 44) to all fixed positions
  const safeOffset = Math.max(insets.top - 44, 0);
  // Back arrow icon should appear at y=60 from Figma → on device: y = 60 + safeOffset
  // Button touch area is 44pt tall, icon (20pt) vertically centered → top of button = (60+safeOffset) - 12
  const backBtnTop = 60 + safeOffset - 12;
  // Content starts at y=104 in Figma → on device: y = 104 + safeOffset
  const contentScrollTop = 104 + safeOffset;

  const rows: CategoryOption[][] = [];
  for (let i = 0; i < options.length; i += 2) rows.push(options.slice(i, i + 2));

  return (
    <View style={styles.screen}>
      {/* Decorative background — Group207/208, absolute from screen top */}
      {BgDecoration && (
        <View style={styles.bgDecorationWrapper} pointerEvents="none">
          <BgDecoration width={487} height={570} />
        </View>
      )}

      {/* Scrollable content starting below back arrow */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: contentScrollTop }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.textBlock}>
          <Text style={styles.title}>{title}</Text>
          <Text style={[styles.description, { color: descriptionColor }]}>{description}</Text>
        </View>

        <View style={styles.heroContainer}>
          <Image source={heroImage} style={styles.heroImage} resizeMode="cover" />
        </View>

        <View style={styles.optionsBlock}>
          <Text style={styles.optionsTitle}>Select Option</Text>
          <View style={styles.optionsGrid}>
            {rows.map((row, rowIdx) => (
              <View key={rowIdx} style={styles.optionRow}>
                {row.map((opt) => (
                  <CategoryChip
                    key={opt.label}
                    label={opt.label}
                    onPress={() => onOptionPress(opt.label)}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: insets.bottom + 20 }} />
      </ScrollView>

      {/* Back button — absolutely on top of scroll, Figma left=16, top=60 */}
      <TouchableOpacity
        style={[styles.backBtn, { top: backBtnTop }]}
        onPress={onBack}
        activeOpacity={0.8}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
      >
        <ArrowLeftLine width={20} height={20} color={colors.black} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  // Figma: Group207/208 at left=-129, top=-122, w=487, h=570
  bgDecorationWrapper: {
    position: 'absolute',
    left: -129,
    top: -122,
    width: 487,
    height: 570,
    zIndex: 0,
  } as ViewStyle,

  scrollView: {
    flex: 1,
    zIndex: 1,
  },

  scrollContent: {
    paddingBottom: 40,
  } as ViewStyle,

  // Figma: content at left=15, w=344
  textBlock: {
    paddingHorizontal: 15,
    gap: spacing[16],
    marginBottom: spacing[24],
  } as ViewStyle,

  title: {
    fontSize: 24,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    lineHeight: 24 * typography.lineHeights.tight,
    color: colors.black,
  } as TextStyle,

  description: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  // Figma: hero h=160, radius=24, w=344
  heroContainer: {
    marginHorizontal: 15,
    height: 160,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: spacing[24],
  } as ViewStyle,

  heroImage: { width: '100%', height: '100%' },

  optionsBlock: {
    paddingHorizontal: 15,
    gap: spacing[16],
  } as ViewStyle,

  optionsTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    lineHeight: typography.sizes.lg * typography.lineHeights.relaxed,
    color: colors.black,
  } as TextStyle,

  optionsGrid: { gap: spacing[16] } as ViewStyle,

  optionRow: {
    flexDirection: 'row',
    gap: spacing[8],
    flexWrap: 'wrap',
  } as ViewStyle,

  // Figma 15:1207 — back arrow at left=16, top=60, size=20
  // Touch area is 44pt (centered around icon) — zIndex above scroll
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 44,
    height: 44,
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
});
