import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, dimensions, shadows } from '@/tokens/tokens';

import HomeIcon from '@/assets/icons/home.svg';
import Classify2Filled from '@/assets/icons/classify_2_filled.svg';
import Chat3AiFilled from '@/assets/icons/chat_3_ai_filled.svg';
import PersonFillIcon from '@/assets/icons/person_fill.svg';

export type NavTab = 'Home' | 'Quotes' | 'Responses' | 'Profile';

interface NavBarProps {
  activeTab?: NavTab;
  onTabPress?: (tab: NavTab) => void;
}

const TAB_ICONS: Record<NavTab, React.FC<{ width: number; height: number; color?: string }>> = {
  Home:      HomeIcon as any,
  Quotes:    Classify2Filled as any,
  Responses: Chat3AiFilled as any,
  Profile:   PersonFillIcon as any,
};

const tabs: NavTab[] = ['Home', 'Quotes', 'Responses', 'Profile'];
const TAB_W = dimensions.screenWidth / tabs.length;

export default function NavBar({ activeTab = 'Home', onTabPress }: NavBarProps) {
  const insets = useSafeAreaInsets();
  const activeIndex = tabs.indexOf(activeTab);
  const indicatorX = useRef(new Animated.Value(activeIndex * TAB_W + TAB_W / 2 - 12)).current;
  const tabScales = useRef(tabs.map(() => new Animated.Value(1))).current;

  useEffect(() => {
    Animated.spring(indicatorX, {
      toValue: activeIndex * TAB_W + TAB_W / 2 - 12,
      useNativeDriver: true,
      speed: 28,
      bounciness: 8,
    }).start();

    Animated.sequence([
      Animated.spring(tabScales[activeIndex], { toValue: 1.2, useNativeDriver: true, speed: 50, bounciness: 10 }),
      Animated.spring(tabScales[activeIndex], { toValue: 1.0, useNativeDriver: true, speed: 40, bounciness: 4 }),
    ]).start();
  }, [activeTab]);

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <Animated.View
        style={[styles.indicator, { transform: [{ translateX: indicatorX }] }]}
      />
      <View style={styles.inner}>
        {tabs.map((tab, i) => {
          const isActive = tab === activeTab;
          const IconComponent = TAB_ICONS[tab];
          const iconColor = isActive ? colors.navActive : colors.navInactive;
          return (
            <TouchableOpacity
              key={tab}
              style={styles.tab}
              onPress={() => onTabPress?.(tab)}
              activeOpacity={0.7}
            >
              <Animated.View style={{ transform: [{ scale: tabScales[i] }] }}>
                <IconComponent width={24} height={24} color={iconColor} />
              </Animated.View>
              <Text style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#f3f3f3',
    ...shadows.navBar,
  } as ViewStyle,

  indicator: {
    position: 'absolute',
    top: 0,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.green500,
  } as ViewStyle,

  inner: {
    height: 61,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: (dimensions.screenWidth - dimensions.contentWidth) / 2,
    paddingTop: 10.5,
  } as ViewStyle,

  tab: {
    alignItems: 'center',
    gap: spacing[8],
    minWidth: 52,
  } as ViewStyle,

  label: {
    fontSize: typography.sizes.sm,
    lineHeight: typography.sizes.sm * typography.lineHeights.tight,
  } as TextStyle,

  labelActive: {
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.navActive,
  } as TextStyle,

  labelInactive: {
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
    color: colors.navInactive,
  } as TextStyle,
});
