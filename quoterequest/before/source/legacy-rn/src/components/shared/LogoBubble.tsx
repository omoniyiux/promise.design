import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { colors, dimensions, shadows } from '@/tokens/tokens';

const logo = require('@/assets/images/logo.png');

export default function LogoBubble() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: dimensions.logoBubbleSize,
    height: dimensions.logoBubbleSize,
    borderRadius: 88,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: dimensions.logoBubblePadding,
    ...shadows.logoBubble,
  } as ViewStyle,

  logo: {
    width: dimensions.logoBubbleSize - dimensions.logoBubblePadding * 2,
    height: dimensions.logoBubbleSize - dimensions.logoBubblePadding * 2,
  },
});
