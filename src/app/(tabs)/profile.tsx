import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ButoniDil } from '../../components/ButoniDil';
import { useSavedProducts } from '../../context/saved-products';
import { palette, spacing } from '../../design/tokens';
import { useSesioni } from '../../lib/sesioni';

export default function ProfileScreen() {
  const { perdoruesi } = useSesioni();
  const { savedIds } = useSavedProducts();
  const initial = perdoruesi?.email?.[0]?.toUpperCase() ?? 'P';

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>LLOGARIA</Text>
      <View style={styles.titleRow}>
        <View>
          <Text style={styles.title}>Profili yt</Text>
          <Text style={styles.subtitle}>Menaxho llogarinë dhe privatësinë.</Text>
        </View>
        <ButoniDil />
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>Llogaria jote</Text>
          <Text numberOfLines={1} style={styles.profileHint}>{perdoruesi?.email ?? 'Llogari e kyçur'}</Text>
        </View>
        <View style={styles.accountStatus}><View style={styles.statusDot} /><Text style={styles.statusText}>Aktive</Text></View>
      </View>

      <Text style={styles.sectionHeading}>Veçoritë e tua</Text>
      <Link href="/(tabs)/saved" asChild>
        <Pressable style={styles.menuCard} accessibilityRole="button">
          <View style={styles.menuIcon}><SymbolView name={{ ios: 'heart', android: 'favorite_border', web: 'favorite_border' }} tintColor={palette.forest} size={20} /></View>
          <View style={styles.menuCopy}>
            <Text style={styles.menuTitle}>Produktet e ruajtura</Text>
            <Text style={styles.menuHint}>Krahaso përsëri produktet që ndjek.</Text>
          </View>
          <Text style={styles.savedCount}>{savedIds.length}</Text>
          <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.muted} size={14} />
        </Pressable>
      </Link>

      <Text style={styles.sectionHeading}>Privatësia</Text>
      <View style={styles.privacyCard}>
        <View style={styles.privacyIcon}><SymbolView name={{ ios: 'lock.shield', android: 'verified_user', web: 'verified_user' }} tintColor={palette.forest} size={19} /></View>
        <View style={styles.privacyCopy}>
          <Text style={styles.privacyTitle}>Të dhënat e tua</Text>
          <Text style={styles.privacyText}>Kamera dhe GPS përdoren vetëm kur nis raportimin. Fotot e dëshmisë ruhen privatisht.</Text>
        </View>
      </View>

      <Text style={styles.version}>Pricely · versioni 1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingTop: 23, paddingBottom: 34 },
  kicker: { color: palette.leaf, fontSize: 10, letterSpacing: 1.5, fontWeight: '800' },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, marginBottom: 19 },
  title: { color: palette.ink, fontSize: 29, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { color: palette.muted, fontSize: 12, marginTop: 4 },
  profileCard: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: palette.white, borderRadius: 19, borderWidth: 1, borderColor: palette.line },
  avatar: { width: 48, height: 48, borderRadius: 17, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: palette.forest, fontSize: 19, fontWeight: '800' },
  profileCopy: { marginLeft: 12, flex: 1 },
  profileName: { color: palette.ink, fontWeight: '800', fontSize: 13 },
  profileHint: { color: palette.muted, fontSize: 11, marginTop: 4 },
  accountStatus: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: palette.soft, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.leaf },
  statusText: { color: palette.forest, fontSize: 9, fontWeight: '700' },
  sectionHeading: { color: palette.ink, fontSize: 14, fontWeight: '800', marginTop: 25, marginBottom: 10 },
  menuCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13, backgroundColor: palette.white, borderRadius: 17, borderWidth: 1, borderColor: palette.line },
  menuIcon: { width: 40, height: 40, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  menuCopy: { flex: 1 },
  menuTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  menuHint: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  savedCount: { color: palette.forest, fontSize: 13, fontWeight: '800', marginRight: 4 },
  privacyCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 11, padding: 14, backgroundColor: '#EAF0E7', borderRadius: 17 },
  privacyIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  privacyCopy: { flex: 1 },
  privacyTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  privacyText: { color: palette.muted, fontSize: 10, lineHeight: 16, marginTop: 4 },
  version: { color: palette.muted, fontSize: 10, textAlign: 'center', marginTop: 25 },
});
