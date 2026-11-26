import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { LANGUAGES } from '../i18n';
import { useLanguage } from '../hooks/useLanguage';
import { COLORS } from '../constants';
const colors = { primary: COLORS.primary, sub: COLORS.text.secondary };

/** English | অসমীয়া switch with a sliding highlight. */
export default function LanguageSwitch({ syncServer = true, style }) {
  const [lang, change] = useLanguage();
  const [boxes, setBoxes] = useState({});
  const idx = Math.max(0, LANGUAGES.findIndex((l) => l.code === lang));
  const pos = useRef(new Animated.Value(idx)).current;
  useEffect(() => {
    Animated.spring(pos, { toValue: idx, useNativeDriver: false, speed: 16, bounciness: 5 }).start();
  }, [idx, pos]);
  const ready = LANGUAGES.every((l) => boxes[l.code]);
  const range = LANGUAGES.map((_, i) => i);
  return (
    <View style={[{ flexDirection: 'row', backgroundColor: '#EEF0F3', borderRadius: 999, padding: 4, alignSelf: 'flex-start' }, style]} accessibilityRole="radiogroup">
      {ready && (
        <Animated.View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: 4,
            bottom: 4,
            borderRadius: 999,
            backgroundColor: colors.primary,
            left: LANGUAGES.length > 1 ? pos.interpolate({ inputRange: range, outputRange: LANGUAGES.map((l) => boxes[l.code].x) }) : boxes[LANGUAGES[0].code].x,
            width: LANGUAGES.length > 1 ? pos.interpolate({ inputRange: range, outputRange: LANGUAGES.map((l) => boxes[l.code].width) }) : boxes[LANGUAGES[0].code].width,
            elevation: 2,
            shadowColor: '#000',
            shadowOpacity: 0.15,
            shadowRadius: 3,
            shadowOffset: { width: 0, height: 1 },
          }}
        />
      )}
      {LANGUAGES.map((l) => {
        const on = lang === l.code;
        return (
          <Pressable
            key={l.code}
            onLayout={(e) => {
              const { x, width } = e.nativeEvent.layout;
              setBoxes((b) => (b[l.code]?.x === x && b[l.code]?.width === width ? b : { ...b, [l.code]: { x, width } }));
            }}
            onPress={() => !on && change(l.code, { syncServer })}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: !ready && on ? colors.primary : 'transparent' }}
          >
            <Text style={{ color: on ? '#fff' : colors.sub, fontWeight: '700' }}>{l.native}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
