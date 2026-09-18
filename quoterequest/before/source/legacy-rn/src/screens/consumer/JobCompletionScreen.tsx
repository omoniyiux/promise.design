// FILE: src/screens/consumer/JobCompletionScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import FlagIcon from '@/assets/icons/flag_fill.svg';
import CheckCircleIcon from '@/assets/icons/check_circle_fill.svg';
import AlertIcon from '@/assets/icons/alert_fill.svg';

interface JobCompletionProps {
  jobId: string;
  vendorName: string;
  serviceName: string;
  onBack: () => void;
  onConfirmComplete: (jobId: string) => void;
  onRaiseIssue: (jobId: string) => void;
}

type Selection = 'done' | 'issue' | null;

export default function JobCompletionScreen({
  jobId,
  vendorName,
  serviceName,
  onBack,
  onConfirmComplete,
  onRaiseIssue,
}: JobCompletionProps) {
  const insets = useSafeAreaInsets();
  const [selection, setSelection] = useState<Selection>(null);
  const [notes, setNotes] = useState('');
  const [issueDesc, setIssueDesc] = useState('');

  const handleConfirm = () => {
    if (!selection) return;
    if (selection === 'done') {
      onConfirmComplete(jobId);
    } else {
      onRaiseIssue(jobId);
    }
  };

  const isDisabled = selection === null || (selection === 'issue' && !issueDesc.trim());

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm Job Complete</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 72 }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Illustration area */}
        <View style={styles.illustrationCard}>
          <FlagIcon width={48} height={48} color={colors.green500} />
          <Text style={styles.illustrationTitle}>Was the job completed?</Text>
          <Text style={styles.illustrationSubtitle}>
            {vendorName} · {serviceName}
          </Text>
        </View>

        {/* Option cards */}
        <View style={styles.optionsContainer}>
          {/* Done option */}
          <TouchableOpacity
            style={[styles.optionCard, selection === 'done' && styles.optionCardDone]}
            onPress={() => setSelection('done')}
            activeOpacity={0.8}
          >
            <View style={styles.optionRow}>
              <View style={[styles.optionRadio, selection === 'done' && styles.optionRadioActive]}>
                {selection === 'done' && <View style={styles.optionRadioDot} />}
              </View>
              <View style={styles.optionTextBlock}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <CheckCircleIcon width={16} height={16} color={colors.green500} />
                  <Text style={styles.optionTitle}>Yes, job is done</Text>
                </View>
                <Text style={styles.optionSubtitle}>
                  The vendor completed the work to my satisfaction
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Done notes */}
          {selection === 'done' && (
            <View style={styles.conditionalField}>
              <Text style={styles.conditionalLabel}>Any notes for the vendor? (optional)</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Share any feedback with the vendor..."
                placeholderTextColor={colors.gray400}
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          )}

          {/* Issue option */}
          <TouchableOpacity
            style={[styles.optionCard, selection === 'issue' && styles.optionCardIssue]}
            onPress={() => setSelection('issue')}
            activeOpacity={0.8}
          >
            <View style={styles.optionRow}>
              <View style={[styles.optionRadio, selection === 'issue' && styles.optionRadioIssue]}>
                {selection === 'issue' && <View style={styles.optionRadioDotIssue} />}
              </View>
              <View style={styles.optionTextBlock}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <AlertIcon width={16} height={16} color={colors.error} />
                  <Text style={styles.optionTitle}>There's an issue</Text>
                </View>
                <Text style={styles.optionSubtitle}>
                  The work wasn't done or there's a problem
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Issue description */}
          {selection === 'issue' && (
            <View style={styles.conditionalField}>
              <Text style={styles.conditionalLabel}>Describe the issue *</Text>
              <TextInput
                style={styles.textArea}
                placeholder="What went wrong? Please describe the problem..."
                placeholderTextColor={colors.gray400}
                value={issueDesc}
                onChangeText={setIssueDesc}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          )}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Confirm button */}
      <View style={[styles.bottomContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity
          style={[styles.confirmBtn, isDisabled && styles.confirmBtnDisabled]}
          onPress={handleConfirm}
          activeOpacity={0.85}
          disabled={isDisabled}
        >
          <Text style={styles.confirmBtnText}>
            {selection === 'issue' ? 'Report Issue' : 'Confirm'}
          </Text>
        </TouchableOpacity>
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

  scrollContent: {
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[20],
    gap: spacing[20],
  } as ViewStyle,

  illustrationCard: {
    backgroundColor: colors.gray50,
    borderRadius: 24,
    padding: spacing[24],
    alignItems: 'center',
    gap: spacing[8],
  } as ViewStyle,

  illustrationEmoji: {
    fontSize: 56,
  } as TextStyle,

  illustrationTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  illustrationSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center',
  } as TextStyle,

  optionsContainer: {
    gap: spacing[12],
  } as ViewStyle,

  optionCard: {
    borderWidth: 2,
    borderColor: colors.gray100,
    borderRadius: radii.md,
    padding: spacing[16],
    backgroundColor: colors.white,
  } as ViewStyle,

  optionCardDone: {
    borderColor: colors.green500,
    backgroundColor: colors.green50,
  } as ViewStyle,

  optionCardIssue: {
    borderColor: colors.orange500,
    backgroundColor: '#fff9f0',
  } as ViewStyle,

  optionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[12],
  } as ViewStyle,

  optionRadio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    flexShrink: 0,
  } as ViewStyle,

  optionRadioActive: {
    borderColor: colors.green500,
  } as ViewStyle,

  optionRadioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.green500,
  } as ViewStyle,

  optionRadioIssue: {
    borderColor: colors.orange500,
  } as ViewStyle,

  optionRadioDotIssue: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.orange500,
  } as ViewStyle,

  optionTextBlock: {
    flex: 1,
    gap: spacing[4],
  } as ViewStyle,

  optionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  optionSubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    lineHeight: typography.sizes.sm * 1.5,
  } as TextStyle,

  conditionalField: {
    gap: spacing[8],
    paddingTop: spacing[4],
  } as ViewStyle,

  conditionalLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.labelGreen,
  } as TextStyle,

  textArea: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.sm,
    padding: spacing[12],
    fontSize: typography.sizes.md,
    color: colors.black,
    minHeight: 80,
    backgroundColor: colors.white,
  } as ViewStyle,

  bottomContainer: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  } as ViewStyle,

  confirmBtn: {
    height: 48,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  confirmBtnDisabled: {
    backgroundColor: colors.gray100,
  } as ViewStyle,

  confirmBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
