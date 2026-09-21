import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, Modal, Animated,
  Dimensions, StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';

const { width: SW, height: SH } = Dimensions.get('window');

export interface TourStep {
  Icon: React.ComponentType<{ width: number; height: number; color: string }>;
  title: string;
  body: string;
  /** Defines a spotlight zone relative to screen. Omit for a centered full-overlay step. */
  spotlight?: { top: number; height: number };
  /** Where to place the tooltip card */
  tooltipPosition: 'top' | 'bottom' | 'center';
}

interface Props {
  visible: boolean;
  steps: TourStep[];
  onDone: () => void;
}

export default function GuidedTour({ visible, steps, onDone }: Props) {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  const current = steps[step];

  useEffect(() => {
    if (visible) {
      setStep(0);
      Animated.timing(overlayAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
      animateIn();
    } else {
      Animated.timing(overlayAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start();
    }
  }, [visible]);

  useEffect(() => {
    if (visible) animateIn();
  }, [step]);

  function animateIn() {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 280, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, speed: 18, bounciness: 8, useNativeDriver: true }),
    ]).start();
  }

  function goNext() {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      if (step < steps.length - 1) setStep(s => s + 1);
      else onDone();
    });
  }

  if (!visible || !current) return null;

  const hasSpotlight = !!current.spotlight;
  const spotTop = current.spotlight?.top ?? 0;
  const spotH = current.spotlight?.height ?? 0;

  // Tooltip card vertical position
  const isBottom = current.tooltipPosition === 'bottom';
  const isTop = current.tooltipPosition === 'top';

  return (
    <Modal transparent visible={visible} animationType="none" statusBarTranslucent onRequestClose={onDone}>
      <Animated.View style={[styles.root, { opacity: overlayAnim }]}>

        {/* Overlay segments around spotlight */}
        {hasSpotlight ? (
          <>
            {/* Above spotlight */}
            <View style={[styles.overlay, { top: 0, height: spotTop }]} />
            {/* Below spotlight */}
            <View style={[styles.overlay, { top: spotTop + spotH, bottom: 0 }]} />
            {/* Left of spotlight */}
            <View style={[styles.overlay, { top: spotTop, height: spotH, left: 0, width: 0 }]} />
            {/* Spotlight border glow */}
            <View style={[styles.spotlightBorder, { top: spotTop - 2, height: spotH + 4 }]} />
          </>
        ) : (
          <View style={[StyleSheet.absoluteFill, styles.overlay]} />
        )}

        {/* Tooltip card */}
        <Animated.View
          style={[
            styles.card,
            isBottom && { bottom: Math.max(insets.bottom, 24) + 70 },
            isTop && { top: Math.max(insets.top, 24) + 60 },
            current.tooltipPosition === 'center' && {
              top: SH * 0.35,
              alignSelf: 'center',
              width: SW - 48,
            },
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {/* Pointer arrow */}
          {isBottom && hasSpotlight && (
            <View style={styles.arrowUp} />
          )}
          {isTop && hasSpotlight && (
            <View style={styles.arrowDown} />
          )}

          {/* Content */}
          <View style={{ alignItems: 'center' }}>
            <current.Icon width={40} height={40} color={colors.green500} />
          </View>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.body}>{current.body}</Text>

          {/* Step dots */}
          <View style={styles.dotsRow}>
            {steps.map((_, i) => (
              <View key={i} style={[styles.dot, i === step && styles.dotActive]} />
            ))}
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            {step < steps.length - 1 ? (
              <>
                <TouchableOpacity onPress={onDone} activeOpacity={0.7} style={styles.skipBtn}>
                  <Text style={styles.skipText}>Skip tour</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={goNext} activeOpacity={0.85} style={styles.nextBtn}>
                  <Text style={styles.nextText}>Next →</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity onPress={onDone} activeOpacity={0.85} style={[styles.nextBtn, styles.doneBtn]}>
                <Text style={styles.nextText}>Got it!</Text>
              </TouchableOpacity>
            )}
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  } as ViewStyle,

  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.72)',
  } as ViewStyle,

  spotlightBorder: {
    position: 'absolute',
    left: 12,
    right: 12,
    borderRadius: radii.md,
    borderWidth: 2,
    borderColor: 'rgba(149,215,0,0.6)',
  } as ViewStyle,

  card: {
    position: 'absolute',
    left: 16,
    right: 16,
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing[20],
    gap: spacing[10],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 12,
  } as ViewStyle,

  arrowUp: {
    position: 'absolute',
    top: -10,
    alignSelf: 'center',
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.white,
  } as ViewStyle,

  arrowDown: {
    position: 'absolute',
    bottom: -10,
    alignSelf: 'center',
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.white,
  } as ViewStyle,

  emoji: {
    fontSize: 32,
    textAlign: 'center',
  } as TextStyle,

  title: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  body: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    textAlign: 'center',
    lineHeight: typography.sizes.sm * 1.6,
  } as TextStyle,

  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[6],
    marginTop: spacing[4],
  } as ViewStyle,

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gray200,
  } as ViewStyle,

  dotActive: {
    width: 18,
    backgroundColor: colors.green500,
    borderRadius: 3,
  } as ViewStyle,

  actions: {
    flexDirection: 'row',
    gap: spacing[10],
    marginTop: spacing[4],
  } as ViewStyle,

  skipBtn: {
    flex: 1,
    height: 44,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  skipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  nextBtn: {
    flex: 1,
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.green600,
  } as ViewStyle,

  doneBtn: {
    flex: 1,
  } as ViewStyle,

  nextText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
