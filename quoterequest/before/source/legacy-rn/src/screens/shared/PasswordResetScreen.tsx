// FILE: src/screens/shared/PasswordResetScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import MailIcon from '@/assets/icons/mail_fill.svg';
import FormField from '@/components/primitives/FormField';
import Input from '@/components/primitives/Input';
import { colors, typography, spacing, radii } from '@/tokens/tokens';

const toolHardHat    = require('@/assets/images/tool_hardhat.png');
const toolScrewdriver = require('@/assets/images/tool_screwdriver.png');
const toolSaw        = require('@/assets/images/tool_saw.png');
const toolHammer     = require('@/assets/images/tool_hammer.png');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Props {
  onBack: () => void;
  onSuccess: () => void;
}

type Step = 'email' | 'confirmation';

export default function PasswordResetScreen({ onBack, onSuccess }: Props) {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);

  const HEADER_H = 90 + insets.top;

  const handleSend = () => {
    if (!email.trim() || !EMAIL_REGEX.test(email)) {
      setEmailError(true);
      return;
    }
    setEmailError(false);
    setStep('confirmation');
  };

  const handleResend = () => {
    Alert.alert('Resent', `A new reset link has been sent to ${email}`);
  };

  const handleOpenEmail = () => {
    Alert.alert('Opening email app...');
  };

  return (
    <View style={styles.screen}>
      {/* Gradient header strip */}
      <LinearGradient
        colors={['#deff94', colors.white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[styles.header, { height: HEADER_H }]}
      >
        <Image source={toolHardHat}     style={[styles.toolHardHat,    { top: insets.top - 8  }]} resizeMode="contain" />
        <Image source={toolScrewdriver} style={[styles.toolScrewdriver,{ top: insets.top - 15 }]} resizeMode="contain" />
        <Image source={toolSaw}         style={[styles.toolSaw,        { top: insets.top + 3  }]} resizeMode="contain" />
        <Image source={toolHammer}      style={[styles.toolHammer,     { top: insets.top - 24 }]} resizeMode="contain" />
      </LinearGradient>

      {/* Back button overlaid on header */}
      <TouchableOpacity
        style={[styles.backBtn, { top: insets.top + 8 }]}
        onPress={onBack}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <ArrowLeftLine width={20} height={20} color={colors.black} />
      </TouchableOpacity>

      {step === 'email' ? (
        <EmailStep
          headerH={HEADER_H}
          email={email}
          emailError={emailError}
          onChangeEmail={(t) => { setEmail(t); setEmailError(false); }}
          onSend={handleSend}
          insets={insets}
        />
      ) : (
        <ConfirmationStep
          headerH={HEADER_H}
          email={email}
          onResend={handleResend}
          onOpenEmail={handleOpenEmail}
          onSuccess={onSuccess}
          insets={insets}
        />
      )}
    </View>
  );
}

function EmailStep({
  headerH,
  email,
  emailError,
  onChangeEmail,
  onSend,
  insets,
}: {
  headerH: number;
  email: string;
  emailError: boolean;
  onChangeEmail: (t: string) => void;
  onSend: () => void;
  insets: ReturnType<typeof useSafeAreaInsets>;
}) {
  return (
    <>
      <View style={[styles.formContent, { top: headerH + 20 }]}>
        <Text style={styles.title}>Forgot your password?</Text>
        <Text style={styles.subtitle}>
          Enter your email and we'll send you a reset link
        </Text>
        <FormField label="EMAIL ADDRESS">
          <Input
            placeholder="Enter your email"
            value={email}
            onChangeText={onChangeEmail}
            variant={emailError ? 'error' : 'default'}
          />
        </FormField>
      </View>

      <View style={[styles.bottomButtons, { bottom: Math.max(insets.bottom, 16) + 24 }]}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onSend} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Send reset link</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

function ConfirmationStep({
  headerH,
  email,
  onResend,
  onOpenEmail,
  onSuccess,
  insets,
}: {
  headerH: number;
  email: string;
  onResend: () => void;
  onOpenEmail: () => void;
  onSuccess: () => void;
  insets: ReturnType<typeof useSafeAreaInsets>;
}) {
  return (
    <>
      <View style={[styles.confirmContent, { top: headerH + 20 }]}>
        <MailIcon width={48} height={48} color={colors.green500} />
        <Text style={styles.title}>Check your inbox</Text>
        <Text style={styles.confirmBody}>
          We sent a password reset link to{'\n'}
          <Text style={styles.emailHighlight}>{email}</Text>
        </Text>
        <TouchableOpacity onPress={onResend} activeOpacity={0.7} style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't receive it? </Text>
          <Text style={styles.resendLink}>Resend</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.bottomButtons, { bottom: Math.max(insets.bottom, 16) + 24 }]}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onSuccess} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Back to Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.textLink} onPress={onOpenEmail} activeOpacity={0.7}>
          <Text style={styles.textLinkText}>Open email app</Text>
        </TouchableOpacity>
      </View>
    </>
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

  toolHardHat:    { position: 'absolute', left: -13, width: 104, height: 74,  opacity: 0.6 },
  toolScrewdriver:{ position: 'absolute', left: 101, width: 42,  height: 80,  opacity: 0.6 },
  toolSaw:        { position: 'absolute', left: 144, width: 125, height: 52,  opacity: 0.6 },
  toolHammer:     { position: 'absolute', left: 279, width: 105, height: 107, opacity: 0.6 },

  backBtn: {
    position: 'absolute',
    left: spacing[16],
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  } as ViewStyle,

  formContent: {
    position: 'absolute',
    left: spacing[16],
    right: spacing[16],
    gap: spacing[16],
  } as ViewStyle,

  confirmContent: {
    position: 'absolute',
    left: spacing[16],
    right: spacing[16],
    alignItems: 'center',
    gap: spacing[16],
  } as ViewStyle,

  emailIcon: {
    fontSize: 48,
    lineHeight: 56,
  } as TextStyle,

  title: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  confirmBody: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  emailHighlight: {
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing[4],
  } as ViewStyle,

  resendText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  resendLink: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  bottomButtons: {
    position: 'absolute',
    left: spacing[16],
    right: spacing[16],
    gap: spacing[12],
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
