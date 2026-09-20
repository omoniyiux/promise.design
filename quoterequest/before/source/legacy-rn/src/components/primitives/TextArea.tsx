import React from 'react';
import { TextInput, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, typography, radii, dimensions } from '@/tokens/tokens';

interface TextAreaProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}

export default function TextArea({ placeholder, value, onChangeText }: TextAreaProps) {
  return (
    <TextInput
      style={styles.container}
      placeholder={placeholder}
      placeholderTextColor={colors.gray400}
      value={value}
      onChangeText={onChangeText}
      multiline
      textAlignVertical="top"
      autoCapitalize="sentences"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    height: 120,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray100,
    backgroundColor: colors.white,
    paddingHorizontal: dimensions.inputPaddingH,
    paddingTop: dimensions.inputPaddingH,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    lineHeight: typography.sizes.md * typography.lineHeights.tight,
    color: colors.gray400,
  } as ViewStyle & TextStyle,
});
