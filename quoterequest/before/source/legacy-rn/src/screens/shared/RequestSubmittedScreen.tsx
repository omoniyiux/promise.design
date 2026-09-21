// FILE: src/screens/shared/RequestSubmittedScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';

interface Props {
  serviceName: string;
  onDone: () => void;
  onViewQuotes: () => void;
}

export default function RequestSubmittedScreen({ serviceName, onDone, onViewQuotes }: Props) {
  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success circle */}
        <View style={styles.iconCircle}>
          <Text style={styles.checkmark}>✓</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>Request Submitted!</Text>

        {/* Service name */}
        <Text style={styles.serviceName}>{serviceName}</Text>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Info box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoHeading}>What happens next?</Text>

          <View style={styles.stepsList}>
            {[
              'Vendors in your area are notified',
              'Vendors review and send you quotes',
              'Compare quotes and choose the best one',
            ].map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepNumberBox}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom buttons */}
      <SafeAreaView edges={['bottom']} style={styles.bottomSafe}>
        <View style={styles.bottomButtons}>
          <TouchableOpacity style={styles.primaryBtn} onPress={onViewQuotes} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>View My Requests</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.textLink} onPress={onDone} activeOpacity={0.7}>
            <Text style={styles.textLinkText}>Back to Home</Text>
          </TouchableOpacity>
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

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing[24],
    paddingTop: 60,
    paddingBottom: 32,
  } as ViewStyle,

  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  checkmark: {
    fontSize: 32,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
    lineHeight: 40,
  } as TextStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    marginTop: spacing[24],
    textAlign: 'center',
  } as TextStyle,

  serviceName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.orange500,
    marginTop: spacing[8],
    textAlign: 'center',
  } as TextStyle,

  spacer: {
    height: spacing[32],
  } as ViewStyle,

  infoBox: {
    width: '100%',
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[20],
    gap: spacing[16],
  } as ViewStyle,

  infoHeading: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  stepsList: {
    gap: spacing[14],
  } as ViewStyle,

  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[12],
  } as ViewStyle,

  stepNumberBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  } as ViewStyle,

  stepNumber: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  stepText: {
    flex: 1,
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  bottomSafe: {
    backgroundColor: colors.white,
  } as ViewStyle,

  bottomButtons: {
    paddingHorizontal: spacing[24],
    paddingTop: spacing[16],
    paddingBottom: spacing[16],
    gap: spacing[12],
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray50,
  } as ViewStyle,

  primaryBtn: {
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.green400,
  } as ViewStyle,

  primaryBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  textLink: {
    alignItems: 'center',
    paddingVertical: spacing[8],
  } as ViewStyle,

  textLinkText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,
});
