import React from 'react';
import { TouchableOpacity, Text, Animated } from 'react-native';

export default function AnimatedButton({ onPress, text, style, textStyle }) {
  const scale = new Animated.Value(1);

  const onPressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={onPress}
        style={style}
      >
        <Text style={textStyle}>{text}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
