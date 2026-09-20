import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import ProgressBar from '@/components/primitives/ProgressBar';
import FormField from '@/components/primitives/FormField';
import RequestButton from '@/components/primitives/RequestButton';
import { colors, typography, spacing, dimensions, radii } from '@/tokens/tokens';


interface RequestStep3ScreenProps {
  serviceName?: string;
  onBack: () => void;
  onContinue: (budget: string) => void;
}

export default function RequestStep3Screen({
  serviceName = 'Agricultural Services',
  onBack,
  onContinue,
}: RequestStep3ScreenProps) {
  const [budget, setBudget] = useState('');

  const handleBudgetChange = (text: string) => {
    const digits = text.replace(/[^0-9]/g, '');
    if (digits === '') { setBudget(''); return; }
    const formatted = Number(digits).toLocaleString('en-NG');
    setBudget(formatted);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <SafeAreaView edges={['top']} />
        <View style={styles.navRow}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.8}>
            <ArrowLeftLine width={20} height={20} color={colors.black} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Request</Text>
        </View>
        <View style={styles.progressRow}>
          <ProgressBar segments={['full', 'full', 'half', 'empty']} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.pageTitle}>
          {'Request for '}
          <Text style={styles.serviceName}>{serviceName}</Text>
        </Text>

        <FormField label="BUDGET">
          <View style={styles.budgetRow}>
            <Text style={styles.budgetPrefix}>₦</Text>
            <TextInput
              style={styles.budgetInput}
              placeholder="0"
              placeholderTextColor={colors.gray200}
              value={budget}
              onChangeText={handleBudgetChange}
              keyboardType="numeric"
            />
          </View>
        </FormField>
      </View>

      <View style={styles.bottomBtns}>
        <RequestButton
          label="Continue"
          variant="primary"
          onPress={() => onContinue(budget)}
        />
        <RequestButton label="Back" variant="secondary" onPress={onBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,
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
  backBtn: { position: 'absolute', left: 16, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' } as ViewStyle,
  backIcon: { width: 20, height: 20 },
  navTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    lineHeight: typography.sizes.lg * typography.lineHeights.tight,
    color: colors.black,
  } as TextStyle,
  progressRow: { alignItems: 'center', marginTop: spacing[16] - 3 } as ViewStyle,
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
  } as TextStyle,
  serviceName: {
    color: colors.orange500,
    textDecorationLine: 'underline',
    lineHeight: typography.sizes['2xl'] * typography.lineHeights.tight,
  } as TextStyle,
  bottomBtns: {
    position: 'absolute',
    bottom: 27,
    left: 16,
    right: 16,
    gap: spacing[12],
  } as ViewStyle,
  budgetRow: {
    height: dimensions.inputHeight,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray100,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 4,
  } as ViewStyle,
  budgetPrefix: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,
  budgetInput: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.black,
    padding: 0,
  } as TextStyle,
});
