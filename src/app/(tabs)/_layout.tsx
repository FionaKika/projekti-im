import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette } from '../../design/tokens';
import { useLanguage } from '../../context/language';

const icons = {
  index: { ios: 'house.fill', android: 'home', web: 'home' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  scan: { ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' },
  saved: { ios: 'heart.fill', android: 'favorite', web: 'favorite' },
  profile: { ios: 'person.crop.circle.fill', android: 'account_circle', web: 'account_circle' },
} as const;

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const tabBarLift = 8;

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: palette.forest,
      tabBarInactiveTintColor: palette.muted,
      tabBarStyle: {
        backgroundColor: palette.white,
        borderTopColor: palette.line,
        borderTopWidth: 1,
        height: 56 + insets.bottom + tabBarLift,
        paddingTop: 5,
        paddingBottom: insets.bottom + tabBarLift,
        elevation: 8,
        shadowColor: '#17251C',
        shadowOpacity: 0.06,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: -4 },
      },
      tabBarLabelStyle: { fontSize: 9, fontWeight: '700' },
    }}>
      <Tabs.Screen name="index" options={{ title: t('Kryefaqja', 'Home'), tabBarIcon: ({ color }) => <SymbolView name={icons.index} tintColor={color} size={21} /> }} />
      <Tabs.Screen name="search" options={{ title: t('Kërko', 'Search'), tabBarIcon: ({ color }) => <SymbolView name={icons.search} tintColor={color} size={21} /> }} />
      <Tabs.Screen name="scan" options={{ title: t('Skano', 'Scan'), tabBarIcon: () => <View style={styles.scanIcon}><SymbolView name={icons.scan} tintColor={palette.white} size={22} /></View> }} />
      <Tabs.Screen name="saved" options={{ title: t('Të ruajtura', 'Saved'), tabBarIcon: ({ color }) => <SymbolView name={icons.saved} tintColor={color} size={20} /> }} />
      <Tabs.Screen name="profile" options={{ title: t('Profili', 'Profile'), tabBarIcon: ({ color }) => <SymbolView name={icons.profile} tintColor={color} size={21} /> }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  scanIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: palette.forest,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -8,
    borderWidth: 3,
    borderColor: palette.white,
  },
});
