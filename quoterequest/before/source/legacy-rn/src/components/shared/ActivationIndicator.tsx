import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useActiveBusiness } from '@/store/useVendorStore';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import LightningIcon from '@/assets/icons/lightning.svg';
import RefreshIcon from '@/assets/icons/refresh_cw.svg';
import AlertIcon from '@/assets/icons/alert_fill.svg';
import CheckCircleIcon from '@/assets/icons/check_circle_fill.svg';
import LockIcon from '@/assets/icons/lock_fill.svg';
import PauseIcon from '@/assets/icons/pause_circle.svg';

interface Props {
  onPress?: () => void;
}

type ActivationState =
  | 'account_active'
  | 'verification_processing'
  | 'action_needed'
  | 'verified_no_plan'
  | 'active'
  | 'verification_overdue'
  | 'subscription_expired';

function computeState(
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'action_needed',
  planId: string | null,
  verificationDeadline: string | null,
): ActivationState {
  if (verificationStatus === 'action_needed') return 'action_needed';
  if (verificationStatus === 'pending') return 'verification_processing';
  if (verificationStatus === 'verified') return planId ? 'active' : 'verified_no_plan';
  if (verificationDeadline) {
    const deadline = new Date(verificationDeadline);
    if (new Date() > deadline) return 'verification_overdue';
  }
  return 'account_active';
}

type IconComponent = React.ComponentType<{ width: number; height: number; color: string }>;

const CONFIG: Record<
  Exclude<ActivationState, 'active'>,
  { Icon: IconComponent; text: string; bg: string; textColor: string; borderColor: string }
> = {
  account_active: {
    Icon: LightningIcon,
    text: 'Step 1 of 3 — Set up your profile',
    bg: '#fffbeb',
    textColor: '#92400e',
    borderColor: '#fcd34d',
  },
  verification_processing: {
    Icon: RefreshIcon,
    text: 'Verifying automatically…',
    bg: '#eff6ff',
    textColor: '#1e40af',
    borderColor: '#93c5fd',
  },
  action_needed: {
    Icon: AlertIcon,
    text: 'Action needed — replace document',
    bg: '#fff1f2',
    textColor: colors.error,
    borderColor: '#fca5a5',
  },
  verified_no_plan: {
    Icon: CheckCircleIcon,
    text: 'Verified — choose a plan to go live',
    bg: colors.green50,
    textColor: colors.green600,
    borderColor: colors.green400,
  },
  verification_overdue: {
    Icon: LockIcon,
    text: 'Verification overdue — verify now',
    bg: '#fff1f2',
    textColor: colors.error,
    borderColor: '#fca5a5',
  },
  subscription_expired: {
    Icon: PauseIcon,
    text: 'Plan expired — renew to receive RFQs',
    bg: '#fff7ed',
    textColor: '#c2410c',
    borderColor: '#fdba74',
  },
};

export default function ActivationIndicator({ onPress }: Props) {
  const { verificationStatus, planId, verificationDeadline } = useActiveBusiness();
  const state = computeState(verificationStatus, planId, verificationDeadline);

  if (state === 'active') return null;

  const cfg = CONFIG[state];

  return (
    <TouchableOpacity
      style={[styles.bar, { backgroundColor: cfg.bg, borderColor: cfg.borderColor }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.8 : 1}
    >
      <cfg.Icon width={14} height={14} color={cfg.textColor} />
      <Text style={[styles.text, { color: cfg.textColor }]} numberOfLines={1}>
        {cfg.text}
      </Text>
      {onPress && <Text style={[styles.arrow, { color: cfg.textColor }]}>›</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    paddingHorizontal: spacing[14],
    paddingVertical: spacing[8],
    borderBottomWidth: 1,
  } as ViewStyle,

  icon: {
    fontSize: 14,
    flexShrink: 0,
  } as TextStyle,

  text: {
    flex: 1,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  arrow: {
    fontSize: 18,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    flexShrink: 0,
  } as TextStyle,
});
