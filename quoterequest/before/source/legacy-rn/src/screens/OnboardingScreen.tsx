import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@/components/primitives/Button';
import { colors, typography, spacing } from '@/tokens/tokens';
import RightRegular from '@/assets/icons/right_regular.svg';
import WorkerPhotoStrip from '@/components/shared/WorkerPhotoStrip';

const logo = require('@/assets/images/logo.png');

interface OnboardingScreenProps {
  onLogin: () => void;
  onSignUp: () => void;
  onGuest: () => void;
}

export default function OnboardingScreen({ onLogin, onSignUp, onGuest }: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      {/* Worker photo header strip — Figma 76:1302 */}
      <View style={styles.headerArea}>
        <WorkerPhotoStrip />
      </View>

      {/* Content block — Figma 28:1730: top=190, gap=20 */}
      <View style={styles.content}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
        <Text style={styles.heading}>
          Create an account to start requesting or responding to jobs
        </Text>
        <TouchableOpacity style={styles.guestRow} onPress={onGuest} activeOpacity={0.7}>
          <Text style={styles.guestText}>Continue as guest</Text>
          <RightRegular width={24} height={24} color={colors.green600} />
        </TouchableOpacity>
      </View>

      {/* Buttons — Figma 28:1725: top=655, anchored to bottom for responsiveness */}
      <View style={[styles.buttons, { bottom: Math.max(insets.bottom, 24) + 12 }]}>
        <Button label="Log In" variant="primary-orange" onPress={onLogin} />
        <Button label="Sign Up" variant="primary-green" onPress={onSignUp} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,

  headerArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 90,
    overflow: 'hidden',
    backgroundColor: colors.white,
  } as ViewStyle,

  // Figma 28:1730 — top=190, centered, gap=20
  content: {
    position: 'absolute',
    top: 190,
    left: 16,
    right: 16,
    gap: spacing[20],
  } as ViewStyle,

  logo: { width: 48, height: 64 },

  heading: {
    fontSize: typography.sizes['3xl'],
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    lineHeight: typography.sizes['3xl'] * typography.lineHeights.loose,
    color: colors.black,
    letterSpacing: typography.tracking.tight,
  } as TextStyle,

  guestRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[8] } as ViewStyle,

  guestText: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    lineHeight: typography.sizes.xl * typography.lineHeights.loose,
    color: colors.green600,
  } as TextStyle,

  // Figma 28:1725 — gap=16, anchored to bottom
  buttons: {
    position: 'absolute',
    left: 16,
    right: 16,
    gap: spacing[16],
  } as ViewStyle,
});
