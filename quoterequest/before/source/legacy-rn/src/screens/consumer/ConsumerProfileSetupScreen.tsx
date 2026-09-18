// FILE: src/screens/consumer/ConsumerProfileSetupScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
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
import CameraIcon from '@/assets/icons/camera.svg';

const toolHardHat     = require('@/assets/images/tool_hardhat.png');
const toolScrewdriver = require('@/assets/images/tool_screwdriver.png');
const toolSaw         = require('@/assets/images/tool_saw.png');
const toolHammer      = require('@/assets/images/tool_hammer.png');

interface ConsumerProfileSetupProps {
  onBack: () => void;
  onComplete: (data: { displayName: string; phone: string; profilePhotoUri: string | null }) => void;
}

export default function ConsumerProfileSetupScreen({ onBack, onComplete }: ConsumerProfileSetupProps) {
  const insets = useSafeAreaInsets();
  const HEADER_H = 90 + insets.top;

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');

  const handleContinue = () => {
    if (!displayName.trim()) {
      Alert.alert('Missing info', 'Please enter your display name.');
      return;
    }
    onComplete({ displayName: displayName.trim(), phone: phone.trim(), profilePhotoUri: null });
  };

  const handleSkip = () => {
    onComplete({ displayName: '', phone: '', profilePhotoUri: null });
  };

  const handlePhotoPress = () => {
    Alert.alert('Photo Upload', 'Photo upload requires pod install');
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <LinearGradient
        colors={['#deff94', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.header, { height: HEADER_H }]}
      >
        <Image source={toolHardHat}     style={[styles.toolHardHat,     { top: insets.top - 8  }]} resizeMode="contain" />
        <Image source={toolScrewdriver} style={[styles.toolScrewdriver, { top: insets.top - 15 }]} resizeMode="contain" />
        <Image source={toolSaw}         style={[styles.toolSaw,         { top: insets.top + 3  }]} resizeMode="contain" />
        <Image source={toolHammer}      style={[styles.toolHammer,      { top: insets.top - 24 }]} resizeMode="contain" />

        <TouchableOpacity
          style={[styles.backBtn, { top: insets.top + 24 }]}
          onPress={onBack}
          activeOpacity={0.8}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: HEADER_H + 24 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Title block */}
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Complete your profile</Text>
          <Text style={styles.subtitle}>
            Add a few details so vendors know who's requesting
          </Text>
        </View>

        {/* Photo picker */}
        <View style={styles.photoCenterRow}>
          <TouchableOpacity style={styles.photoCircle} onPress={handlePhotoPress} activeOpacity={0.7}>
            <CameraIcon width={32} height={32} color={colors.gray400} />
            <Text style={styles.photoLabel}>Add photo</Text>
          </TouchableOpacity>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <FormField label="DISPLAY NAME">
            <Input
              placeholder="Your first name or full name"
              value={displayName}
              onChangeText={setDisplayName}
            />
          </FormField>

          <FormField label="PHONE NUMBER">
            <View style={styles.phoneInput}>
              <TextInput
                placeholder="+234 800 000 0000"
                placeholderTextColor={colors.gray400}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={styles.phoneInputText}
              />
            </View>
          </FormField>

          {/* Info note */}
          <View style={styles.infoNote}>
            <Text style={styles.infoNoteText}>
              Your phone number is only shared with vendors after you accept their quote.
            </Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom buttons */}
      <View style={[styles.bottomContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7} style={styles.skipLink}>
          <Text style={styles.skipText}>Skip for now</Text>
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
    overflow: 'hidden',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  toolHardHat:    { position: 'absolute', left: -13,  width: 104, height: 74,  opacity: 0.6 },
  toolScrewdriver:{ position: 'absolute', left: 101, width: 42,  height: 80,  opacity: 0.6 },
  toolSaw:        { position: 'absolute', left: 144, width: 125, height: 52,  opacity: 0.6 },
  toolHammer:     { position: 'absolute', left: 279, width: 105, height: 107, opacity: 0.6 },

  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  scrollContent: {
    paddingHorizontal: spacing[16],
    paddingBottom: spacing[20],
    gap: spacing[24],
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
    lineHeight: typography.sizes.sm * 1.5,
  } as TextStyle,

  photoCenterRow: {
    alignItems: 'center',
  } as ViewStyle,

  photoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.green50,
    borderWidth: 2,
    borderColor: colors.green500,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4],
  } as ViewStyle,

  photoEmoji: {
    fontSize: 28,
  } as TextStyle,

  photoLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  form: {
    gap: spacing[16],
  } as ViewStyle,

  infoNote: {
    backgroundColor: colors.gray50,
    borderRadius: 12,
    padding: spacing[12],
  } as ViewStyle,

  infoNoteText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    lineHeight: typography.sizes.xs * 1.6,
  } as TextStyle,

  bottomContainer: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    backgroundColor: colors.white,
    gap: spacing[10],
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  } as ViewStyle,

  continueBtn: {
    height: 48,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  continueBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  skipLink: {
    alignItems: 'center',
    paddingVertical: spacing[6],
  } as ViewStyle,

  skipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  phoneInput: {
    height: 47, borderRadius: 32, borderWidth: 1, borderColor: colors.gray100,
    backgroundColor: colors.white, paddingHorizontal: 14, justifyContent: 'center',
  } as ViewStyle,

  phoneInputText: {
    fontSize: 14, color: colors.black, padding: 0,
  } as TextStyle,
});
