import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ButoniDil } from '../../components/ButoniDil';
import { useSavedProducts } from '../../context/saved-products';
import { palette, spacing } from '../../design/tokens';
import { useSesioni } from '../../lib/sesioni';

export default function ProfileScreen() {
  const { perdoruesi } = useSesioni();
  const { savedIds } = useSavedProducts();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>PRICELY</Text>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Profili</Text>
        {perdoruesi ? <ButoniDil /> : <Link href="/hyrja" style={styles.loginButton}>Hyr / Regjistrohu</Link>}
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{perdoruesi?.email?.[0]?.toUpperCase() ?? 'P'}</Text></View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>{perdoruesi ? 'Llogaria jote' : 'Përdor Pricely si vizitor'}</Text>
          <Text style={styles.profileHint}>{perdoruesi?.email ?? 'Krahasimi i çmimeve është i hapur pa llogari.'}</Text>
        </View>
      </View>

      <Link href="/(tabs)/saved" asChild>
        <Pressable style={styles.savedCard}>
          <View style={styles.savedIcon}><Text style={styles.savedIconText}>♡</Text></View>
          <View style={styles.savedCopy}><Text style={styles.savedTitle}>Produktet e ruajtura</Text><Text style={styles.savedHint}>Kthehu shpejt te çmimet që po ndjek.</Text></View>
          <Text style={styles.savedCount}>{savedIds.length}</Text>
        </Pressable>
      </Link>

      <View style={styles.privacyCard}>
        <Text style={styles.sectionTitle}>Privatësia jote</Text>
        <Text style={styles.privacyText}>Kamera dhe GPS kërkohen vetëm kur nis një raportim. Fotot ruhen privatisht; çmimi bëhet publik vetëm pasi të miratohet.</Text>
      </View>

      <Text style={styles.version}>Pricely · versioni 1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingTop: 28, paddingBottom: 34 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kicker: { color: palette.leaf, fontSize: 10, letterSpacing: 1.6, fontWeight: '800' },
  title: { color: palette.ink, fontSize: 29, fontWeight: '900', marginTop: 7, marginBottom: 18 },
  loginButton: { color: palette.white, backgroundColor: palette.forest, overflow: 'hidden', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 11, fontWeight: '800', fontSize: 11 },
  profileCard: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: palette.white, borderRadius: 20, borderWidth: 1, borderColor: palette.line },
  avatar: { width: 49, height: 49, borderRadius: 17, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: palette.forest, fontSize: 19, fontWeight: '900' },
  profileCopy: { marginLeft: 13, flex: 1 },
  profileName: { color: palette.ink, fontWeight: '800', fontSize: 14 },
  profileHint: { color: palette.muted, fontSize: 11, lineHeight: 16, marginTop: 4 },
  savedCard: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: palette.white, borderRadius: 18, borderWidth: 1, borderColor: palette.line, marginTop: 13 },
  savedIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  savedIconText: { color: palette.forest, fontSize: 24 },
  savedCopy: { flex: 1, marginLeft: 11 },
  savedTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  savedHint: { color: palette.muted, fontSize: 10, marginTop: 3 },
  savedCount: { color: palette.forest, fontSize: 18, fontWeight: '900' },
  privacyCard: { backgroundColor: '#EAF0E4', borderRadius: 19, padding: 16, marginTop: 14 },
  sectionTitle: { color: palette.ink, fontSize: 14, fontWeight: '900' },
  privacyText: { color: palette.muted, fontSize: 11, lineHeight: 17, marginTop: 7 },
  version: { color: palette.muted, fontSize: 10, textAlign: 'center', marginTop: 22 },
});
