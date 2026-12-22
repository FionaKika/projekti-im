import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ButoniDil } from '../../components/ButoniDil';
import { ThemePicker } from '../../components/theme-picker';
import { useSavedProducts } from '../../context/saved-products';
import { spacing, type Palette } from '../../design/tokens';
import { useSesioni } from '../../lib/sesioni';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function ProfileScreen() {
  const { perdoruesi } = useSesioni();
  const { savedIds } = useSavedProducts();
  const { language, setLanguage, t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const initial = perdoruesi?.email?.[0]?.toUpperCase() ?? 'P';

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>{t('LLOGARIA', 'ACCOUNT')}</Text>
      <View style={styles.titleRow}>
        <View>
          <Text style={styles.title}>{t('Profili yt', 'Your profile')}</Text>
          <Text style={styles.subtitle}>{t('Menaxho llogarinë dhe privatësinë.', 'Manage your account and privacy.')}</Text>
        </View>
        <ButoniDil />
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>{t('Llogaria jote', 'Your account')}</Text>
          <Text numberOfLines={1} style={styles.profileHint}>{perdoruesi?.email ?? t('Llogari e kyçur', 'Signed-in account')}</Text>
        </View>
        <View style={styles.accountStatus}><View style={styles.statusDot} /><Text style={styles.statusText}>{t('Aktive', 'Active')}</Text></View>
      </View>

      <Text style={styles.sectionHeading}>{t('Veçoritë e tua', 'Your features')}</Text>
      <Link href="/(tabs)/saved" asChild>
        <Pressable style={styles.menuCard} accessibilityRole="button">
          <View style={styles.menuIcon}><SymbolView name={{ ios: 'heart', android: 'favorite_border', web: 'favorite_border' }} tintColor={palette.forest} size={20} /></View>
          <View style={styles.menuCopy}>
            <Text style={styles.menuTitle}>{t('Produktet e ruajtura', 'Saved products')}</Text>
            <Text style={styles.menuHint}>{t('Krahaso përsëri produktet që ndjek.', 'Compare the products you follow again.')}</Text>
          </View>
          <Text style={styles.savedCount}>{savedIds.length}</Text>
          <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.muted} size={14} />
        </Pressable>
      </Link>

      <Text style={styles.sectionHeading}>{t('Gjuha', 'Language')}</Text>
      <View style={styles.languageCard} accessibilityRole="radiogroup" accessibilityLabel={t('Zgjidh gjuhën', 'Choose language')}>
        <Pressable
          onPress={() => setLanguage('sq')}
          style={[styles.languageOption, language === 'sq' && styles.languageOptionActive]}
          accessibilityRole="radio"
          accessibilityState={{ selected: language === 'sq' }}
        >
          <Text style={[styles.languageOptionText, language === 'sq' && styles.languageOptionTextActive]}>Shqip</Text>
          {language === 'sq' && <View style={styles.languageDot} />}
        </Pressable>
        <Pressable
          onPress={() => setLanguage('en')}
          style={[styles.languageOption, language === 'en' && styles.languageOptionActive]}
          accessibilityRole="radio"
          accessibilityState={{ selected: language === 'en' }}
        >
          <Text style={[styles.languageOptionText, language === 'en' && styles.languageOptionTextActive]}>English</Text>
          {language === 'en' && <View style={styles.languageDot} />}
        </Pressable>
      </View>

      <ThemePicker />

      <Text style={styles.sectionHeading}>{t('Privatësia', 'Privacy')}</Text>
      <Link href="/privacy" asChild>
        <Pressable style={styles.privacyCard} accessibilityRole="button">
          <View style={styles.privacyIcon}><SymbolView name={{ ios: 'lock.shield', android: 'verified_user', web: 'verified_user' }} tintColor={palette.forest} size={19} /></View>
          <View style={styles.privacyCopy}>
            <Text style={styles.privacyTitle}>{t('Të dhënat e tua', 'Your data')}</Text>
            <Text style={styles.privacyText}>{t('Kamera dhe GPS përdoren vetëm kur nis veçorinë përkatëse. Fotot dhe koordinatat e raportimit ruhen privatisht.', 'Camera and location are used only when you start the relevant feature. Report photos and coordinates are kept private.')}</Text>
            <Text style={styles.privacyLink}>{t('Lexo politikën e privatësisë', 'Read the privacy policy')}</Text>
          </View>
          <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.muted} size={14} />
        </Pressable>
      </Link>

      <Text style={styles.version}>Pricely · {t('versioni', 'version')} 1.0</Text>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingTop: 23, paddingBottom: 36 },
  kicker: { color: palette.leaf, fontSize: 9, letterSpacing: 1.6, fontWeight: '900' },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, marginBottom: 20 },
  title: { color: palette.ink, fontSize: 30, fontWeight: '900', letterSpacing: -0.8 },
  subtitle: { color: palette.muted, fontSize: 12, marginTop: 4 },
  profileCard: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: palette.white, borderRadius: 22, borderWidth: 1, borderColor: palette.line },
  avatar: { width: 50, height: 50, borderRadius: 18, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: palette.successInk, fontSize: 19, fontWeight: '800' },
  profileCopy: { marginLeft: 12, flex: 1 },
  profileName: { color: palette.ink, fontWeight: '800', fontSize: 13 },
  profileHint: { color: palette.muted, fontSize: 11, marginTop: 4 },
  accountStatus: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: palette.soft, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.leaf },
  statusText: { color: palette.forest, fontSize: 9, fontWeight: '700' },
  sectionHeading: { color: palette.ink, fontSize: 14, fontWeight: '900', marginTop: 25, marginBottom: 10 },
  languageCard: { flexDirection: 'row', gap: 8, padding: 7, backgroundColor: palette.white, borderRadius: 17, borderWidth: 1, borderColor: palette.line },
  languageOption: { flex: 1, minHeight: 43, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 12 },
  languageOptionActive: { backgroundColor: palette.soft },
  languageOptionText: { color: palette.muted, fontSize: 12, fontWeight: '700' },
  languageOptionTextActive: { color: palette.forest, fontWeight: '900' },
  languageDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: palette.leaf },
  menuCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, backgroundColor: palette.white, borderRadius: 19, borderWidth: 1, borderColor: palette.line },
  menuIcon: { width: 40, height: 40, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  menuCopy: { flex: 1 },
  menuTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  menuHint: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  savedCount: { color: palette.forest, fontSize: 13, fontWeight: '800', marginRight: 4 },
  privacyCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 11, padding: 15, backgroundColor: palette.soft, borderRadius: 19, borderWidth: 1, borderColor: palette.line },
  privacyIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  privacyCopy: { flex: 1 },
  privacyTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  privacyText: { color: palette.muted, fontSize: 10, lineHeight: 16, marginTop: 4 },
  privacyLink: { color: palette.forest, fontSize: 10, fontWeight: '800', marginTop: 8 },
  version: { color: palette.muted, fontSize: 10, textAlign: 'center', marginTop: 25 },
}); }
