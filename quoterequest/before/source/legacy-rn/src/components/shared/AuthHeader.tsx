import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, dimensions, shadows } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';

const toolHardHat = require('@/assets/images/tool_hardhat.png');
const toolScrewdriver = require('@/assets/images/tool_screwdriver.png');
const toolSaw = require('@/assets/images/tool_saw.png');
const toolHammer = require('@/assets/images/tool_hammer.png');

interface AuthHeaderProps {
  onBack?: () => void;
  showBack?: boolean;
}

export default function AuthHeader({ onBack, showBack = true }: AuthHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Tool illustrations — exact positions + opacity from Figma 6:94 */}
        <Image source={toolHardHat} style={styles.toolHardHat} resizeMode="contain" />
        <Image source={toolScrewdriver} style={styles.toolScrewdriver} resizeMode="contain" />
        <Image source={toolSaw} style={styles.toolSaw} resizeMode="contain" />
        <Image source={toolHammer} style={styles.toolHammer} resizeMode="contain" />

        {showBack && (
          <TouchableOpacity
            style={styles.backBtn}
            onPress={onBack}
            activeOpacity={0.8}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <ArrowLeftLine width={20} height={20} color={colors.black} />
          </TouchableOpacity>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: dimensions.authHeaderHeight,
    overflow: 'hidden',
  } as ViewStyle,

  gradient: { flex: 1 } as ViewStyle,

  // Figma 6:94 — tools at 70% opacity, exact positions
  toolHardHat: {
    position: 'absolute',
    left: -4,
    top: 68,
    width: 104,
    height: 74,
    opacity: 0.7,
  },
  toolScrewdriver: {
    position: 'absolute',
    left: 93,
    top: 41,
    width: 42,
    height: 80,
    opacity: 0.7,
  },
  toolSaw: {
    position: 'absolute',
    left: 143,
    top: 73,
    width: 125,
    height: 52,
    opacity: 0.7,
  },
  toolHammer: {
    position: 'absolute',
    left: 278,
    top: 46,
    width: 105,
    height: 107,
    opacity: 0.7,
  },

  // Figma 6:94 — white circle button with shadow at left:13, top:68, size:40
  backBtn: {
    position: 'absolute',
    left: 13,
    top: 68,
    width: 40,
    height: 40,
    borderRadius: 24,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.backButton,
  } as ViewStyle,
});
