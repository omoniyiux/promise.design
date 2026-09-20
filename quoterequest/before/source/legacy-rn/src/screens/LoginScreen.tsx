import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FormField from '@/components/primitives/FormField';
import Input from '@/components/primitives/Input';
import ErrorBanner from '@/components/primitives/ErrorBanner';
import { colors, typography, spacing, radii, dimensions } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import WorkerPhotoStrip from '@/components/shared/WorkerPhotoStrip';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LoginScreenProps {
  onBack: () => void;
  onConsumerLogin: () => void;
  onVendorLogin: () => void;
  onContinueGuest: () => void;
  onForgotPassword: () => void;
}

export default function LoginScreen({ onBack, onConsumerLogin, onVendorLogin, onContinueGuest, onForgotPassword }: LoginScreenProps) {
  const insets = useSafeAreaInsets();
  const [role, setRole] = useState<'consumer' | 'vendor'>('consumer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});

  const clearError = (key: string) => setFieldErrors((e) => ({ ...e, [key]: false }));

  const handleLogin = () => {
    const fe: Record<string, boolean> = {};
    let msg = '';
    if (!email.trim()) fe.email = true;
    else if (!EMAIL_REGEX.test(email)) { fe.email = true; msg = 'Please enter a valid email'; }
    if (!password.trim()) fe.password = true;
    if (Object.keys(fe).length > 0) {
      setFieldErrors(fe);
      setError(msg || 'Email and password are required');
      return;
    }
    setError('');
    setFieldErrors({});
    if (role === 'vendor') onVendorLogin();
    else onConsumerLogin();
  };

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

        <TouchableOpacity
          style={[styles.backBtn, { top: insets.top + 24 }]}
          onPress={onBack}
          activeOpacity={0.8}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
      </LinearGradient>

      {/* Error banner */}
      {error ? (
        <View style={[styles.errorWrapper, { top: HEADER_H + 8 }]}>
          <ErrorBanner key={error} message={error} onDismiss={() => setError('')} />
        </View>
      ) : null}

      {/* Form content — Figma 28:1639: top=110, gap=24 */}
      <View style={[styles.formContent, { top: HEADER_H + 20 }]}>
        <Text style={styles.title}>Log in</Text>

        {/* Role selector */}
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'consumer' && styles.roleBtnActive]}
            onPress={() => setRole('consumer')}
            activeOpacity={0.8}
          >
            <Text style={[styles.roleBtnText, role === 'consumer' && styles.roleBtnTextActive]}>Consumer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'vendor' && styles.roleBtnActive]}
            onPress={() => setRole('vendor')}
            activeOpacity={0.8}
          >
            <Text style={[styles.roleBtnText, role === 'vendor' && styles.roleBtnTextActive]}>Vendor / Business</Text>
          </TouchableOpacity>
        </View>

        {/* Figma 28:1641: email + password block */}
        <View style={styles.form}>
          <FormField label="EMAIL">
            <Input
              placeholder="Enter email"
              value={email}
              onChangeText={(t) => { setEmail(t); clearError('email'); }}
              variant={fieldErrors.email ? 'error' : 'default'}
            />
          </FormField>

          <View style={styles.passwordBlock}>
            <FormField label="PASSWORD">
              <Input
                placeholder="Enter password"
                value={password}
                onChangeText={(t) => { setPassword(t); clearError('password'); }}
                isPassword
                showPassword={showPass}
                onTogglePassword={() => setShowPass((v) => !v)}
                variant={fieldErrors.password ? 'error' : 'default'}
              />
            </FormField>
            {/* Figma 28:1654 — Forgot password? right-aligned */}
            <TouchableOpacity onPress={onForgotPassword} style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Buttons — Figma 28:1657: top=651, gap=16, anchored to bottom */}
      <View style={[styles.buttons, { bottom: Math.max(insets.bottom, 16) + 24 }]}>
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} activeOpacity={0.85}>
          <Text style={styles.loginBtnText}>Log In</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.guestBtn} onPress={onContinueGuest} activeOpacity={0.85}>
          <Text style={styles.guestBtnText}>Continue as Guest</Text>
        </TouchableOpacity>
      </View>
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

  errorWrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
  } as ViewStyle,

  // Figma 28:1639 — content at top=110 adjusted for safe area
  formContent: {
    position: 'absolute',
    left: 16,
    right: 16,
    gap: spacing[24],
  } as ViewStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  roleRow: {
    flexDirection: 'row',
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    padding: 3,
    gap: 3,
    borderWidth: 1,
    borderColor: colors.gray100,
  } as ViewStyle,
  roleBtn: {
    flex: 1,
    paddingVertical: spacing[8],
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  roleBtnActive: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  } as ViewStyle,
  roleBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray500,
  } as TextStyle,
  roleBtnTextActive: {
    color: colors.black,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  form: { gap: spacing[16] } as ViewStyle,

  passwordBlock: { gap: spacing[16] } as ViewStyle,

  forgotBtn: { alignSelf: 'flex-end' } as ViewStyle,

  forgotText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  // Figma 28:1657 — gap=16, anchored to bottom
  buttons: {
    position: 'absolute',
    left: 16,
    right: 16,
    gap: spacing[16],
  } as ViewStyle,

  loginBtn: {
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.orange500,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  loginBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  guestBtn: {
    height: 44,
    borderRadius: radii.xl,
    backgroundColor: colors.green500Alt,
    borderBottomWidth: 1,
    borderBottomColor: colors.green50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  guestBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
