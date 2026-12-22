import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo } from 'react';
import { StyleSheet, View, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/theme';
import { type Palette } from '../../design/tokens';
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
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: palette.accent,
      tabBarInactiveTintColor: palette.muted,
      tabBarStyle: {
        backgroundColor: palette.surfaceRaised,
        borderTopColor: 'transparent',
        borderTopWidth: 0,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: palette.line,
        marginHorizontal: 12,
        marginBottom: Math.max(insets.bottom, 8),
        height: 66,
        paddingTop: 5,
        paddingBottom: 5,
        elevation: 14,
        shadowColor: '#000000',
        shadowOpacity: 0.24,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 7 },
      },
      tabBarLabelStyle: { fontSize: 9, fontWeight: '700', marginTop: 1 },
    }}>
      <Tabs.Screen name="index" options={{ title: t('Kryefaqja', 'Home'), tabBarIcon: tabIcon(icons.index, palette, styles) }} />
      <Tabs.Screen name="search" options={{ title: t('Kërko', 'Search'), tabBarIcon: tabIcon(icons.search, palette, styles) }} />
      <Tabs.Screen name="scan" options={{ title: t('Skano', 'Scan'), tabBarIcon: () => <View style={styles.scanIcon}><SymbolView name={icons.scan} tintColor={palette.accentInk} size={22} /></View> }} />
      <Tabs.Screen name="saved" options={{ title: t('Të ruajtura', 'Saved'), tabBarIcon: tabIcon(icons.saved, palette, styles) }} />
      <Tabs.Screen name="profile" options={{ title: t('Profili', 'Profile'), tabBarIcon: tabIcon(icons.profile, palette, styles) }} />
    </Tabs>
  );
}

function tabIcon(name: (typeof icons)[keyof typeof icons], palette: Palette, styles: ReturnType<typeof createStyles>) {
  return function TabIcon({ color, focused }: { color: ColorValue | null; focused: boolean }) {
    return (
      <View style={[styles.iconPill, focused && styles.iconPillActive]}>
        <SymbolView name={name} tintColor={focused ? palette.accentInk : color} size={20} />
      </View>
    );
  };
}

function createStyles(palette: Palette) { return StyleSheet.create({
  iconPill: {
    width: 40,
    height: 31,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPillActive: { backgroundColor: palette.accent },
  scanIcon: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: palette.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -13,
    borderWidth: 4,
    borderColor: palette.surfaceRaised,
    elevation: 5,
  },
}); }
