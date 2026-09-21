import React, { useRef } from 'react';
import { Animated, TouchableOpacity, ViewStyle, GestureResponderEvent } from 'react-native';

interface Props {
  onPress?: (e: GestureResponderEvent) => void;
  onLongPress?: () => void;
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  scale?: number;
  activeOpacity?: number;
  disabled?: boolean;
}

export default function AnimatedPressable({
  onPress,
  onLongPress,
  children,
  style,
  scale = 0.96,
  activeOpacity = 1,
  disabled = false,
}: Props) {
  const animScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(animScale, {
      toValue: scale,
      useNativeDriver: true,
      speed: 60,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(animScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  return (
    <Animated.View style={[style, { transform: [{ scale: animScale }] }]}>
      <TouchableOpacity
        onPress={disabled ? undefined : onPress}
        onLongPress={disabled ? undefined : onLongPress}
        onPressIn={disabled ? undefined : handlePressIn}
        onPressOut={disabled ? undefined : handlePressOut}
        activeOpacity={activeOpacity}
        disabled={disabled}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
}
