// FILE: src/screens/shared/SuccessScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';

interface Props {
  icon?: string;
  Icon?: React.ComponentType<{ width: number; height: number; color: string }>;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onCta: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

export default function SuccessScreen({
  icon = '✓',
  Icon,
  title,
  subtitle,
  ctaLabel,
  onCta,
  secondaryLabel,
  onSecondary,
}: Props) {
  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      {/* Centered content */}
      <View style={styles.content}>
        {/* Icon circle */}
        <View style={styles.iconCircle}>
          {Icon
            ? <Icon width={36} height={36} color={colors.green600} />
            : <Text style={styles.iconText}>{icon}</Text>
          }
        </View>

        {/* Title */}
        <Text style={styles.title}>{title}</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      {/* Bottom buttons */}
      <SafeAreaView edges={['bottom']} style={styles.bottomSafe}>
        <View style={styles.bottomButtons}>
          <TouchableOpacity style={styles.ctaBtn} onPress={onCta} activeOpacity={0.85}>
            <Text style={styles.ctaBtnText}>{ctaLabel}</Text>
          </TouchableOpacity>

          {secondaryLabel && onSecondary && (
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={onSecondary}
              activeOpacity={0.7}
            >
              <Text style={styles.secondaryBtnText}>{secondaryLabel}</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  safeTop: {
    backgroundColor: colors.white,
  } as ViewStyle,

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
    gap: spacing[20],
  } as ViewStyle,

  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  iconText: {
    fontSize: 32,
    color: colors.white,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    lineHeight: 40,
    textAlign: 'center',
  } as TextStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  subtitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.lg * typography.lineHeights.loose,
  } as TextStyle,

  bottomSafe: {
    backgroundColor: colors.white,
  } as ViewStyle,

  bottomButtons: {
    paddingHorizontal: spacing[24],
    paddingTop: spacing[16],
    paddingBottom: spacing[16],
    gap: spacing[12],
    borderTopWidth: 1,
    borderTopColor: colors.gray50,
  } as ViewStyle,

  ctaBtn: {
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.green400,
  } as ViewStyle,

  ctaBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: spacing[8],
  } as ViewStyle,

  secondaryBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,
});
