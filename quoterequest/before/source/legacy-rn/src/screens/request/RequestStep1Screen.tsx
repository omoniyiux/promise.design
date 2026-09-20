import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import ProgressBar from '@/components/primitives/ProgressBar';
import TextArea from '@/components/primitives/TextArea';
import RequestButton from '@/components/primitives/RequestButton';
import { colors, typography, spacing, dimensions } from '@/tokens/tokens';


interface RequestStep1ScreenProps {
  serviceName?: string;
  onBack: () => void;
  onContinue: (description: string) => void;
}

export default function RequestStep1Screen({
  serviceName = 'Agricultural Services',
  onBack,
  onContinue,
}: RequestStep1ScreenProps) {
  const [description, setDescription] = useState('');
  const hasInput = description.trim().length > 0;

  return (
    <View style={styles.screen}>
      {/* Header with nav bar */}
      <View style={styles.header}>
        <SafeAreaView edges={['top']} />
        <View style={styles.navRow}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.8}>
            <ArrowLeftLine width={20} height={20} color={colors.black} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Request</Text>
        </View>
        {/* Progress bar */}
        <View style={styles.progressRow}>
          <ProgressBar segments={['half', 'empty', 'empty', 'empty']} />
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.pageTitle}>
          {'Request for '}
          <Text style={styles.serviceName}>{serviceName}</Text>
        </Text>

        {/* Field */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>
            SHARE DETAILS ABOUT REQUEST{' '}
            <Text style={styles.required}>*</Text>
          </Text>
          <TextArea
            placeholder="Enter description "
            value={description}
            onChangeText={setDescription}
          />
          <Text style={styles.helperText}>
            This helps potential skilled workers to know more about what they are to get done
          </Text>
        </View>
      </View>

      {/* Bottom buttons */}
      <View style={styles.bottomBtns}>
        <RequestButton
          label="Continue"
          variant={hasInput ? 'primary' : 'disabled'}
          onPress={() => hasInput && onContinue(description)}
        />
        <RequestButton label="Back" variant="secondary" onPress={onBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  header: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
    paddingBottom: 13,
  } as ViewStyle,

  navRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  backBtn: {
    position: 'absolute',
    left: 16,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  backIcon: {
    width: 20,
    height: 20,
  },

  navTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    lineHeight: typography.sizes.lg * typography.lineHeights.tight,
    color: colors.black,
  } as TextStyle,

  progressRow: {
    alignItems: 'center',
    marginTop: spacing[16] - 3,
  } as ViewStyle,

  content: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: spacing[24] - 8,
    gap: spacing[24],
  } as ViewStyle,

  pageTitle: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    lineHeight: 0,
  } as TextStyle,

  serviceName: {
    color: colors.orange500,
    textDecorationLine: 'underline',
    lineHeight: typography.sizes['2xl'] * typography.lineHeights.tight,
  } as TextStyle,

  fieldBlock: {
    gap: spacing[12],
  } as ViewStyle,

  fieldLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.labelGreen,
    lineHeight: typography.sizes.sm * typography.lineHeights.tight,
  } as TextStyle,

  required: {
    color: colors.errorBorder,
  } as TextStyle,

  helperText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    color: colors.orange600,
    lineHeight: undefined, // 'normal'
  } as TextStyle,

  bottomBtns: {
    position: 'absolute',
    bottom: 27,
    left: 16,
    right: 16,
    gap: spacing[12],
  } as ViewStyle,
});
