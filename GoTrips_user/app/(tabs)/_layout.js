import { Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../../constants';
import { t } from '../../i18n';

export default function TabsLayout() {
  // Android draws the app behind the gesture bar / 3-button navigation: the tab bar adds that height itself,
  // so the system navigation never covers the tabs.
  const insets = useSafeAreaInsets();
  const bottom = Platform.OS === 'web' ? 0 : insets.bottom;
  const icon = (name) => ({ color, size }) => <MaterialIcons name={name} size={size} color={color} />;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: COLORS.primary, tabBarInactiveTintColor: COLORS.tabs.inactive, tabBarLabelStyle: { fontWeight: '600', fontSize: 12, lineHeight: 16 }, tabBarStyle: { height: 70 + bottom, paddingTop: 6, paddingBottom: bottom + 8, borderTopColor: COLORS.border, backgroundColor: '#fff' }, tabBarHideOnKeyboard: true }}>
      <Tabs.Screen name="index" options={{ title: t('Home'), tabBarIcon: icon('home') }} />
      <Tabs.Screen name="bookings" options={{ title: t('Bookings'), tabBarIcon: icon('event-note') }} />
      <Tabs.Screen name="rental" options={{ title: t('Rentals'), tabBarIcon: icon('car-rental') }} />
      <Tabs.Screen name="marketplace" options={{ title: t('Drivers'), tabBarIcon: icon('badge') }} />
      <Tabs.Screen name="settings" options={{ title: t('Account'), tabBarIcon: icon('person') }} />
    </Tabs>
  );
}
