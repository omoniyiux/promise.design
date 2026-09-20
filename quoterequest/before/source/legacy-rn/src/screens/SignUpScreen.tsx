import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FormField from '@/components/primitives/FormField';
import Input from '@/components/primitives/Input';
import ErrorBanner from '@/components/primitives/ErrorBanner';
import { colors, typography, spacing, radii, dimensions } from '@/tokens/tokens';
import { useConsumerStore } from '@/store/useConsumerStore';

import WorkerPhotoStrip from '@/components/shared/WorkerPhotoStrip';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SignUpScreenProps {
  onBack: () => void;
  onGetStarted: () => void;
}

export default function SignUpScreen({ onBack, onGetStarted }: SignUpScreenProps) {
  const insets = useSafeAreaInsets();
  const setProfile = useConsumerStore(s => s.setProfile);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  const clearError = (key: string) => setFieldErrors((e) => ({ ...e, [key]: false }));

  const handleSubmit = () => {
    const fe: Record<string, boolean> = {};
    let msg = '';
    if (!fullName.trim()) fe.fullName = true;
    if (!email.trim()) fe.email = true;
    else if (!EMAIL_REGEX.test(email)) { fe.email = true; msg = 'Please enter a valid email'; }
    if (!phone.trim()) fe.phone = true;
    if (!password.trim()) fe.password = true;
    else if (password.length < 8) { fe.password = true; msg = 'Password must be at least 8 characters'; }
    if (!confirmPassword.trim()) fe.confirmPassword = true;
    else if (password !== confirmPassword) { fe.confirmPassword = true; msg = 'Passwords do not match'; }
    if (Object.keys(fe).length > 0) {
      setFieldErrors(fe);
      setError(msg || 'Please fill in all required fields');
      return;
    }
    setError('');
    setFieldErrors({});
    setProfile({ displayName: fullName.trim(), email: email.trim(), phone: phone.trim() });
    onGetStarted();
  };

  // Header height includes safe area top
  const HEADER_H = 90 + insets.top;

  return (
    <View style={styles.screen}>
      {/* Gradient header — Figma 76:1328: #ebffbd→white, h=90 + safeArea */}
      <LinearGradient
        colors={['#ebffbd', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.header, { height: HEADER_H }]}
      >
        <WorkerPhotoStrip />
      </LinearGradient>

      {/* Error banner */}
      {error ? (
        <View style={styles.errorWrapper}>
          <ErrorBanner key={error} message={error} onDismiss={() => setError('')} />
        </View>
      ) : null}

      {/* Scrollable form content — Figma 28:1514: top=110, w=346 */}
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: HEADER_H + 20 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Sign up</Text>

        {/* Figma 28:1516 — 5 fields, gap=16 */}
        <View style={styles.form}>
          <FormField label="FULL NAME">
            <Input placeholder="Enter full name" value={fullName}
              onChangeText={(t) => { setFullName(t); clearError('fullName'); }}
              variant={fieldErrors.fullName ? 'error' : 'default'} />
          </FormField>
          <FormField label="EMAIL">
            <Input placeholder="Enter email" value={email}
              onChangeText={(t) => { setEmail(t); clearError('email'); }}
              variant={fieldErrors.email ? 'error' : 'default'} />
          </FormField>
          <FormField label="PHONE NUMBER">
            <Input placeholder="Enter phone number" value={phone}
              onChangeText={(t) => { setPhone(t); clearError('phone'); }}
              variant={fieldErrors.phone ? 'error' : 'default'} />
          </FormField>
          <FormField label="PASSWORD">
            <Input placeholder="Enter password" value={password}
              onChangeText={(t) => { setPassword(t); clearError('password'); }}
              isPassword showPassword={showPass}
              onTogglePassword={() => setShowPass((v) => !v)}
              variant={fieldErrors.password ? 'error' : 'default'} />
          </FormField>
          <FormField label="CONFIRM PASSWORD">
            <Input placeholder="Enter confirm password" value={confirmPassword}
              onChangeText={(t) => { setConfirmPassword(t); clearError('confirmPassword'); }}
              isPassword showPassword={showConfirmPass}
              onTogglePassword={() => setShowConfirmPass((v) => !v)}
              variant={fieldErrors.confirmPassword ? 'error' : 'default'} />
          </FormField>
        </View>

        {/* Space for fixed button */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Get Started — Figma 28:1512: #83c341, h=44, radius=32, fixed at bottom */}
      <View style={[styles.btnContainer, { paddingBottom: Math.max(insets.bottom, 16) + 16 }]}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.85}>
          <Text style={styles.submitBtnText}>Get Started</Text>
        </TouchableOpacity>
      </View>

      {/* Back button — last child so it sits above ScrollView */}
      <TouchableOpacity
        style={[styles.backBtn, { top: insets.top + 24 }]}
        onPress={onBack}
        activeOpacity={0.8}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <ArrowLeftLine width={20} height={20} color={colors.black} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,

  header: {
    overflow: 'hidden',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  errorWrapper: {
    position: 'absolute',
    top: 90,
    left: 16,
    right: 16,
    zIndex: 20,
  } as ViewStyle,

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: spacing[24],
  } as ViewStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  form: { gap: spacing[16] } as ViewStyle,

  btnContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.white,
  } as ViewStyle,

  backBtn: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  submitBtn: {
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500Alt,
    borderBottomWidth: 1,
    borderBottomColor: colors.green50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  submitBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
