import React, { useEffect, useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

/**
 * Material 3 style switch: a wide rounded track whose thumb grows and slides across when turned on,
 * with a check mark inside. Same props as React Native's Switch (value, onValueChange, disabled).
 */
export default function ModernSwitch({ value, onValueChange, disabled, color = colors.primary, accessibilityLabel }) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(anim, { toValue: value ? 1 : 0, useNativeDriver: false, speed: 18, bounciness: 6 }).start();
  }, [value, anim]);

  const thumb = anim.interpolate({ inputRange: [0, 1], outputRange: [16, 24] });
  // Inside a 48 × 28 track (after the 2 px border): thumb 16 px at the left, 24 px at the right, centred.
  const left = anim.interpolate({ inputRange: [0, 1], outputRange: [6, 22] });
  const top = anim.interpolate({ inputRange: [0, 1], outputRange: [6, 2] });
  const track = anim.interpolate({ inputRange: [0, 1], outputRange: ['#E6E8EC', color] });
  const border = anim.interpolate({ inputRange: [0, 1], outputRange: ['#8C949E', color] });
  const thumbColor = anim.interpolate({ inputRange: [0, 1], outputRange: ['#8C949E', '#FFFFFF'] });

  return (
    <Pressable
      onPress={() => !disabled && onValueChange?.(!value)}
      hitSlop={8}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: !!value, disabled: !!disabled }}
      aria-checked={!!value}
      accessibilityLabel={accessibilityLabel}
      style={{ opacity: disabled ? 0.45 : 1 }}
    >
      <Animated.View style={{ width: 52, height: 32, borderRadius: 16, borderWidth: 2, borderColor: border, backgroundColor: track }}>
        <Animated.View style={{ position: 'absolute', left, top, width: thumb, height: thumb, borderRadius: 14, backgroundColor: thumbColor, alignItems: 'center', justifyContent: 'center', elevation: 1 }}>
          {value ? <Ionicons name="checkmark" size={16} color={color} /> : null}
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}
