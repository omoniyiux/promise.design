import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import SearchIcon from '@/assets/icons/search.svg';
import BriefcaseIcon from '@/assets/icons/briefcase_fill.svg';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import WorkerPhotoStrip from '@/components/shared/WorkerPhotoStrip';

interface RoleSelectorScreenProps {
  onSelectConsumer: () => void;
  onSelectVendor: () => void;
  onLogin: () => void;
  onBack?: () => void;
}

export default function RoleSelectorScreen({
  onSelectConsumer,
  onSelectVendor,
  onLogin,
  onBack,
}: RoleSelectorScreenProps) {
  const insets = useSafeAreaInsets();
  const HEADER_H = 90 + insets.top;

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['#ebffbd', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.header, { height: HEADER_H }]}
      >
        <WorkerPhotoStrip />
      </LinearGradient>

      {/* Content */}
      <View style={[styles.content, { paddingTop: HEADER_H + 16 }]}>
        <View style={styles.headingBlock}>
          <Text style={styles.title}>How will you use{'\n'}Quote Request?</Text>
          <Text style={styles.subtitle}>Choose your role to get started</Text>
        </View>

        {/* Role cards */}
        <View style={styles.cards}>

          {/* Consumer card */}
          <TouchableOpacity
            style={[styles.card, styles.cardConsumer]}
            onPress={onSelectConsumer}
            activeOpacity={0.85}
          >
            <View style={[styles.iconBox, { backgroundColor: '#fff4e5' }]}>
              <SearchIcon width={28} height={28} color={colors.orange500} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Find Services</Text>
              <Text style={styles.cardDesc}>
                Request quotes from verified Nigerian businesses and service providers
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          {/* Vendor card */}
          <TouchableOpacity
            style={[styles.card, styles.cardVendor]}
            onPress={onSelectVendor}
            activeOpacity={0.85}
          >
            <View style={[styles.iconBox, { backgroundColor: '#f0fde4' }]}>
              <BriefcaseIcon width={28} height={28} color={colors.green600} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>List My Business</Text>
              <Text style={styles.cardDesc}>
                Get discovered by customers looking for your service. Verify your business, activate a plan and receive matched quote opportunities.
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Vendor value hint */}
        <View style={styles.hintBox}>
          <Text style={styles.hintText}>
            Vendors on Quote Request receive on average{' '}
            <Text style={styles.hintBold}>12+ relevant quote requests</Text>
            {' '}per month after verification
          </Text>
        </View>
      </View>

      {/* Login link */}
      <View style={[styles.loginRow, { paddingBottom: Math.max(insets.bottom, 16) + 16 }]}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={onLogin} activeOpacity={0.7}>
          <Text style={styles.loginLink}>Log in</Text>
        </TouchableOpacity>
      </View>

      {/* Back button — rendered last so it sits above all siblings */}
      {onBack && (
        <TouchableOpacity
          style={[styles.backBtn, { top: insets.top + 24 }]}
          onPress={onBack}
          activeOpacity={0.8}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,

  header: { overflow: 'hidden', position: 'absolute', top: 0, left: 0, right: 0 } as ViewStyle,

  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  content: {
    flex: 1,
    paddingHorizontal: 16,
    gap: spacing[24],
  } as ViewStyle,

  headingBlock: { gap: spacing[8] } as ViewStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    lineHeight: typography.sizes['2xl'] * typography.lineHeights.tight,
  } as TextStyle,

  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
  } as TextStyle,

  cards: { gap: spacing[16] } as ViewStyle,

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
    gap: 14,
    borderWidth: 1.5,
  } as ViewStyle,

  cardConsumer: {
    borderColor: '#fc8102',
    backgroundColor: '#fffaf5',
  } as ViewStyle,

  cardVendor: {
    borderColor: colors.green500,
    backgroundColor: '#f8fdf0',
  } as ViewStyle,

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  iconEmoji: {
    fontSize: 26,
  } as TextStyle,

  cardText: { flex: 1, gap: 4 } as ViewStyle,

  cardTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  cardDesc: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  chevron: {
    fontSize: 24,
    color: colors.gray400,
    marginLeft: 4,
  } as TextStyle,

  hintBox: {
    backgroundColor: '#f4fbe6',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: colors.green500,
  } as ViewStyle,

  hintText: {
    fontSize: typography.sizes.xs,
    color: colors.gray600,
    lineHeight: typography.sizes.xs * 1.6,
  } as TextStyle,

  hintBold: {
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  loginText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  loginLink: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,
});
