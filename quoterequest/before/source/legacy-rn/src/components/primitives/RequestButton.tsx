// Request flow uses slightly different button styling (radius 20px, green-500 #95d700 active)
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, dimensions, radii } from '@/tokens/tokens';

type RequestButtonVariant = 'primary' | 'disabled' | 'secondary';

interface RequestButtonProps {
  label: string;
  variant?: RequestButtonVariant;
  onPress?: () => void;
}

export default function RequestButton({
  label,
  variant = 'primary',
  onPress,
}: RequestButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.base, variantStyles[variant]]}
      onPress={onPress}
      disabled={variant === 'disabled'}
      activeOpacity={0.85}
    >
      <Text style={[styles.label, textVariantStyles[variant]]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: dimensions.buttonHeight,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: dimensions.buttonPaddingH,
    borderBottomWidth: 1,
    alignSelf: 'stretch', // always fill parent width
  } as ViewStyle,
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    lineHeight: typography.sizes.sm * typography.lineHeights.tight,
  } as TextStyle,
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.green500,    // #95d700
    borderBottomColor: colors.green400,  // #aadf33
  } as ViewStyle,
  disabled: {
    backgroundColor: colors.gray50,
    borderBottomColor: colors.gray50,
  } as ViewStyle,
  secondary: {
    backgroundColor: colors.gray50,
    borderBottomColor: colors.gray50,
  } as ViewStyle,
});

const textVariantStyles = StyleSheet.create({
  primary: { color: colors.white } as TextStyle,
  disabled: { color: colors.gray200 } as TextStyle,
  secondary: { color: colors.black } as TextStyle,
});
