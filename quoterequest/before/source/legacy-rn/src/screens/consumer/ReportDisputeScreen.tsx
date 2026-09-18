// FILE: src/screens/consumer/ReportDisputeScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import AttachIcon from '@/assets/icons/attach_fill.svg';

interface ReportDisputeProps {
  jobId: string;
  vendorName: string;
  serviceName: string;
  onBack: () => void;
  onSubmit: () => void;
}

const ISSUE_OPTIONS = [
  "Vendor didn't show up",
  'Work wasn\'t completed properly',
  'Charged more than agreed',
  'Unprofessional behaviour',
  'Safety concern',
  'Other',
];

const OUTCOME_OPTIONS = [
  'Full refund',
  'Partial refund',
  'Vendor to fix the work',
  'Just want to report',
];

export default function ReportDisputeScreen({
  jobId,
  vendorName,
  serviceName,
  onBack,
  onSubmit,
}: ReportDisputeProps) {
  const insets = useSafeAreaInsets();
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [selectedOutcomes, setSelectedOutcomes] = useState<string[]>([]);

  const toggleOutcome = (outcome: string) => {
    setSelectedOutcomes((prev) =>
      prev.includes(outcome) ? prev.filter((o) => o !== outcome) : [...prev, outcome]
    );
  };

  const handleSubmit = () => {
    if (!selectedIssue) {
      Alert.alert('Missing info', 'Please select what went wrong.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Missing info', 'Please describe the issue.');
      return;
    }
    Alert.alert(
      'Report Submitted',
      "We'll review and respond within 24 hours.",
      [{ text: 'OK', onPress: onSubmit }]
    );
  };

  const handleAttachPhoto = () => {
    Alert.alert('Photo Attachment', 'Photo attachment requires pod install');
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report an Issue</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 72 }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Job context */}
        <View style={styles.contextBadge}>
          <Text style={styles.contextText}>{vendorName} · {serviceName}</Text>
        </View>

        {/* What went wrong */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What went wrong?</Text>
          <View style={styles.radioList}>
            {ISSUE_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option}
                style={[styles.radioRow, selectedIssue === option && styles.radioRowSelected]}
                onPress={() => setSelectedIssue(option)}
                activeOpacity={0.8}
              >
                <View style={[styles.radioCircle, selectedIssue === option && styles.radioCircleActive]}>
                  {selectedIssue === option && <View style={styles.radioDot} />}
                </View>
                <Text style={[styles.radioLabel, selectedIssue === option && styles.radioLabelActive]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Describe the issue */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Describe the issue *</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Please provide details about what happened..."
            placeholderTextColor={colors.gray400}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
        </View>

        {/* Evidence */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Evidence</Text>
          <TouchableOpacity style={styles.attachBtn} onPress={handleAttachPhoto} activeOpacity={0.7}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <AttachIcon width={16} height={16} color={colors.gray600} />
              <Text style={styles.attachBtnText}>Attach photos</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Desired outcome */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What outcome do you want?</Text>
          <View style={styles.outcomesWrap}>
            {OUTCOME_OPTIONS.map((outcome) => {
              const isSelected = selectedOutcomes.includes(outcome);
              return (
                <TouchableOpacity
                  key={outcome}
                  style={[styles.outcomeChip, isSelected && styles.outcomeChipSelected]}
                  onPress={() => toggleOutcome(outcome)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.outcomeChipText, isSelected && styles.outcomeChipTextSelected]}>
                    {outcome}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Info box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoBoxText}>
            We review all reports within 24 hours. Your information is kept confidential.
          </Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Submit button */}
      <View style={[styles.bottomContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          activeOpacity={0.85}
        >
          <Text style={styles.submitBtnText}>Submit Report</Text>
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
    gap: spacing[24],
  } as ViewStyle,

  contextBadge: {
    backgroundColor: colors.gray50,
    borderRadius: radii.sm,
    padding: spacing[12],
    alignSelf: 'flex-start',
  } as ViewStyle,

  contextText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  section: {
    gap: spacing[12],
  } as ViewStyle,

  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  radioList: {
    gap: spacing[8],
  } as ViewStyle,

  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    padding: spacing[14],
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.gray100,
    backgroundColor: colors.white,
  } as ViewStyle,

  radioRowSelected: {
    borderColor: colors.green500,
    backgroundColor: colors.green50,
  } as ViewStyle,

  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  radioCircleActive: {
    borderColor: colors.green500,
  } as ViewStyle,

  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green500,
  } as ViewStyle,

  radioLabel: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    flex: 1,
  } as TextStyle,

  radioLabelActive: {
    color: colors.black,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  textArea: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.sm,
    padding: spacing[12],
    fontSize: typography.sizes.md,
    color: colors.black,
    minHeight: 120,
    backgroundColor: colors.white,
  } as ViewStyle,

  attachBtn: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.sm,
    borderStyle: 'dashed',
    padding: spacing[16],
    alignItems: 'center',
    backgroundColor: colors.gray50,
  } as ViewStyle,

  attachBtnText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  outcomesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  } as ViewStyle,

  outcomeChip: {
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[14],
    paddingVertical: spacing[8],
    backgroundColor: colors.white,
  } as ViewStyle,

  outcomeChipSelected: {
    backgroundColor: colors.green500,
    borderColor: colors.green500,
  } as ViewStyle,

  outcomeChipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  outcomeChipTextSelected: {
    color: colors.white,
  } as TextStyle,

  infoBox: {
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[16],
    borderLeftWidth: 3,
    borderLeftColor: colors.green500,
  } as ViewStyle,

  infoBoxText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    lineHeight: typography.sizes.sm * 1.55,
  } as TextStyle,

  bottomContainer: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  } as ViewStyle,

  submitBtn: {
    height: 48,
    borderRadius: radii.xl,
    backgroundColor: colors.error,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  submitBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
