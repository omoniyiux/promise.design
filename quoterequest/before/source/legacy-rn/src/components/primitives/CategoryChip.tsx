import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, spacing, radii } from '@/tokens/tokens';

interface CategoryChipProps {
  label: string;
  onPress?: () => void;
}

export default function CategoryChip({ label, onPress }: CategoryChipProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gray50,
    borderWidth: 1,
    borderColor: colors.gray50,
    borderRadius: radii.md,
    padding: spacing[10],
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    lineHeight: typography.sizes.sm * typography.lineHeights.normal,
    color: colors.black,
  } as TextStyle,
});
