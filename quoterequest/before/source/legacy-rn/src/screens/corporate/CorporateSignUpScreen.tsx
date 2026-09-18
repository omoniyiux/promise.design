// FILE: src/screens/corporate/CorporateSignUpScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FormField from '@/components/primitives/FormField';
import Input from '@/components/primitives/Input';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';

const toolHardhat     = require('@/assets/images/tool_hardhat.png');
const toolScrewdriver = require('@/assets/images/tool_screwdriver.png');
const toolSaw         = require('@/assets/images/tool_saw.png');
const toolHammer      = require('@/assets/images/tool_hammer.png');

// ─── Props ────────────────────────────────────────────────────────────────────

interface CorporateSignUpProps {
  onBack: () => void;
  onComplete: () => void;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  'Construction',
  'Events & Hospitality',
  'Manufacturing',
  'Oil & Gas',
  'Technology',
  'Finance',
  'Healthcare',
  'Other',
];

const COMPANY_SIZES = ['1–10', '11–50', '51–200', '200+'];

const BILLING_MODELS = ['Monthly invoice', 'Annual contract', 'Pay-as-you-go'];

// ─── Component ────────────────────────────────────────────────────────────────

export default function CorporateSignUpScreen({ onBack, onComplete }: CorporateSignUpProps) {
  const insets = useSafeAreaInsets();
  const HEADER_H = 90 + insets.top;

  const [companyName, setCompanyName] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [rcNumber, setRcNumber] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [selectedBilling, setSelectedBilling] = useState<string | null>(null);

  const handleSubmit = () => {
    Alert.alert(
      'Application Submitted!',
      'Our corporate team will contact you within 1 business day.',
      [{ text: 'OK', onPress: onComplete }]
    );
  };

  return (
    <View style={styles.root}>
      {/* Gradient Header */}
      <View style={[styles.gradientWrapper, { height: HEADER_H }]}>
        <LinearGradient
          colors={['#deff94', colors.white]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {/* Tool Images */}
        <Image
          source={toolHardhat}
          style={{ position: 'absolute', left: -13, top: insets.top - 8, width: 104, height: 74, opacity: 0.6 }}
          resizeMode="contain"
        />
        <Image
          source={toolScrewdriver}
          style={{ position: 'absolute', left: 101, top: insets.top - 15, width: 42, height: 80, opacity: 0.6 }}
          resizeMode="contain"
        />
        <Image
          source={toolSaw}
          style={{ position: 'absolute', left: 144, top: insets.top + 3, width: 125, height: 52, opacity: 0.6 }}
          resizeMode="contain"
        />
        <Image
          source={toolHammer}
          style={{ position: 'absolute', left: 279, top: insets.top - 24, width: 105, height: 107, opacity: 0.6 }}
          resizeMode="contain"
        />
        {/* Back Button */}
        <TouchableOpacity
          style={[styles.backBtn, { top: insets.top + spacing[12] }]}
          onPress={onBack}
        >
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Title */}
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Corporate Account</Text>
          <Text style={styles.subtitle}>Centralised procurement for your team</Text>
        </View>

        {/* Why Choose Corporate */}
        <View style={styles.whyCard}>
          {[
            'Multiple team seats',
            'Purchase orders & consolidated billing',
            'Dedicated account manager',
            'Volume discounts on requests',
          ].map((item, i) => (
            <View key={i} style={styles.benefitRow}>
              <Text style={styles.benefitCheck}>✓</Text>
              <Text style={styles.benefitText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Company Name */}
          <FormField label="COMPANY NAME">
            <Input
              value={companyName}
              onChangeText={setCompanyName}
              placeholder="e.g. Zenith Constructions Ltd"
            />
          </FormField>

          {/* Industry */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>INDUSTRY</Text>
            <View style={styles.chipGrid}>
              {INDUSTRIES.map((ind) => (
                <TouchableOpacity
                  key={ind}
                  style={[
                    styles.selectorChip,
                    selectedIndustry === ind && styles.selectorChipActive,
                  ]}
                  onPress={() => setSelectedIndustry(ind)}
                >
                  <Text
                    style={[
                      styles.selectorChipText,
                      selectedIndustry === ind && styles.selectorChipTextActive,
                    ]}
                  >
                    {ind}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Company Size */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>COMPANY SIZE</Text>
            <View style={styles.chipRow}>
              {COMPANY_SIZES.map((size) => (
                <TouchableOpacity
                  key={size}
                  style={[
                    styles.selectorChip,
                    selectedSize === size && styles.selectorChipActive,
                  ]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.selectorChipText,
                      selectedSize === size && styles.selectorChipTextActive,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* RC Number */}
          <FormField label="RC NUMBER">
            <Input
              value={rcNumber}
              onChangeText={setRcNumber}
              placeholder="e.g. RC-123456"
            />
          </FormField>

          {/* Contact Email */}
          <FormField label="CONTACT EMAIL">
            <View style={styles.rawInput}>
              <TextInput
                value={contactEmail}
                onChangeText={setContactEmail}
                placeholder="contact@company.com"
                placeholderTextColor={colors.gray400}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.rawInputText}
              />
            </View>
          </FormField>

          {/* Contact Phone */}
          <FormField label="CONTACT PHONE">
            <View style={styles.rawInput}>
              <TextInput
                value={contactPhone}
                onChangeText={setContactPhone}
                placeholder="+234 800 000 0000"
                placeholderTextColor={colors.gray400}
                keyboardType="phone-pad"
                style={styles.rawInputText}
              />
            </View>
          </FormField>

          {/* Billing Model */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>BILLING MODEL</Text>
            <View style={styles.chipRow}>
              {BILLING_MODELS.map((model) => (
                <TouchableOpacity
                  key={model}
                  style={[
                    styles.selectorChip,
                    selectedBilling === model && styles.selectorChipActive,
                  ]}
                  onPress={() => setSelectedBilling(model)}
                >
                  <Text
                    style={[
                      styles.selectorChipText,
                      selectedBilling === model && styles.selectorChipTextActive,
                    ]}
                  >
                    {model}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Pricing Note */}
        <View style={styles.pricingNote}>
          <Text style={styles.pricingNoteText}>
            Corporate plans start from{' '}
            <Text style={styles.pricingNoteStrong}>₦50,000/month for 5 seats</Text>. Custom pricing
            for teams of 10+. Our team will contact you within 1 business day.
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>Submit Application</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  gradientWrapper: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  } as ViewStyle,

  toolImg: {
    position: 'absolute',
    opacity: 0.6,
  } as ViewStyle,

  backBtn: {
    position: 'absolute',
    left: spacing[16],
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 2.5,
    elevation: 2,
  } as ViewStyle,

  scroll: {
    flex: 1,
  } as ViewStyle,

  scrollContent: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[24],
    gap: spacing[20],
  } as ViewStyle,

  titleBlock: {
    gap: spacing[6],
  } as ViewStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  whyCard: {
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[14],
    gap: spacing[10],
  } as ViewStyle,

  benefitRow: {
    flexDirection: 'row',
    gap: spacing[10],
    alignItems: 'flex-start',
  } as ViewStyle,

  benefitCheck: {
    fontSize: typography.sizes.sm,
    color: colors.green500,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
  } as TextStyle,

  benefitText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
    flex: 1,
  } as TextStyle,

  form: {
    gap: spacing[20],
  } as ViewStyle,

  fieldBlock: {
    gap: spacing[12],
  } as ViewStyle,

  fieldLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.labelGreen,
  } as TextStyle,

  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  } as ViewStyle,

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  } as ViewStyle,

  selectorChip: {
    paddingVertical: spacing[8],
    paddingHorizontal: spacing[14],
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.gray200,
    backgroundColor: colors.white,
  } as ViewStyle,

  selectorChipActive: {
    backgroundColor: colors.green500,
    borderColor: colors.green500,
  } as ViewStyle,

  selectorChipText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,

  selectorChipTextActive: {
    color: colors.white,
  } as TextStyle,

  pricingNote: {
    backgroundColor: '#fff7ed',
    borderRadius: 12,
    padding: spacing[12],
  } as ViewStyle,

  pricingNoteText: {
    fontSize: typography.sizes.sm,
    color: colors.orange600,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  pricingNoteStrong: {
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  submitBtn: {
    height: 52,
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  submitBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  rawInput: {
    height: 47, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.gray100,
    backgroundColor: colors.white, paddingHorizontal: 14, justifyContent: 'center',
  } as ViewStyle,
  rawInputText: { fontSize: 14, color: colors.black, padding: 0 } as TextStyle,
});
